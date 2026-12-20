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
