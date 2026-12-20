import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { ArrowRight, Check, Circle, SearchX } from 'lucide-react'
import { courseModules, getModuleLessons, lessons } from '../data/curriculum'
import { useProgress } from '../context/ProgressContext'

type Filter = 'all' | 'not-started' | 'completed'

export default function Learn() {
  const [filter, setFilter] = useState<Filter>('all')
  const [searchParams, setSearchParams] = useSearchParams()
  const { completedLessons } = useProgress()
  const query = searchParams.get('query')?.trim() ?? ''
  const moduleId = searchParams.get('module') ?? 'all'

  const filteredLessons = useMemo(() => lessons.filter((lesson) => {
    const matchesQuery = !query || `${lesson.title} ${lesson.summary} ${lesson.keyPoints.join(' ')}`.toLowerCase().includes(query.toLowerCase())
    const matchesModule = moduleId === 'all' || lesson.moduleId === moduleId
    const isComplete = completedLessons.includes(lesson.id)
    const matchesFilter = filter === 'all' || (filter === 'completed' ? isComplete : !isComplete)
    return matchesQuery && matchesModule && matchesFilter
  }), [query, moduleId, filter, completedLessons])

  function changeModule(value: string) {
    const next = new URLSearchParams(searchParams)
    if (value === 'all') next.delete('module')
    else next.set('module', value)
    setSearchParams(next)
  }

  function clearFilters() {
    setFilter('all')
    setSearchParams({})
  }

  return (
    <div className="page-container learn-page">
      <header className="page-heading">
        <p className="eyebrow">LEARN</p>
        <h1>The Python learning path</h1>
        <p>Begin with the essentials, then move into objects, files, data, databases, and web development. Your place is saved automatically on this device.</p>
      </header>

      <div className="learn-toolbar">
        <div className="filter-tabs" aria-label="Filter by completion">
          {(['all', 'not-started', 'completed'] as Filter[]).map((item) => (
            <button key={item} className={filter === item ? 'active' : ''} aria-pressed={filter === item} onClick={() => setFilter(item)}>
              {item === 'all' ? 'All lessons' : item === 'not-started' ? 'Not started' : 'Completed'}
            </button>
          ))}
        </div>
        <label className="module-select">
          <span>Stage</span>
          <select value={moduleId} onChange={(event) => changeModule(event.target.value)}>
            <option value="all">All stages</option>
            {courseModules.map((module) => <option key={module.id} value={module.id}>{module.shortTitle}</option>)}
          </select>
        </label>
      </div>

      <div className="results-summary" aria-live="polite">
        <span>{filteredLessons.length} {filteredLessons.length === 1 ? 'lesson' : 'lessons'}</span>
        {query && <span>matching “{query}”</span>}
      </div>

      {filteredLessons.length === 0 ? (
        <div className="empty-state">
          <SearchX size={36} strokeWidth={1.5} aria-hidden="true" />
          <h2>No lessons found</h2>
          <p>Try another search or clear the current filters.</p>
          <button className="button button-primary" onClick={clearFilters}>Clear filters</button>
        </div>
      ) : (
        <div className="curriculum-groups">
          {courseModules.map((module) => {
            const moduleLessons = getModuleLessons(module.id).filter((lesson) => filteredLessons.includes(lesson))
            if (!moduleLessons.length) return null
            return (
              <section className="curriculum-group" key={module.id}>
                <div className="curriculum-group-heading">
                  <div>
                    <span>{module.level}</span>
                    <h2>{module.title}</h2>
                  </div>
                  <p>{moduleLessons.length} lessons</p>
                </div>
                <div className="lesson-list">
                  {moduleLessons.map((lesson) => {
                    const complete = completedLessons.includes(lesson.id)
                    return (
                      <Link to={`/lesson/${lesson.id}`} className="lesson-row" key={lesson.id}>
                        <span className={`lesson-status ${complete ? 'complete' : ''}`} aria-label={complete ? 'Completed' : 'Not completed'}>
                          {complete ? <Check size={17} /> : <Circle size={16} />}
                        </span>
                        <span className="lesson-row-copy">
                          <strong>{lesson.title}</strong>
                          <span>{lesson.summary}</span>
                        </span>
                        <span className="lesson-row-meta">
                          <small>{lesson.level}</small>
                          <small>{lesson.duration} min</small>
                          <ArrowRight size={19} aria-hidden="true" />
                        </span>
                      </Link>
                    )
                  })}
                </div>
              </section>
            )
          })}
        </div>
      )}
    </div>
  )
}
