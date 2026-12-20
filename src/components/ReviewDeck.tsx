import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, BookOpen, Check, Eye, RotateCcw } from 'lucide-react'
import { getLesson } from '../data/curriculum'
import { useProgress, type ReviewGrade } from '../context/ProgressContext'

export default function ReviewDeck() {
  const { completedLessons, reviewSchedule, gradeReview } = useProgress()
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [roundComplete, setRoundComplete] = useState(false)
  const [now] = useState(() => Date.now())
  const queue = completedLessons
    .filter((id) => reviewSchedule[id])
    .sort((a, b) => reviewSchedule[a].due - reviewSchedule[b].due)
  const lesson = queue[index] ? getLesson(queue[index]) : undefined

  if (!queue.length || roundComplete) {
    return (
      <div className="review-empty">
        <Check size={28} />
        <h3>{roundComplete ? 'Review round complete.' : 'Your review deck is ready.'}</h3>
        <p>{roundComplete ? 'Each card has been scheduled using your confidence rating. Come back when it is due.' : 'Complete a lesson and it will enter your spaced-revision schedule automatically.'}</p>
        {roundComplete ? <button className="text-button" onClick={() => { setRoundComplete(false); setIndex(0); setRevealed(false) }}><RotateCcw size={15} /> Review another round</button> : <Link to="/learn" className="text-link">Choose a lesson <ArrowRight size={16} /></Link>}
      </div>
    )
  }

  if (!lesson) return null
  const lessonId = lesson.id

  function grade(value: ReviewGrade) {
    gradeReview(lessonId, value)
    setRevealed(false)
    if (index >= queue.length - 1) setRoundComplete(true)
    else setIndex((current) => current + 1)
  }

  const due = reviewSchedule[lessonId].due <= now

  return (
    <div className="review-card">
      <div className="review-card-top"><span>Card {index + 1} / {queue.length}</span><span className={due ? 'due-label' : ''}>{due ? 'Due now' : 'Early review'}</span></div>
      <p className="eyebrow">{lesson.title}</p>
      <h3>Explain this concept in your own words.</h3>
      <p>Describe what it does, when you would use it, and one small example before revealing the lesson summary.</p>
      {revealed ? (
        <div className="review-answer">
          <strong>{lesson.summary}</strong>
          <ul>{lesson.keyPoints.map((point) => <li key={point}>{point}</li>)}</ul>
          <Link to={`/lesson/${lesson.id}`}><BookOpen size={15} /> Reopen lesson</Link>
        </div>
      ) : (
        <button className="button button-outline" onClick={() => setRevealed(true)}><Eye size={17} /> Reveal answer</button>
      )}
      {revealed && (
        <div className="review-ratings">
          <span>How confident did you feel?</span>
          <div>
            <button onClick={() => grade('again')}><strong>Again</strong><small>10 minutes</small></button>
            <button onClick={() => grade('hard')}><strong>Hard</strong><small>1 day</small></button>
            <button onClick={() => grade('good')}><strong>Good</strong><small>3+ days</small></button>
            <button onClick={() => grade('easy')}><strong>Easy</strong><small>7+ days</small></button>
          </div>
        </div>
      )}
    </div>
  )
}
