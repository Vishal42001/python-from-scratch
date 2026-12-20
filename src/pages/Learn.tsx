import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { ArrowRight, Check, ChevronDown, Circle, Clock3, Lock, Play, SearchX } from 'lucide-react'
import { courseModules, getModuleLessons, lessons } from '../data/curriculum'
import { useProgress } from '../context/ProgressContext'

type Filter = 'all' | 'not-started' | 'completed'
type Level = 'all' | 'Beginner' | 'Intermediate' | 'Advanced'

export default function Learn() {
  const [filter, setFilter] = useState<Filter>('all')
  const [level, setLevel] = useState<Level>('all')
  const [maxTime, setMaxTime] = useState(0)
  const [searchParams, setSearchParams] = useSearchParams()
  const { completedLessons } = useProgress()
  const query = searchParams.get('query')?.trim() ?? ''
  const currentLesson = lessons.find((lesson) => !completedLessons.includes(lesson.id)) ?? lessons[lessons.length - 1]
  const currentModuleId = currentLesson.moduleId
  const moduleId = searchParams.get('module') ?? (query ? 'all' : currentModuleId)
  const [openModules, setOpenModules] = useState<Set<string>>(() => new Set([currentModuleId]))
  const currentModule = courseModules.find((module) => module.id === currentModuleId) ?? courseModules[0]
  const currentModuleLessons = getModuleLessons(currentModuleId)
  const currentModuleDone = currentModuleLessons.filter((lesson) => completedLessons.includes(lesson.id)).length

  const filteredLessons = useMemo(() => lessons.filter((lesson) => {
    const matchesQuery = !query || `${lesson.title} ${lesson.summary} ${lesson.keyPoints.join(' ')}`.toLowerCase().includes(query.toLowerCase())
    const matchesModule = moduleId === 'all' || lesson.moduleId === moduleId
    const isComplete = completedLessons.includes(lesson.id)
    const matchesFilter = filter === 'all' || (filter === 'completed' ? isComplete : !isComplete)
    const matchesLevel = level === 'all' || lesson.level === level
    const matchesTime = !maxTime || lesson.duration <= maxTime
    return matchesQuery && matchesModule && matchesFilter && matchesLevel && matchesTime
  }), [query, moduleId, filter, level, maxTime, completedLessons])

  function changeModule(value: string) {
    const next = new URLSearchParams(searchParams)
    next.set('module', value)
    if (value !== 'all') setOpenModules((current) => new Set([...current, value]))
    setSearchParams(next)
  }

  function toggleModule(id: string) {
    setOpenModules((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function clearFilters() {
    setFilter('all')
    setLevel('all')
    setMaxTime(0)
    setSearchParams({})
  }

  return (
    <div className="page-container learn-page">
      <header className="page-heading">
        <p className="eyebrow">YOUR DEPENDENCY-ORDERED PATH</p>
        <h1>Learn in a sequence that makes sense.</h1>
        <p>Start where you are. Stages stay collapsed until you need them, and prerequisite labels make clear what is current, available, or worth reviewing first.</p>
      </header>

      <section className="continue-stage">
        <div><p className="eyebrow">CURRENT STAGE · {currentModuleDone}/{currentModuleLessons.length} COMPLETE</p><h2>{currentModule.title}</h2><p>{currentModule.description}</p></div>
        <Link className="button button-primary" to={`/lesson/${currentLesson.id}`}><Play size={16} /> Continue: {currentLesson.title}</Link>
      </section>

      <div className="learn-toolbar">
        <div className="filter-tabs" aria-label="Filter by completion">
          {(['all', 'not-started', 'completed'] as Filter[]).map((item) => <button key={item} className={filter === item ? 'active' : ''} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item === 'all' ? 'All lessons' : item === 'not-started' ? 'Not started' : 'Completed'}</button>)}
        </div>
        <div className="curriculum-filters">
          <label className="module-select"><span>Stage</span><select value={moduleId} onChange={(event) => changeModule(event.target.value)}><option value="all">All stages</option>{courseModules.map((module) => <option key={module.id} value={module.id}>{module.shortTitle}</option>)}</select></label>
          <label className="module-select"><span>Level</span><select value={level} onChange={(event) => setLevel(event.target.value as Level)}><option value="all">Any level</option><option value="Beginner">Beginner</option><option value="Intermediate">Intermediate</option><option value="Advanced">Advanced</option></select></label>
          <label className="module-select"><span>Time</span><select value={maxTime} onChange={(event) => setMaxTime(Number(event.target.value))}><option value={0}>Any length</option><option value={5}>Up to 5 min</option><option value={8}>Up to 8 min</option><option value={10}>Up to 10 min</option></select></label>
        </div>
      </div>

      <div className="results-summary" aria-live="polite"><span>{filteredLessons.length} {filteredLessons.length === 1 ? 'lesson' : 'lessons'}</span>{query && <span>matching “{query}” across the atlas</span>}</div>

      {filteredLessons.length === 0 ? (
        <div className="empty-state"><SearchX size={36} strokeWidth={1.5} aria-hidden="true" /><h2>No lessons found</h2><p>Try another search or clear the current filters.</p><button className="button button-primary" onClick={clearFilters}>Clear filters</button></div>
      ) : (
        <div className="curriculum-groups">
          {courseModules.map((module) => {
            const moduleLessons = getModuleLessons(module.id).filter((lesson) => filteredLessons.includes(lesson))
            if (!moduleLessons.length) return null
            const open = Boolean(query) || openModules.has(module.id)
            return (
              <section className={`curriculum-group ${open ? 'is-open' : ''}`} key={module.id}>
                <button className="curriculum-group-heading" onClick={() => toggleModule(module.id)} aria-expanded={open} aria-controls={`module-${module.id}`}>
                  <div><span>{module.level} · {moduleLessons.length} lessons</span><h2>{module.title}</h2><p>{module.description}</p></div>
                  <span className="stage-toggle">{open ? 'Hide lessons' : 'Show lessons'}<ChevronDown size={19} /></span>
                </button>
                {open && <div className="lesson-list" id={`module-${module.id}`}>
                  {moduleLessons.map((lesson) => {
                    const complete = completedLessons.includes(lesson.id)
                    const current = lesson.id === currentLesson.id
                    const locked = !complete && !current && (lesson.prerequisites ?? []).some((id) => !completedLessons.includes(id))
                    const status = complete ? 'Completed' : current ? 'Current lesson' : locked ? 'Review prerequisites' : 'Available'
                    return (
                      <Link to={`/lesson/${lesson.id}`} className={`lesson-row ${locked ? 'locked' : ''} ${current ? 'current' : ''}`} key={lesson.id}>
                        <span className={`lesson-status ${complete ? 'complete' : ''}`} aria-label={status}>{complete ? <Check size={17} /> : current ? <Play size={15} /> : locked ? <Lock size={15} /> : <Circle size={16} />}</span>
                        <span className="lesson-row-copy"><strong>{lesson.title}</strong><span>{lesson.summary}</span></span>
                        <span className="lesson-row-meta"><small className={`lesson-state ${locked ? 'locked' : ''}`}>{status}</small><small>{lesson.level}</small><small><Clock3 size={12} /> {lesson.duration} min</small><ArrowRight size={19} aria-hidden="true" /></span>
                      </Link>
                    )
                  })}
                </div>}
              </section>
            )
          })}
        </div>
      )}
    </div>
  )
}
