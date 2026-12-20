import { useRef, useState, type ChangeEvent } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Bookmark, Check, Download, Flag, RotateCcw, Sparkles, Upload } from 'lucide-react'
import { lessons, getLesson } from '../data/curriculum'
import { projects } from '../data/projects'
import { quizLessonMap } from '../data/practice'
import { stageQuizzes } from '../data/stageQuizzes'
import { useProgress, type ProgressState } from '../context/ProgressContext'
import PlacementQuiz from '../components/PlacementQuiz'
import ReviewDeck from '../components/ReviewDeck'

export default function MyPath() {
  const {
    completedLessons, completedExercises, completedCheckpoints, bestQuiz, quizMistakes, quizResults, bookmarkedLessons, lessonNotes,
    projectSteps, reviewSchedule, placementRecommendations, snapshot, replaceProgress, resetProgress,
  } = useProgress()
  const fileInput = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState('')
  const [now] = useState(() => Date.now())
  const percentage = Math.round((completedLessons.length / lessons.length) * 100)
  const dueCount = Object.values(reviewSchedule).filter((entry) => entry.due <= now).length
  const completedProjectSteps = Object.values(projectSteps).reduce((sum, steps) => sum + steps.length, 0)
  const totalProjectSteps = projects.reduce((sum, project) => sum + project.steps.length, 0)
  const totalCheckpoints = lessons.filter((lesson) => lesson.checkpoint).length
  const assessedMistakes = Object.entries(quizResults).flatMap(([quizId, result]) => {
    const lessonIds = quizId === 'foundations' ? quizLessonMap : stageQuizzes[quizId]?.map((question) => question.lessonId) ?? []
    return result.mistakes.map((index) => lessonIds[index])
  })
  const recommendedIds = [...new Set([
    ...placementRecommendations,
    ...quizMistakes.map((index) => quizLessonMap[index]),
    ...assessedMistakes,
    ...lessons.filter((lesson) => !completedLessons.includes(lesson.id)).map((lesson) => lesson.id),
  ].filter(Boolean))].filter((id) => !completedLessons.includes(id)).slice(0, 5)

  function exportProgress() {
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `pycraft-progress-${new Date().toISOString().slice(0, 10)}.json`
    anchor.click()
    URL.revokeObjectURL(url)
    setMessage('Progress exported as a JSON file.')
  }

  async function importProgress(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      const parsed = JSON.parse(await file.text())
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.completedLessons)) throw new Error('invalid')
      replaceProgress(parsed as ProgressState)
      setMessage('Progress imported successfully.')
    } catch {
      setMessage('That file is not a valid PyCraft progress export. Your existing progress was not changed.')
    } finally {
      event.target.value = ''
    }
  }

  function clearProgress() {
    if (window.confirm('Reset all lesson, exercise, project, placement, and review progress on this device?')) {
      resetProgress()
      setMessage('Local progress has been reset.')
    }
  }

  return (
    <div className="academy-page path-page">
      <header className="path-hero">
        <div>
          <p className="eyebrow">MY LEARNING ATLAS</p>
          <h1>{completedLessons.length ? 'Your next useful step.' : 'Start with a clear signal.'}</h1>
          <p>{completedLessons.length ? 'Recommendations respond to completed lessons, placement answers, and quiz mistakes. You stay in control of the route.' : 'Take the optional placement check or begin with lesson one. Everything you do stays in this browser.'}</p>
          <div className="hero-actions">
            <Link className="button button-primary" to={recommendedIds[0] ? `/lesson/${recommendedIds[0]}` : '/learn'}>{completedLessons.length ? 'Continue learning' : 'Start lesson one'} <ArrowRight size={18} /></Link>
            <a className="text-link" href="#placement">Take placement check <Flag size={16} /></a>
          </div>
        </div>
        <div className="path-progress-panel">
          <span>COURSE COMPLETION</span>
          <strong>{percentage}%</strong>
          <div className="segmented-progress" role="progressbar" aria-label="Course completion" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100}>
            {Array.from({ length: 10 }, (_, index) => <i key={index} className={index < Math.round(percentage / 10) ? 'filled' : ''} />)}
          </div>
          <small>{completedLessons.length} of {lessons.length} lessons complete</small>
        </div>
      </header>

      <section className="path-stats" aria-label="Learning summary">
        <div><strong>{completedCheckpoints.length}/{totalCheckpoints}</strong><span>lesson checkpoints</span></div>
        <div><strong>{completedExercises.length}/8</strong><span>coding exercises</span></div>
        <div><strong>{completedProjectSteps}/{totalProjectSteps}</strong><span>project milestones</span></div>
        <div><strong>{dueCount}</strong><span>reviews due</span></div>
        <div><strong>{bestQuiz === null ? '—' : `${bestQuiz}/12`}</strong><span>best quiz score</span></div>
      </section>

      <div className="path-main-grid">
        <section className="recommended-section">
          <div className="section-title-row"><div><p className="eyebrow">ADAPTIVE NEXT STEPS</p><h2>Recommended for you</h2></div><Sparkles size={24} /></div>
          <div className="recommendation-list">
            {recommendedIds.length ? recommendedIds.map((id, index) => {
              const lesson = getLesson(id)
              if (!lesson) return null
              return (
                <Link to={`/lesson/${id}`} key={id}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div><strong>{lesson.title}</strong><small>{lesson.summary}</small></div>
                  <ArrowRight size={19} />
                </Link>
              )
            }) : <div className="review-empty"><Check size={25} /><h3>You completed the full path.</h3><p>Keep your skills active with projects and revision.</p><Link to="/projects" className="text-link">Choose a project <ArrowRight size={16} /></Link></div>}
          </div>
        </section>

        <aside className="path-side-stack">
          <section id="placement" className="placement-panel">
            <p className="eyebrow">OPTIONAL PLACEMENT</p>
            <h2>Find your starting point.</h2>
            <p>Eight questions. No score pressure—just a useful first route.</p>
            <PlacementQuiz />
          </section>
        </aside>
      </div>

      <section className="review-section">
        <div className="section-title-row"><div><p className="eyebrow">SPACED REVISION</p><h2>Remember what you learned.</h2><p>Cards return at different intervals based on your confidence rating.</p></div><span className="review-due-badge">{dueCount} due</span></div>
        <ReviewDeck />
      </section>

      <section className="bookmarks-section">
        <div className="section-title-row"><div><p className="eyebrow">SAVED FOR LATER</p><h2>Bookmarks and notes</h2></div><Bookmark size={24} /></div>
        {bookmarkedLessons.length ? (
          <div className="bookmark-grid">
            {bookmarkedLessons.map((id) => {
              const lesson = getLesson(id)
              if (!lesson) return null
              return <Link to={`/lesson/${id}`} key={id}><strong>{lesson.title}</strong><p>{lessonNotes[id]?.trim() || lesson.summary}</p><span>Open lesson <ArrowRight size={15} /></span></Link>
            })}
          </div>
        ) : <p className="empty-copy">Bookmark any lesson to keep it here. Your private lesson notes will appear beside it.</p>}
      </section>

      <section className="data-controls">
        <div><p className="eyebrow">YOUR DATA, PORTABLE</p><h2>Local-first by design.</h2><p>Export a backup before changing browsers or clearing site data. No account or cloud copy exists.</p></div>
        <div className="data-buttons">
          <button className="button button-primary" onClick={exportProgress}><Download size={17} /> Export progress</button>
          <button className="button button-outline" onClick={() => fileInput.current?.click()}><Upload size={17} /> Import backup</button>
          <input ref={fileInput} className="sr-only" type="file" accept="application/json,.json" onChange={importProgress} aria-label="Import PyCraft progress backup" />
          <button className="text-button danger-text" onClick={clearProgress}><RotateCcw size={15} /> Reset local progress</button>
        </div>
        {message && <p className="data-message" role="status">{message}</p>}
      </section>
    </div>
  )
}
