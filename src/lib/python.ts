type PyodideRuntime = {
  runPythonAsync: (code: string) => Promise<unknown>
  setStdout: (options: { batched: (text: string) => void }) => void
  setStderr: (options: { batched: (text: string) => void }) => void
}

declare global {
  interface Window {
    loadPyodide?: (options: { indexURL: string }) => Promise<PyodideRuntime>
  }
}

const PYODIDE_VERSION = '0.27.7'
const PYODIDE_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`
let runtimePromise: Promise<PyodideRuntime> | null = null

function loadRuntime() {
  if (runtimePromise) return runtimePromise

  runtimePromise = new Promise<PyodideRuntime>((resolve, reject) => {
    const startRuntime = () => {
      if (!window.loadPyodide) {
        reject(new Error('The Python runtime could not be initialized.'))
        return
      }
      window.loadPyodide({ indexURL: PYODIDE_URL }).then(resolve).catch(reject)
    }

    if (window.loadPyodide) {
      startRuntime()
      return
    }

    const script = document.createElement('script')
    script.src = `${PYODIDE_URL}pyodide.js`
    script.async = true
    script.onload = startRuntime
    script.onerror = () => {
      runtimePromise = null
      script.remove()
      reject(new Error('Could not download Python. Check your connection and try again.'))
    }
    document.head.appendChild(script)
  })

  return runtimePromise
}

export async function runPython(code: string) {
  const runtime = await loadRuntime()
  const stdout: string[] = []
  const stderr: string[] = []
  runtime.setStdout({ batched: (text) => stdout.push(text) })
  runtime.setStderr({ batched: (text) => stderr.push(text) })

  try {
    await runtime.runPythonAsync(code)
    return { output: [...stdout, ...stderr].join('\n'), error: '' }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    return { output: stdout.join('\n'), error: message }
  }
}

export type TraceEvent = {
  line: number
  event: string
  locals: Record<string, string>
  stack: string[]
}

export type TraceResult = {
  events: TraceEvent[]
  output: string
  error: string
}

export async function tracePython(code: string): Promise<TraceResult> {
  const runtime = await loadRuntime()
  const wrapper = `
import sys, json, io, contextlib
user_code = ${JSON.stringify(code)}
events = []
stream = io.StringIO()
error_text = ""

def safe_repr(value):
    try:
        text = repr(value)
        return text if len(text) <= 140 else text[:137] + "..."
    except Exception:
        return "<unavailable>"

def capture(frame, event, arg):
    if frame.f_code.co_filename == "<pycraft-user>" and event in ("line", "call", "return", "exception"):
        stack = []
        current = frame
        while current is not None:
            if current.f_code.co_filename == "<pycraft-user>":
                stack.append(current.f_code.co_name + ":" + str(current.f_lineno))
            current = current.f_back
        events.append({
            "line": frame.f_lineno,
            "event": event,
            "locals": {name: safe_repr(value) for name, value in frame.f_locals.items() if not name.startswith("__")},
            "stack": stack,
        })
        if len(events) >= 400:
            raise RuntimeError("Trace stopped after 400 events")
    return capture

sys.settrace(capture)
try:
    with contextlib.redirect_stdout(stream):
        exec(compile(user_code, "<pycraft-user>", "exec"), {"__name__": "__main__"})
except Exception as exc:
    error_text = type(exc).__name__ + ": " + str(exc)
finally:
    sys.settrace(None)
json.dumps({"events": events, "output": stream.getvalue(), "error": error_text})
`
  const result = await runtime.runPythonAsync(wrapper)
  return JSON.parse(String(result)) as TraceResult
}

export type ReviewIssue = {
  title: string
  detail: string
  line: number | null
  severity: 'warning' | 'info'
}

export type ReviewResult = {
  issues: ReviewIssue[]
  summary: {
    functions: number
    classes: number
    loops: number
    conditions: number
    imports: number
    lines: number
  }
  syntaxValid: boolean
}

export async function reviewPython(code: string): Promise<ReviewResult> {
  const runtime = await loadRuntime()
  const wrapper = `
import ast, json
source = ${JSON.stringify(code)}
issues = []
summary = {"functions": 0, "classes": 0, "loops": 0, "conditions": 0, "imports": 0, "lines": len(source.splitlines())}
syntax_valid = True
try:
    tree = ast.parse(source)
except SyntaxError as exc:
    syntax_valid = False
    result = {"issues": [{"title": "Syntax needs attention", "detail": str(exc.msg), "line": exc.lineno, "severity": "warning"}], "summary": summary, "syntaxValid": False}
else:
    for node in ast.walk(tree):
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
            summary["functions"] += 1
            for default in node.args.defaults:
                if isinstance(default, (ast.List, ast.Dict, ast.Set)):
                    issues.append({"title": "Mutable default argument", "detail": "Use None as the default and create a new collection inside the function.", "line": node.lineno, "severity": "warning"})
        elif isinstance(node, ast.ClassDef):
            summary["classes"] += 1
        elif isinstance(node, (ast.For, ast.AsyncFor, ast.While, ast.ListComp, ast.SetComp, ast.DictComp, ast.GeneratorExp)):
            summary["loops"] += 1
        elif isinstance(node, ast.If):
            summary["conditions"] += 1
        elif isinstance(node, (ast.Import, ast.ImportFrom)):
            summary["imports"] += 1
        elif isinstance(node, ast.ExceptHandler) and node.type is None:
            issues.append({"title": "Bare except hides unrelated errors", "detail": "Catch a specific exception so unexpected failures remain visible.", "line": node.lineno, "severity": "warning"})
        elif isinstance(node, ast.Compare) and any(isinstance(op, (ast.Eq, ast.NotEq)) for op in node.ops):
            values = [node.left, *node.comparators]
            if any(isinstance(value, ast.Constant) and value.value is None for value in values):
                issues.append({"title": "Use an identity check for None", "detail": "Prefer value is None or value is not None.", "line": node.lineno, "severity": "info"})
        elif isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and node.func.id == "eval":
            issues.append({"title": "Avoid eval on untrusted text", "detail": "Use a parser or explicit conversion instead of executing arbitrary Python.", "line": node.lineno, "severity": "warning"})
        elif isinstance(node, ast.While) and isinstance(node.test, ast.Constant) and node.test.value is True:
            if not any(isinstance(child, (ast.Break, ast.Return, ast.Raise)) for child in ast.walk(node)):
                issues.append({"title": "Possible endless loop", "detail": "This while True loop has no visible break, return, or raise. Add a clear exit condition.", "line": node.lineno, "severity": "warning"})
    if not issues:
        issues.append({"title": "No targeted issues found", "detail": "The code passes these focused AST checks. Tests are still needed to verify behavior and edge cases.", "line": None, "severity": "info"})
    result = {"issues": issues, "summary": summary, "syntaxValid": True}
json.dumps(result)
`
  const result = await runtime.runPythonAsync(wrapper)
  return JSON.parse(String(result)) as ReviewResult
}
