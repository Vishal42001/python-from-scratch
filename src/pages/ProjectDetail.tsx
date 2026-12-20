import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, Check, ChevronRight, Circle, Clock3, Download, Lightbulb, Play, RotateCcw, ShieldCheck } from 'lucide-react'
import { projects } from '../data/projects'
import { getLesson } from '../data/curriculum'
import { useProgress } from '../context/ProgressContext'
import { runPython } from '../lib/python'
import CodeBlock from '../components/CodeBlock'

function readSavedProjectCode(projectId: string, mode: 'starter' | 'solution', fallback: string) {
  try { return localStorage.getItem(`pycraft-project-code-v1:${projectId}:${mode}`) ?? fallback } catch { return fallback }
}

export default function ProjectDetail() {
  const { projectId } = useParams()
  const project = projects.find((item) => item.id === projectId)
  const { projectSteps, toggleProjectStep, completedLessons } = useProgress()
  const [mode, setMode] = useState<'starter' | 'solution'>('starter')
  const [code, setCode] = useState(() => project ? readSavedProjectCode(project.id, 'starter', project.starter) : '')
  const [output, setOutput] = useState('Run your program or a milestone checkpoint to verify its behavior.')
  const [running, setRunning] = useState(false)
  const [passed, setPassed] = useState(false)
  const [hints, setHints] = useState<Record<number, number>>({})
  const [downloading, setDownloading] = useState(false)

  if (!project) return <div className="academy-page empty-state"><h1>Project not found</h1><Link className="button button-primary" to="/projects">Back to projects</Link></div>

  const activeProject = project
  const doneSteps = projectSteps[activeProject.id] ?? []
  const browserCheck = Boolean(activeProject.expectedOutput && !activeProject.setup)
  const index = projects.findIndex((item) => item.id === activeProject.id)
  const next = projects[index + 1]
  const guide = activeProject.guidance
  const prerequisites = (activeProject.prerequisites ?? []).map(getLesson).filter((item) => item !== undefined)

  function persistCode(value: string) {
    setCode(value)
    setPassed(false)
    try { localStorage.setItem(`pycraft-project-code-v1:${activeProject.id}:${mode}`, value) } catch { /* Storage may be unavailable. */ }
  }

  function changeMode(nextMode: 'starter' | 'solution') {
    setMode(nextMode)
    const fallback = nextMode === 'starter' ? activeProject.starter : activeProject.solution
    setCode(readSavedProjectCode(activeProject.id, nextMode, fallback))
    setPassed(false)
    setOutput(nextMode === 'solution' ? 'Reference solution opened. Attempt each milestone before copying it into your own build.' : 'Run your program or a milestone checkpoint to verify its behavior.')
  }

  async function execute() {
    setRunning(true)
    setPassed(false)
    setOutput('Preparing Python…')
    const result = await runPython(code)
    if (result.error) {
      setOutput(result.error)
    } else {
      const correct = result.output.trim() === activeProject.expectedOutput?.trim()
      setPassed(correct)
      setOutput([result.output || 'No printed output.', correct ? '\nCHECK PASSED' : '\nOUTPUT DOES NOT MATCH YET'].join(''))
    }
    setRunning(false)
  }

  async function runMilestone(stepIndex: number) {
    const milestone = guide?.milestones[stepIndex]
    if (!milestone?.testCode || !milestone.expectedOutput) return
    setRunning(true)
    setPassed(false)
    setOutput(`Running milestone ${stepIndex + 1} checkpoint…`)
    const result = await runPython(`${code}\n\n${milestone.testCode}`)
    if (result.error) {
      setOutput([result.output, result.error].filter(Boolean).join('\n\n'))
    } else {
      const correct = result.output.trim().endsWith(milestone.expectedOutput.trim())
      setPassed(correct)
      setOutput([result.output || 'No printed output.', correct ? `\nMILESTONE ${stepIndex + 1} VERIFIED` : `\nMILESTONE NOT YET PASSED\nExpected final output:\n${milestone.expectedOutput}`].join(''))
      if (correct && !doneSteps.includes(stepIndex)) toggleProjectStep(activeProject.id, stepIndex)
    }
    setRunning(false)
  }

  function resetCode() {
    const fallback = mode === 'starter' ? activeProject.starter : activeProject.solution
    if (code !== fallback && !window.confirm('Replace your saved project code with the original version?')) return
    persistCode(fallback)
    setOutput('Run your program or a milestone checkpoint to verify its behavior.')
  }

  async function downloadStructure() {
    setDownloading(true)
    try {
      const JSZip = (await import('jszip')).default
      const zip = new JSZip()
      const milestoneText = activeProject.steps.map((step, stepIndex) => {
        const detail = guide?.milestones[stepIndex]
        return [`## ${stepIndex + 1}. ${step}`, ...(detail?.instructions ?? []), detail ? `Example: ${detail.example}` : ''].filter(Boolean).join('\n')
      }).join('\n\n')
      const readme = `# ${activeProject.title}\n\n${activeProject.description}\n\n## Expected outcome\n${activeProject.outcome}\n\n## Starting knowledge\n${guide?.startingKnowledge ?? 'Review the prerequisite lessons linked in PyCraft.'}\n\n${milestoneText}\n\n## Completion rubric\n${(guide?.rubric ?? ['The program meets the project outcome.', 'Normal cases and relevant edge cases are tested.', 'The final explanation documents limitations and next steps.']).map((item) => `- ${item}`).join('\n')}\n\n## Reflection\n${(guide?.reflection ?? ['What did you verify, and what remains untested?']).map((item) => `- ${item}`).join('\n')}\n`
      zip.file(`${activeProject.id}/README.md`, readme)
      zip.file(`${activeProject.id}/main.py`, activeProject.starter)
      const tests = Object.values(guide?.milestones ?? {}).map((milestone) => milestone.testCode).filter(Boolean).join('\n\n')
      zip.file(`${activeProject.id}/test_main.py`, `from main import *\n\n${tests || '# Add behavior and edge-case tests here.'}\n`)
      const blob = await zip.generateAsync({ type: 'blob' })
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = `${activeProject.id}-starter.zip`
      anchor.click()
      URL.revokeObjectURL(url)
      setOutput('Starter structure downloaded: README.md, main.py, and test_main.py.')
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="academy-page project-detail-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/projects">Projects</Link><ChevronRight size={14} /><span>{activeProject.track}</span><ChevronRight size={14} /><span>{activeProject.title}</span></nav>
      <header className="project-detail-hero">
        <div><p className="eyebrow">{activeProject.track} · {activeProject.level}</p><h1>{activeProject.title}</h1><p>{activeProject.description}</p></div>
        <div className="project-outcome"><span>THE OUTCOME</span><p>{activeProject.outcome}</p><small><Clock3 size={15} /> Approximately {activeProject.hours} hours</small><button className="button button-outline" onClick={downloadStructure} disabled={downloading}><Download size={16} />{downloading ? 'Preparing…' : 'Download starter structure'}</button></div>
      </header>

      <section className="project-prerequisites"><div><p className="eyebrow">BEFORE YOU BUILD</p><h2>Expected starting knowledge</h2><p>{guide?.startingKnowledge ?? 'Review these lessons before relying on the reference solution.'}</p></div><div>{prerequisites.map((lesson) => <Link key={lesson.id} to={`/lesson/${lesson.id}`} className={completedLessons.includes(lesson.id) ? 'complete' : ''}>{completedLessons.includes(lesson.id) ? <Check size={14} /> : <Circle size={13} />}{lesson.title}<ArrowRight size={13} /></Link>)}</div></section>

      <div className="project-detail-grid">
        <section className="milestone-panel">
          <div className="section-title-row"><div><p className="eyebrow">BUILD GUIDE</p><h2>Milestones</h2></div><span>{doneSteps.length}/{activeProject.steps.length}</span></div>
          <div className="milestone-list">
            {activeProject.steps.map((step, stepIndex) => {
              const complete = doneSteps.includes(stepIndex)
              const milestone = guide?.milestones[stepIndex]
              const hintCount = hints[stepIndex] ?? 0
              return (
                <div className={`guided-milestone ${complete ? 'complete' : ''}`} key={step}>
                  <label>
                    <input type="checkbox" checked={complete} onChange={() => toggleProjectStep(activeProject.id, stepIndex)} />
                    <span>{complete ? <Check size={18} /> : <Circle size={17} />}</span>
                    <span><small>Milestone {stepIndex + 1}{milestone?.testCode ? ' · testable' : ''}</small><strong>{step}</strong></span>
                  </label>
                  {milestone && <div className="milestone-guidance">
                    <ol>{milestone.instructions.map((instruction) => <li key={instruction}>{instruction}</li>)}</ol>
                    <div className="milestone-example"><strong>Expected example</strong><p>{milestone.example}</p></div>
                    <div className="milestone-tools">
                      <button className="hint-button" disabled={hintCount >= milestone.hints.length} onClick={() => setHints((current) => ({ ...current, [stepIndex]: hintCount + 1 }))}><Lightbulb size={14} />{hintCount ? 'Next hint' : 'Reveal hint'}</button>
                      {browserCheck && milestone.testCode && <button className="button button-outline" disabled={running} onClick={() => runMilestone(stepIndex)}><ShieldCheck size={15} /> Verify milestone</button>}
                    </div>
                    {hintCount > 0 && <ul className="milestone-hints">{milestone.hints.slice(0, hintCount).map((hint) => <li key={hint}>{hint}</li>)}</ul>}
                  </div>}
                </div>
              )
            })}
          </div>
          <div className="project-concepts"><strong>Skills you will use</strong><div>{activeProject.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
        </section>

        <section className="project-code-panel">
          <div className="section-title-row"><div><p className="eyebrow">PROJECT WORKSPACE</p><h2>{browserCheck ? 'Build and check' : 'Starter and reference'}</h2></div><div className="code-mode-tabs"><button className={mode === 'starter' ? 'active' : ''} onClick={() => changeMode('starter')}>Starter</button><button className={mode === 'solution' ? 'active' : ''} onClick={() => changeMode('solution')}>Solution</button></div></div>
          {browserCheck ? (
            <>
              <label className="sr-only" htmlFor="project-editor">Project Python editor</label>
              <textarea id="project-editor" className="python-editor project-editor" value={code} onChange={(event) => persistCode(event.target.value)} spellCheck={false} />
              <div className="project-run-row"><button className="button button-run" onClick={execute} disabled={running}><Play size={16} />{running ? 'Running…' : 'Run full demonstration'}</button><button className="text-button" onClick={resetCode}><RotateCcw size={15} /> Reset code</button></div>
              <pre className={`project-output ${passed ? 'passed' : ''}`} aria-live="polite">{output}</pre>
              <p className="workspace-save-note">Workspace code is saved locally for both starter and solution modes.</p>
            </>
          ) : (
            <>
              <CodeBlock code={code} runnable={false} />
              {activeProject.setup && <p className="lesson-setup"><strong>Local setup:</strong> {activeProject.setup}</p>}
              <button className="button button-outline" onClick={resetCode}><RotateCcw size={15} /> Restore original {mode}</button>
            </>
          )}
        </section>
      </div>

      {guide && <section className="project-completion-guide"><div><p className="eyebrow">COMPLETION RUBRIC</p><h2>What “done” means</h2><ul>{guide.rubric.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul></div><div><p className="eyebrow">FINAL DEMONSTRATION & REFLECTION</p><h2>Explain the evidence</h2><p>Run the final demonstration, show your tests, then answer these prompts in your project README.</p><ol>{guide.reflection.map((item) => <li key={item}>{item}</li>)}</ol></div></section>}

      <nav className="lesson-pagination" aria-label="Project navigation"><Link to="/projects" className="lesson-previous"><ArrowLeft size={18} /><span><small>Back to</small><strong>All projects</strong></span></Link>{next && <Link to={`/projects/${next.id}`} className="lesson-next"><span><small>Next project</small><strong>{next.title}</strong></span><ArrowRight size={18} /></Link>}</nav>
    </div>
  )
}
