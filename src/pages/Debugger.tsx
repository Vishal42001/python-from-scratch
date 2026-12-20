import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { ArrowLeft, ArrowRight, Bug, Pause, Play, RotateCcw, ScanSearch } from 'lucide-react'
import { tracePython, type TraceResult } from '../lib/python'

const examples = [
  { id: 'variables', title: 'Variables', code: 'name = "Asha"\nscore = 80\nscore += 10\nprint(name, score)' },
  { id: 'loop', title: 'Loop state', code: 'total = 0\nfor number in range(1, 5):\n    total += number\n    print(total)\nprint("Finished")' },
  { id: 'function', title: 'Function calls', code: 'def double(value):\n    result = value * 2\n    return result\n\nfor item in [2, 4, 6]:\n    print(double(item))' },
  { id: 'recursion', title: 'Recursion', code: 'def countdown(number):\n    if number == 0:\n        return "Go!"\n    return countdown(number - 1)\n\nprint(countdown(3))' },
]

export default function Debugger() {
  const location = useLocation()
  const incomingCode = (location.state as { code?: string } | null)?.code
  const [selected, setSelected] = useState(incomingCode ? 'custom' : examples[1].id)
  const [code, setCode] = useState(incomingCode || examples[1].code)
  const [trace, setTrace] = useState<TraceResult | null>(null)
  const [current, setCurrent] = useState(0)
  const [running, setRunning] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [loadError, setLoadError] = useState('')
  const event = trace?.events[current]
  const lines = code.split('\n')

  useEffect(() => {
    if (!playing || !trace?.events.length) return
    const timer = window.setInterval(() => {
      setCurrent((index) => {
        if (index >= trace.events.length - 1) {
          setPlaying(false)
          return index
        }
        return index + 1
      })
    }, 650)
    return () => window.clearInterval(timer)
  }, [playing, trace])

  function chooseExample(id: string) {
    const example = examples.find((item) => item.id === id)
    if (!example) return
    setSelected(id)
    setCode(example.code)
    setTrace(null)
    setCurrent(0)
    setPlaying(false)
    setLoadError('')
  }

  async function buildTrace() {
    if (!code.trim()) {
      setLoadError('Write a short Python program first.')
      return
    }
    setRunning(true)
    setPlaying(false)
    setTrace(null)
    setLoadError('')
    try {
      const result = await tracePython(code)
      setTrace(result)
      setCurrent(0)
      if (!result.events.length) setLoadError('No traceable lines were recorded. Add ordinary Python statements and try again.')
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : 'The Python tracer could not start.')
    } finally {
      setRunning(false)
    }
  }

  return (
    <div className="academy-page debugger-page">
      <header className="academy-hero compact-hero">
        <p className="eyebrow">VISUAL EXECUTION LAB</p>
        <h1>Watch Python change its mind.</h1>
        <p>Run a program once, then replay its real line events. Inspect local variables, function calls, return points, and output at your own pace.</p>
      </header>

      <div className="debugger-examples" aria-label="Trace examples">
        {examples.map((example) => <button key={example.id} className={selected === example.id ? 'active' : ''} onClick={() => chooseExample(example.id)}>{example.title}</button>)}
      </div>

      <div className="debugger-source">
        <div className="editor-toolbar"><span><Bug size={15} /> trace_program.py</span><Link to="/tutor" state={{ code }}>Review with rules-based tutor <ScanSearch size={15} /></Link></div>
        <label className="sr-only" htmlFor="trace-editor">Python program to trace</label>
        <textarea id="trace-editor" className="python-editor trace-editor" value={code} onChange={(event) => { setCode(event.target.value); setTrace(null); setPlaying(false) }} spellCheck={false} />
        <div className="editor-actions"><button className="button button-run" onClick={buildTrace} disabled={running}><Play size={16} />{running ? 'Recording execution…' : 'Run and record trace'}</button><span>Maximum 400 recorded events · avoid endless loops</span></div>
      </div>
      {loadError && <p className="form-error" role="alert">{loadError}</p>}

      {trace && event && (
        <section className="trace-workspace">
          <div className="trace-timeline">
            <button className="icon-button" aria-label="Previous execution event" disabled={current === 0} onClick={() => { setPlaying(false); setCurrent((value) => Math.max(0, value - 1)) }}><ArrowLeft size={18} /></button>
            <button className="icon-button" aria-label={playing ? 'Pause execution replay' : 'Play execution replay'} onClick={() => setPlaying((value) => !value)}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
            <label><span>Event {current + 1} of {trace.events.length}</span><input type="range" min={0} max={trace.events.length - 1} value={current} onChange={(event) => { setPlaying(false); setCurrent(Number(event.target.value)) }} aria-label="Execution event" /></label>
            <button className="icon-button" aria-label="Next execution event" disabled={current >= trace.events.length - 1} onClick={() => { setPlaying(false); setCurrent((value) => Math.min(trace.events.length - 1, value + 1)) }}><ArrowRight size={18} /></button>
            <button className="icon-button" aria-label="Restart execution replay" onClick={() => { setPlaying(false); setCurrent(0) }}><RotateCcw size={17} /></button>
          </div>

          <div className="trace-grid">
            <div className="trace-code">
              <div className="inspector-heading"><span>SOURCE</span><strong>{event.event.toUpperCase()} · line {event.line}</strong></div>
              <pre>{lines.map((line, index) => <div key={index} className={event.line === index + 1 ? 'current-line' : ''}><span>{index + 1}</span><code>{line || ' '}</code></div>)}</pre>
            </div>
            <div className="variable-inspector">
              <div className="inspector-heading"><span>LOCAL VARIABLES</span><strong>{Object.keys(event.locals).length}</strong></div>
              {Object.entries(event.locals).length ? <div className="variable-rows">{Object.entries(event.locals).map(([name, value]) => <div key={name}><code>{name}</code><span>{value}</span></div>)}</div> : <p>No local variables at this event.</p>}
            </div>
            <div className="stack-inspector">
              <div className="inspector-heading"><span>CALL STACK</span><strong>{event.stack.length}</strong></div>
              <div className="stack-list">{event.stack.map((frame, index) => <div key={`${frame}-${index}`}><span>{index + 1}</span><code>{frame}</code></div>)}</div>
            </div>
            <div className="trace-output">
              <div className="inspector-heading"><span>PROGRAM OUTPUT</span><strong>{trace.error ? 'ERROR' : 'RECORDED'}</strong></div>
              <pre>{trace.error || trace.output || 'No printed output.'}</pre>
            </div>
          </div>
        </section>
      )}
      <p className="runtime-note">The tracer records actual CPython line events through Pyodide. Replay shows recorded state; it does not reverse or re-execute side effects.</p>
    </div>
  )
}
