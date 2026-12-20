import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, Check, ChevronRight, Circle, Clock3, Play, RotateCcw } from 'lucide-react'
import { projects } from '../data/projects'
import { useProgress } from '../context/ProgressContext'
import { runPython } from '../lib/python'
import CodeBlock from '../components/CodeBlock'

export default function ProjectDetail() {
  const { projectId } = useParams()
  const project = projects.find((item) => item.id === projectId)
  const { projectSteps, toggleProjectStep } = useProgress()
  const [mode, setMode] = useState<'starter' | 'solution'>('starter')
  const [code, setCode] = useState(project?.starter ?? '')
  const [output, setOutput] = useState('Run your program to check its output.')
  const [running, setRunning] = useState(false)
  const [passed, setPassed] = useState(false)

  if (!project) return <div className="academy-page empty-state"><h1>Project not found</h1><Link className="button button-primary" to="/projects">Back to projects</Link></div>

  const activeProject = project
  const doneSteps = projectSteps[activeProject.id] ?? []
  const browserCheck = Boolean(project.expectedOutput && !project.setup)
  const index = projects.findIndex((item) => item.id === project.id)
  const next = projects[index + 1]

  function changeMode(nextMode: 'starter' | 'solution') {
    setMode(nextMode)
    setCode(nextMode === 'starter' ? activeProject.starter : activeProject.solution)
    setPassed(false)
    setOutput('Run your program to check its output.')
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

  return (
    <div className="academy-page project-detail-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/projects">Projects</Link><ChevronRight size={14} /><span>{project.track}</span><ChevronRight size={14} /><span>{project.title}</span></nav>
      <header className="project-detail-hero">
        <div><p className="eyebrow">{project.track} · {project.level}</p><h1>{project.title}</h1><p>{project.description}</p></div>
        <div className="project-outcome"><span>THE OUTCOME</span><p>{project.outcome}</p><small><Clock3 size={15} /> Approximately {project.hours} hours</small></div>
      </header>

      <div className="project-detail-grid">
        <section className="milestone-panel">
          <div className="section-title-row"><div><p className="eyebrow">BUILD GUIDE</p><h2>Milestones</h2></div><span>{doneSteps.length}/{project.steps.length}</span></div>
          <div className="milestone-list">
            {project.steps.map((step, stepIndex) => {
              const complete = doneSteps.includes(stepIndex)
              return (
                <label key={step} className={complete ? 'complete' : ''}>
                  <input type="checkbox" checked={complete} onChange={() => toggleProjectStep(project.id, stepIndex)} />
                  <span>{complete ? <Check size={18} /> : <Circle size={17} />}</span>
                  <span><small>Milestone {stepIndex + 1}</small><strong>{step}</strong></span>
                </label>
              )
            })}
          </div>
          <div className="project-concepts"><strong>Skills you will use</strong><div>{project.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
        </section>

        <section className="project-code-panel">
          <div className="section-title-row"><div><p className="eyebrow">PROJECT WORKSPACE</p><h2>{browserCheck ? 'Build and check' : 'Starter and reference'}</h2></div><div className="code-mode-tabs"><button className={mode === 'starter' ? 'active' : ''} onClick={() => changeMode('starter')}>Starter</button><button className={mode === 'solution' ? 'active' : ''} onClick={() => changeMode('solution')}>Solution</button></div></div>
          {browserCheck ? (
            <>
              <label className="sr-only" htmlFor="project-editor">Project Python editor</label>
              <textarea id="project-editor" className="python-editor project-editor" value={code} onChange={(event) => setCode(event.target.value)} spellCheck={false} />
              <div className="project-run-row"><button className="button button-run" onClick={execute} disabled={running}><Play size={16} />{running ? 'Running…' : 'Run and check'}</button><button className="text-button" onClick={() => changeMode(mode)}><RotateCcw size={15} /> Reset code</button></div>
              <pre className={`project-output ${passed ? 'passed' : ''}`} aria-live="polite">{output}</pre>
            </>
          ) : (
            <>
              <CodeBlock code={code} runnable={false} />
              {project.setup && <p className="lesson-setup"><strong>Local setup:</strong> {project.setup}</p>}
            </>
          )}
        </section>
      </div>

      <nav className="lesson-pagination" aria-label="Project navigation"><Link to="/projects" className="lesson-previous"><ArrowLeft size={18} /><span><small>Back to</small><strong>All projects</strong></span></Link>{next && <Link to={`/projects/${next.id}`} className="lesson-next"><span><small>Next project</small><strong>{next.title}</strong></span><ArrowRight size={18} /></Link>}</nav>
    </div>
  )
}
