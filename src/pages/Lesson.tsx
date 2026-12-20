import { Link, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronRight, Clock3 } from 'lucide-react'
import { getAdjacentLessons, getLesson, getModule } from '../data/curriculum'
import { useProgress } from '../context/ProgressContext'
import CodeBlock from '../components/CodeBlock'

export default function Lesson() {
  const { lessonId } = useParams()
  const lesson = getLesson(lessonId)
  const { completedLessons, toggleLesson } = useProgress()

  if (!lesson) {
    return (
      <div className="page-container empty-state">
        <h1>Lesson not found</h1>
        <p>The lesson may have moved. The full learning path can take you to the right place.</p>
        <Link className="button button-primary" to="/learn">Back to all lessons</Link>
      </div>
    )
  }

  const module = getModule(lesson.moduleId)
  const { previous, next } = getAdjacentLessons(lesson.id)
  const complete = completedLessons.includes(lesson.id)

  return (
    <article className="page-container lesson-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/learn">Learn</Link><ChevronRight size={14} aria-hidden="true" />
        <span>{module?.shortTitle}</span><ChevronRight size={14} aria-hidden="true" />
        <span aria-current="page">{lesson.title}</span>
      </nav>

      <header className="lesson-heading">
        <div>
          <p className="eyebrow">{module?.title}</p>
          <h1>{lesson.title}</h1>
          <p>{lesson.summary}</p>
        </div>
        <div className="lesson-meta">
          <span><Clock3 size={17} /> {lesson.duration} min read</span>
          <span>{lesson.level}</span>
        </div>
      </header>

      <div className="lesson-body">
        <section className="lesson-explanation">
          <h2>What you need to know</h2>
          {lesson.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>

        <section>
          <div className="lesson-section-title">
            <h2>See it in Python</h2>
            {lesson.runnable !== false && <span>Edit and run this in the practice editor.</span>}
          </div>
          <CodeBlock code={lesson.code} output={lesson.output} runnable={lesson.runnable} />
          {lesson.setup && <p className="lesson-setup"><strong>Local setup:</strong> {lesson.setup}</p>}
        </section>

        <section className="key-points">
          <h2>Keep these points</h2>
          <ul>
            {lesson.keyPoints.map((point) => <li key={point}><Check size={18} aria-hidden="true" /><span>{point}</span></li>)}
          </ul>
        </section>

        <section className={`completion-panel ${complete ? 'is-complete' : ''}`}>
          <div>
            {complete && <CheckCircle2 size={25} aria-hidden="true" />}
            <div>
              <h2>{complete ? 'Lesson complete' : 'Finished this lesson?'}</h2>
              <p>{complete ? 'Nice work. You can revisit it anytime.' : 'Mark it complete to keep your learning path up to date.'}</p>
            </div>
          </div>
          <button className={`button ${complete ? 'button-outline' : 'button-primary'}`} onClick={() => toggleLesson(lesson.id)}>
            {complete ? 'Mark as not complete' : 'Mark complete'}
          </button>
        </section>
      </div>

      <nav className="lesson-pagination" aria-label="Lesson navigation">
        {previous ? (
          <Link to={`/lesson/${previous.id}`} className="lesson-previous">
            <ArrowLeft size={19} /><span><small>Previous lesson</small><strong>{previous.title}</strong></span>
          </Link>
        ) : <span />}
        {next ? (
          <Link to={`/lesson/${next.id}`} className="lesson-next">
            <span><small>Next lesson</small><strong>{next.title}</strong></span><ArrowRight size={19} />
          </Link>
        ) : (
          <Link to="/quiz" className="lesson-next"><span><small>Course finished</small><strong>Take the final quiz</strong></span><ArrowRight size={19} /></Link>
        )}
      </nav>
    </article>
  )
}
