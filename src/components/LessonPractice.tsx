import { useState } from 'react'
import { Check, ChevronRight, Code2, Download, Eye, Lightbulb, Play, RotateCcw, X } from 'lucide-react'
import type { Lesson } from '../data/curriculum'
import { runPython } from '../lib/python'
import { useProgress } from '../context/ProgressContext'

function savedCode(lessonId: string, starter: string) {
  try {
    return localStorage.getItem(`pycraft-checkpoint-code-v1:${lessonId}`) ?? starter
  } catch {
    return starter
  }
}

export default function LessonPractice({ lesson }: { lesson: Lesson }) {
  const { prediction, checkpoint } = lesson
  const [selected, setSelected] = useState<number | null>(null)
  const [code, setCode] = useState(() => checkpoint ? savedCode(lesson.id, checkpoint.starter) : '')
  const [output, setOutput] = useState('Run your code to check the normal case and any hidden edge cases.')
  const [status, setStatus] = useState<'idle' | 'running' | 'pass' | 'fail' | 'error'>('idle')
  const [hintCount, setHintCount] = useState(0)
  const [solutionVisible, setSolutionVisible] = useState(false)
  const { completedCheckpoints, completeCheckpoint } = useProgress()

  if (!prediction || !checkpoint) return null

  const activeCheckpoint = checkpoint
  const complete = completedCheckpoints.includes(lesson.id)
  const canRun = lesson.runnable !== false

  function updateCode(value: string) {
    setCode(value)
    setStatus('idle')
    try { localStorage.setItem(`pycraft-checkpoint-code-v1:${lesson.id}`, value) } catch { /* Storage may be unavailable. */ }
  }

  async function runCheckpoint() {
    if (!code.trim()) {
      setOutput('Write your solution before running the checkpoint.')
      setStatus('error')
      return
    }
    setRunningState()
    const source = `${code}\n\n${activeCheckpoint.validationCode ?? ''}`
    const result = await runPython(source)
    if (result.error) {
      setOutput([result.output, result.error].filter(Boolean).join('\n\n'))
      setStatus('error')
      return
    }
    const passed = result.output.trim() === activeCheckpoint.expectedOutput.trim()
    setOutput([result.output || 'Program finished without printed output.', passed ? '\nCHECKPOINT PASSED' : `\nNot quite yet. Expected:\n${activeCheckpoint.expectedOutput}`].join(''))
    setStatus(passed ? 'pass' : 'fail')
    if (passed) completeCheckpoint(lesson.id)
  }

  function setRunningState() {
    setStatus('running')
    setOutput('Preparing Python and running the checkpoint…')
  }

  function resetCheckpoint() {
    if (code !== activeCheckpoint.starter && !window.confirm('Replace your saved checkpoint code with the original starter?')) return
    updateCode(activeCheckpoint.starter)
    setOutput('Run your code to check the normal case and any hidden edge cases.')
    setSolutionVisible(false)
  }

  function showSolution() {
    if (status === 'idle' && !solutionVisible && !window.confirm('Try the checkpoint before reading the solution. Show the reference anyway?')) return
    setSolutionVisible((value) => !value)
  }

  function downloadCheckpoint() {
    const url = URL.createObjectURL(new Blob([code], { type: 'text/x-python' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `${lesson.id}-checkpoint.py`
    anchor.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="lesson-practice" aria-label="Lesson knowledge checks">
      <div className="prediction-card">
        <p className="eyebrow">PREDICT BEFORE YOU RUN</p>
        <h2>{prediction.question}</h2>
        <div className="prediction-options">
          {prediction.options.map((option, index) => {
            const answered = selected !== null
            const correct = answered && index === prediction.answer
            const wrong = answered && selected === index && index !== prediction.answer
            return <button key={option} className={`${selected === index ? 'selected' : ''} ${correct ? 'correct' : ''} ${wrong ? 'wrong' : ''}`} disabled={answered} onClick={() => setSelected(index)} aria-pressed={selected === index}><span>{String.fromCharCode(65 + index)}</span><code>{option}</code>{correct && <Check size={17} />}{wrong && <X size={17} />}</button>
          })}
        </div>
        {selected !== null && <div className={`prediction-feedback ${selected === prediction.answer ? 'correct' : ''}`} role="status"><strong>{selected === prediction.answer ? 'Correct prediction.' : 'Good test of the mental model.'}</strong><p>{prediction.explanation}</p><button className="text-button" onClick={() => setSelected(null)}><RotateCcw size={14} /> Try the prediction again</button></div>}
      </div>

      <div className="checkpoint-card" id="coding-checkpoint">
        <div className="section-title-row"><div><p className="eyebrow">CODING CHECKPOINT</p><h2>Apply this lesson</h2></div>{complete && <span className="checkpoint-complete"><Check size={15} /> Passed</span>}</div>
        <p>{checkpoint.prompt}</p>
        <div className="checkpoint-expected"><strong>Expected output</strong><pre>{checkpoint.expectedOutput}</pre></div>
        <div className="checkpoint-editor-top"><span>{lesson.id}-checkpoint.py</span><span>Saved on this device</span></div>
        <label className="sr-only" htmlFor={`checkpoint-${lesson.id}`}>Coding checkpoint for {lesson.title}</label>
        <textarea id={`checkpoint-${lesson.id}`} className="python-editor checkpoint-editor" value={code} onChange={(event) => updateCode(event.target.value)} spellCheck={false} autoCapitalize="off" autoCorrect="off" />
        <div className="checkpoint-actions">
          {canRun ? <button className="button button-run" disabled={status === 'running'} onClick={runCheckpoint}><Play size={16} />{status === 'running' ? 'Checking…' : 'Run checkpoint'}</button> : <span className="checkpoint-local-note"><Code2 size={16} /> Run locally with the lesson setup.</span>}
          <button className="text-button" onClick={downloadCheckpoint}><Download size={15} /> Download .py</button>
          <button className="text-button" onClick={resetCheckpoint}><RotateCcw size={15} /> Reset</button>
        </div>
        {canRun && <pre className={`checkpoint-output ${status === 'pass' ? 'passed' : ''} ${status === 'error' ? 'error' : ''}`} aria-live="polite">{output}</pre>}
        {!canRun && <pre className="checkpoint-output"><strong>Target result:</strong>{'\n'}{checkpoint.expectedOutput}</pre>}
        <div className="checkpoint-help">
          <button className="hint-button" disabled={hintCount >= checkpoint.hints.length} onClick={() => setHintCount((value) => Math.min(checkpoint.hints.length, value + 1))}><Lightbulb size={16} /> {hintCount ? 'Reveal next hint' : 'Reveal a hint'} <ChevronRight size={14} /></button>
          <button className="hint-button" onClick={showSolution}><Eye size={16} /> {solutionVisible ? 'Hide solution and reasoning' : 'Show solution and reasoning'}</button>
        </div>
        {hintCount > 0 && <ol className="checkpoint-hints">{checkpoint.hints.slice(0, hintCount).map((hint) => <li key={hint}>{hint}</li>)}</ol>}
        {solutionVisible && <div className="checkpoint-solution"><strong>Reference solution</strong><pre><code>{checkpoint.solution}</code></pre><p><strong>Why it works:</strong> {checkpoint.reasoning}</p></div>}
      </div>
    </section>
  )
}
