import { useState, type KeyboardEvent } from 'react'
import { useLocation } from 'react-router'
import { Check, ChevronRight, Circle, Copy, Download, Lightbulb, Play, RotateCcw, Terminal } from 'lucide-react'
import { exercises } from '../data/practice'
import { runPython } from '../lib/python'
import { useProgress } from '../context/ProgressContext'

const defaultCode = 'name = "learner"\nprint(f"Hello, {name}!")'
const FREE_CODE_KEY = 'pycraft-playground-code-v1'
const exerciseCodeKey = (id: string) => `pycraft-guided-code-v1:${id}`

type RunStatus = 'idle' | 'loading' | 'success' | 'error'
type CheckStatus = 'idle' | 'correct' | 'not-yet'

function readCode(key: string, fallback: string) {
  try { return localStorage.getItem(key) ?? fallback } catch { return fallback }
}

export default function Practice() {
  const location = useLocation()
  const exampleCode = (location.state as { code?: string } | null)?.code
  const [mode, setMode] = useState<'free' | 'guided'>('free')
  const [selectedId, setSelectedId] = useState(exercises[0].id)
  const [code, setCode] = useState(() => exampleCode || readCode(FREE_CODE_KEY, defaultCode))
  const [output, setOutput] = useState('Your output will appear here. Your code is saved locally as you type.')
  const [status, setStatus] = useState<RunStatus>('idle')
  const [checkStatus, setCheckStatus] = useState<CheckStatus>('idle')
  const [showHint, setShowHint] = useState(false)
  const [copied, setCopied] = useState(false)
  const { completedExercises, completeExercise } = useProgress()
  const currentExercise = exercises.find((exercise) => exercise.id === selectedId) ?? exercises[0]
  const running = status === 'loading'

  function updateCode(value: string) {
    setCode(value)
    try { localStorage.setItem(mode === 'free' ? FREE_CODE_KEY : exerciseCodeKey(selectedId), value) } catch { /* Storage may be unavailable. */ }
  }

  function changeMode(nextMode: 'free' | 'guided') {
    setMode(nextMode)
    setCode(nextMode === 'guided' ? readCode(exerciseCodeKey(currentExercise.id), currentExercise.starter) : readCode(FREE_CODE_KEY, defaultCode))
    setOutput('Your output will appear here. Your code is saved locally as you type.')
    setStatus('idle')
    setCheckStatus('idle')
    setShowHint(false)
  }

  function selectExercise(id: string) {
    const exercise = exercises.find((item) => item.id === id)
    if (!exercise) return
    setSelectedId(id)
    setCode(readCode(exerciseCodeKey(id), exercise.starter))
    setOutput('Your output will appear here. This exercise has its own saved workspace.')
    setStatus('idle')
    setCheckStatus('idle')
    setShowHint(false)
  }

  function resetEditor() {
    const fallback = mode === 'guided' ? currentExercise.starter : defaultCode
    if (code !== fallback && !window.confirm('Replace your modified code with the original version? Your current code will be removed from this workspace.')) return
    updateCode(fallback)
    setOutput('Your output will appear here.')
    setStatus('idle')
    setCheckStatus('idle')
  }

  function downloadCode() {
    const url = URL.createObjectURL(new Blob([code], { type: 'text/x-python' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = mode === 'guided' ? `${selectedId}-exercise.py` : 'pycraft-playground.py'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  async function execute() {
    if (!code.trim()) {
      setOutput('Write some Python code first.')
      setStatus('error')
      return
    }
    setStatus('loading')
    setOutput('Preparing Python… The first run may take a few seconds.')
    setCheckStatus('idle')
    const result = await runPython(code)
    if (result.error) {
      setStatus('error')
      setOutput([result.output, result.error].filter(Boolean).join('\n\n'))
      return
    }

    setStatus('success')
    const finalOutput = result.output || 'Program finished with no printed output.'
    setOutput(finalOutput)
    if (mode === 'guided') {
      if (result.output.trim() === currentExercise.expectedOutput.trim()) {
        setCheckStatus('correct')
        completeExercise(currentExercise.id)
      } else {
        setCheckStatus('not-yet')
      }
    }
  }

  function handleEditorKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== 'Tab') return
    event.preventDefault()
    const target = event.currentTarget
    const start = target.selectionStart
    const end = target.selectionEnd
    updateCode(`${code.slice(0, start)}    ${code.slice(end)}`)
    requestAnimationFrame(() => { target.selectionStart = target.selectionEnd = start + 4 })
  }

  return (
    <div className="page-container practice-page">
      <header className="page-heading practice-heading">
        <div><p className="eyebrow">PRACTICE</p><h1>Write it. Run it. Keep your work.</h1><p>A real Python editor with autosave, separate guided workspaces, downloads, and no account or setup for standard-library code.</p></div>
        <div className="practice-count"><strong>{completedExercises.length}/{exercises.length}</strong><span>exercises complete</span></div>
      </header>

      <div className="practice-tabs" aria-label="Practice mode">
        <button className={mode === 'free' ? 'active' : ''} aria-pressed={mode === 'free'} onClick={() => changeMode('free')}><Terminal size={18} /> Free playground</button>
        <button className={mode === 'guided' ? 'active' : ''} aria-pressed={mode === 'guided'} onClick={() => changeMode('guided')}><Check size={18} /> Guided exercises</button>
      </div>

      {mode === 'guided' && <div className="exercise-picker" aria-label="Choose an exercise">{exercises.map((exercise, index) => <button key={exercise.id} className={selectedId === exercise.id ? 'active' : ''} onClick={() => selectExercise(exercise.id)} aria-pressed={selectedId === exercise.id}><span>{completedExercises.includes(exercise.id) ? <Check size={15} /> : <Circle size={14} />}</span><span><small>Exercise {index + 1}</small>{exercise.title}</span><ChevronRight size={16} /></button>)}</div>}

      <div className="practice-workspace">
        {mode === 'guided' && <section className="exercise-brief"><p className="eyebrow">YOUR TASK</p><h2>{currentExercise.title}</h2><p>{currentExercise.prompt}</p><button className="hint-button" onClick={() => setShowHint((value) => !value)} aria-expanded={showHint}><Lightbulb size={17} /> {showHint ? 'Hide hint' : 'Need a hint?'}</button>{showHint && <p className="hint-text">{currentExercise.hint}</p>}</section>}
        <section className="editor-panel">
          <div className="editor-toolbar"><span><i /> {mode === 'guided' ? `${selectedId}.py` : 'main.py'}</span><div className="editor-file-actions"><button onClick={copyCode} disabled={running}><Copy size={15} /> {copied ? 'Copied' : 'Copy'}</button><button onClick={downloadCode} disabled={running}><Download size={15} /> Download .py</button><button onClick={resetEditor} disabled={running}><RotateCcw size={16} /> Reset</button></div></div>
          <label className="sr-only" htmlFor="python-editor">Python code editor</label>
          <textarea id="python-editor" className="python-editor" value={code} onChange={(event) => updateCode(event.target.value)} onKeyDown={handleEditorKeyDown} spellCheck={false} autoCapitalize="off" autoCorrect="off" disabled={running} />
          <div className="editor-actions"><button className="button button-run" onClick={execute} disabled={running}><Play size={17} fill="currentColor" /> {running ? 'Running…' : 'Run Python'}</button><span>Saved locally · Tab inserts 4 spaces</span></div>
        </section>
        <section className={`output-panel ${status === 'error' ? 'has-error' : ''}`}>
          <div className="output-heading"><span>OUTPUT</span>{status === 'success' && <span className="output-status"><Check size={14} /> Finished</span>}</div>
          <pre aria-live="polite">{output}</pre>
          {mode === 'guided' && checkStatus !== 'idle' && <div className={`exercise-feedback ${checkStatus}`} role="status">{checkStatus === 'correct' ? <><Check size={20} /><div><strong>That’s correct.</strong><span>Exercise marked complete. Try the next one when you’re ready.</span></div></> : <><RotateCcw size={20} /><div><strong>Not quite yet.</strong><span>Your program ran, but its output does not match the task. Expected: {currentExercise.expectedOutput}</span></div></>}</div>}
        </section>
      </div>
      <p className="runtime-note">Python runs in your browser using WebAssembly. External packages, real databases, and web servers need the local setup described in their lessons.</p>
    </div>
  )
}
