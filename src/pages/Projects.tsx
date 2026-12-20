import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { ArrowRight, Check, Clock3, FolderKanban } from 'lucide-react'
import { projects, type Project } from '../data/projects'
import { useProgress } from '../context/ProgressContext'

const tracks: Array<'All' | Project['track']> = ['All', 'Automation', 'Data & AI', 'Web & APIs', 'Computer Science']

export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedTrack = searchParams.get('track')
  const track = tracks.includes(requestedTrack as (typeof tracks)[number]) ? requestedTrack as (typeof tracks)[number] : 'All'
  const [query, setQuery] = useState('')
  const { projectSteps } = useProgress()
  const filtered = useMemo(() => projects.filter((project) => {
    const matchesTrack = track === 'All' || project.track === track
    const text = `${project.title} ${project.description} ${project.skills.join(' ')}`.toLowerCase()
    return matchesTrack && text.includes(query.toLowerCase())
  }), [track, query])

  function selectTrack(nextTrack: (typeof tracks)[number]) {
    const next = new URLSearchParams(searchParams)
    if (nextTrack === 'All') next.delete('track')
    else next.set('track', nextTrack)
    setSearchParams(next)
  }

  return (
    <div className="academy-page projects-page">
      <header className="academy-hero compact-hero">
        <p className="eyebrow">PROJECT STUDIO</p>
        <h1>Turn concepts into things that work.</h1>
        <p>Sixteen guided builds with milestones, starter code, reference solutions, and browser-checked exercises where the environment allows it.</p>
        <div className="hero-stat-line"><span><strong>{projects.length}</strong> projects</span><span><strong>4</strong> portfolio tracks</span><span><strong>64</strong> guided milestones</span></div>
      </header>

      <div className="project-controls">
        <label className="project-search"><span className="sr-only">Search projects</span><input type="search" placeholder="Search skills or projects…" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        <div className="filter-tabs" aria-label="Project track">{tracks.map((item) => <button key={item} className={track === item ? 'active' : ''} aria-pressed={track === item} onClick={() => selectTrack(item)}>{item}</button>)}</div>
      </div>

      <div className="project-grid">
        {filtered.map((project) => {
          const done = projectSteps[project.id]?.length ?? 0
          return (
            <Link to={`/projects/${project.id}`} className="project-card" key={project.id}>
              <div className="project-card-top"><span>{project.track}</span><span>{project.level}</span></div>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <div className="project-skills">{project.skills.slice(0, 3).map((skill) => <span key={skill}>{skill}</span>)}</div>
              <div className="project-card-progress"><div>{Array.from({ length: project.steps.length }, (_, index) => <i key={index} className={index < done ? 'filled' : ''} />)}</div><span>{done}/{project.steps.length} milestones</span></div>
              <div className="project-card-bottom"><span><Clock3 size={15} /> {project.hours} hours</span><span>Open project <ArrowRight size={17} /></span></div>
            </Link>
          )
        })}
      </div>
      {!filtered.length && <div className="empty-state"><FolderKanban size={35} /><h2>No projects found</h2><p>Try another track or search term.</p><button className="button button-primary" onClick={() => { selectTrack('All'); setQuery('') }}>Show every project</button></div>}
      <div className="project-note"><Check size={19} /><p><strong>Browser-checked projects</strong> compare your program’s real output. Framework and database projects include local setup instructions instead of pretending those services run in the browser.</p></div>
    </div>
  )
}
