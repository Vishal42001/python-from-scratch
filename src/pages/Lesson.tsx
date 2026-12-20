import { Link, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, Bug, Check, CheckCircle2, ChevronRight, Clock3, ScanSearch, StickyNote } from 'lucide-react'
import { getAdjacentLessons, getLesson, getModule } from '../data/curriculum'
import { projects, type Project } from '../data/projects'
import { useProgress } from '../context/ProgressContext'
import CodeBlock from '../components/CodeBlock'
import LessonPractice from '../components/LessonPractice'

const projectTracks: Record<string, Project['track']> = {
  'first-steps': 'Automation', collections: 'Automation', 'control-flow': 'Computer Science', 'objects-modules': 'Automation',
  'everyday-python': 'Automation', 'data-databases': 'Data & AI', django: 'Web & APIs', 'core-deep': 'Computer Science',
  'stdlib-automation': 'Automation', 'data-ai': 'Data & AI', 'web-apis': 'Web & APIs', 'cs-interview': 'Computer Science',
}

export default function Lesson() {
  const { lessonId } = useParams()
  const lesson = getLesson(lessonId)
  const { completedLessons, toggleLesson, bookmarkedLessons, toggleBookmark, lessonNotes, setLessonNote } = useProgress()

  if (!lesson) {
    return <div className="academy-page empty-state"><h1>Lesson not found</h1><p>The lesson may have moved. The full learning path can take you to the right place.</p><Link className="button button-primary" to="/learn">Back to all lessons</Link></div>
  }

  const module = getModule(lesson.moduleId)
  const { previous, next } = getAdjacentLessons(lesson.id)
  const complete = completedLessons.includes(lesson.id)
  const bookmarked = bookmarkedLessons.includes(lesson.id)
  const relatedProjects = projects.filter((project) => {
    if (project.track !== projectTracks[lesson.moduleId]) return false
    const prerequisites = project.prerequisites ?? []
    const completed = prerequisites.filter((id) => completedLessons.includes(id)).length
    return prerequisites.length === 0 || completed / prerequisites.length >= 0.7
  }).slice(0, 2)
  const prerequisiteLessons = (lesson.prerequisites ?? []).map(getLesson).filter((item) => item !== undefined)

  return (
    <article className="academy-page lesson-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/learn">Learn</Link><ChevronRight size={14} /><span>{module?.shortTitle}</span><ChevronRight size={14} /><span aria-current="page">{lesson.title}</span></nav>
      <header className="lesson-heading">
        <div><p className="eyebrow">{module?.title}</p><h1>{lesson.title}</h1><p>{lesson.summary}</p></div>
        <div className="lesson-heading-actions">
          <div className="lesson-meta"><span><Clock3 size={17} /> {lesson.duration} min read</span><span>{lesson.level}</span></div>
          <button className={`bookmark-button ${bookmarked ? 'active' : ''}`} onClick={() => toggleBookmark(lesson.id)} aria-pressed={bookmarked}>{bookmarked ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}{bookmarked ? 'Saved' : 'Bookmark'}</button>
        </div>
      </header>

      <div className="lesson-reading-layout">
        <div className="lesson-body">
          <section className="lesson-explanation"><h2>What you need to know</h2>{lesson.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>
          {prerequisiteLessons.length > 0 && <section className="lesson-prerequisites"><strong>Before this lesson</strong><div>{prerequisiteLessons.map((item) => <Link to={`/lesson/${item.id}`} key={item.id}>{item.title}<ArrowRight size={14} /></Link>)}</div></section>}
          {lesson.walkthrough && <section className="worked-example"><p className="eyebrow">WORKED EXAMPLE</p><h2>Follow the execution, step by step</h2><ol>{lesson.walkthrough.map((step) => <li key={step}>{step}</li>)}</ol></section>}
          <section className="lesson-code-section">
            <div className="lesson-section-title"><h2>See it in Python</h2>{lesson.runnable !== false && <span>Edit and run this in the practice editor.</span>}</div>
            <CodeBlock code={lesson.code} output={lesson.output} runnable={lesson.runnable} />
            {lesson.runnable !== false && <div className="lesson-tool-links"><Link to="/debugger" state={{ code: lesson.code }}><Bug size={16} /> Trace this program</Link><Link to="/tutor" state={{ code: lesson.code }}><ScanSearch size={16} /> Inspect with tutor</Link></div>}
            {lesson.setup && <p className="lesson-setup"><strong>Local setup:</strong> {lesson.setup}</p>}
          </section>
          {lesson.mistake && <section className="common-mistake"><p className="eyebrow">COMMON MISTAKE</p><h2>{lesson.mistake.title}</h2><pre><code>{lesson.mistake.code}</code></pre><p>{lesson.mistake.explanation}</p></section>}
          <section className="key-points"><h2>Keep these points</h2><ul>{lesson.keyPoints.map((point) => <li key={point}><Check size={18} /><span>{point}</span></li>)}</ul></section>
          <LessonPractice key={lesson.id} lesson={lesson} />
          <details className="deep-dive">
            <summary><span>Go deeper</span><strong>Turn this lesson into lasting knowledge</strong><ChevronRight size={18} /></summary>
            <div>{lesson.deeper ? lesson.deeper.map((item) => <p key={item}>{item}</p>) : <><p>Change one input in the example and predict the result before running it. Then trace the program and watch where each value changes. Finally, explain one key point aloud in your own words.</p><p>For a deeper test, combine this concept with a previous lesson or apply it in a related project. If the result surprises you, use the error decoder rather than copying the reference immediately.</p></>}<Link to="/debugger" state={{ code: lesson.code }}>Open the visual execution lab <ArrowRight size={16} /></Link></div>
          </details>
          <section className="lesson-notes"><div className="section-title-row"><div><p className="eyebrow">PRIVATE NOTEBOOK</p><h2>Your notes</h2></div><StickyNote size={23} /></div><label htmlFor="lesson-note">Write a question, example, or explanation in your own words.</label><textarea id="lesson-note" value={lessonNotes[lesson.id] ?? ''} onChange={(event) => setLessonNote(lesson.id, event.target.value)} placeholder="What do you want to remember from this lesson?" /><small>Saved automatically on this device and included in progress exports.</small></section>
          <section className={`completion-panel ${complete ? 'is-complete' : ''}`}><div>{complete && <CheckCircle2 size={25} />}<div><h2>{complete ? 'Lesson complete' : 'Finished this lesson?'}</h2><p>{complete ? 'A revision card has been scheduled. You can revisit it anytime.' : 'Mark it complete to update recommendations and schedule revision.'}</p></div></div><button className={`button ${complete ? 'button-outline' : 'button-primary'}`} onClick={() => toggleLesson(lesson.id)}>{complete ? 'Mark as not complete' : 'Mark complete'}</button></section>
        </div>
        <aside className="lesson-aside">
          <div><p className="eyebrow">APPLY IT</p><h2>{relatedProjects.length ? 'Prerequisite-ready projects' : 'Your next small build'}</h2>{relatedProjects.map((project) => <Link to={`/projects/${project.id}`} key={project.id}><span>{project.track}</span><strong>{project.title}</strong><p>{project.description}</p><ArrowRight size={17} /></Link>)}{!relatedProjects.length && <div className="lesson-small-task"><p>{lesson.checkpoint ? 'Demonstrate this topic in a focused coding checkpoint before taking on a larger project.' : 'Change the worked example, test an edge case, and explain the result in your notes before starting a larger project.'}</p>{lesson.checkpoint && <a href="#coding-checkpoint">Open this lesson’s checkpoint <ArrowRight size={16} /></a>}</div>}</div>
          <div className="lesson-aside-review"><p className="eyebrow">REMEMBER IT</p><h2>Review on your path</h2><p>Completion adds this topic to your spaced-revision deck.</p><Link to="/path">Open my learning path <ArrowRight size={16} /></Link></div>
        </aside>
      </div>

      <nav className="lesson-pagination" aria-label="Lesson navigation">
        {previous ? <Link to={`/lesson/${previous.id}`} className="lesson-previous"><ArrowLeft size={19} /><span><small>Previous lesson</small><strong>{previous.title}</strong></span></Link> : <span />}
        {next ? <Link to={`/lesson/${next.id}`} className="lesson-next"><span><small>Next lesson</small><strong>{next.title}</strong></span><ArrowRight size={19} /></Link> : <Link to="/quiz" className="lesson-next"><span><small>Course finished</small><strong>Take the final quiz</strong></span><ArrowRight size={19} /></Link>}
      </nav>
    </article>
  )
}
