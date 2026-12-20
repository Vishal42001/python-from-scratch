import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Check, RotateCcw } from 'lucide-react'
import { placementQuestions } from '../data/practice'
import { getLesson } from '../data/curriculum'
import { useProgress } from '../context/ProgressContext'

export default function PlacementQuiz() {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [wrong, setWrong] = useState<string[]>([])
  const [finished, setFinished] = useState(false)
  const [resultIds, setResultIds] = useState<string[]>([])
  const { savePlacement } = useProgress()
  const question = placementQuestions[index]

  function next() {
    if (selected === null) return
    const nextWrong = selected === question.answer ? wrong : [...wrong, question.lessonId]
    setWrong(nextWrong)
    setSelected(null)
    if (index === placementQuestions.length - 1) {
      const unique = [...new Set(nextWrong)]
      setResultIds(unique)
      savePlacement(unique)
      setFinished(true)
    } else {
      setIndex((value) => value + 1)
    }
  }

  function restart() {
    setIndex(0)
    setSelected(null)
    setWrong([])
    setResultIds([])
    setFinished(false)
  }

  if (finished) {
    return (
      <div className="placement-result">
        <Check size={28} />
        <h3>{resultIds.length ? 'Your path is ready.' : 'Strong foundations. Keep moving.'}</h3>
        <p>{resultIds.length ? 'Start with these topics. You can change the order or explore any stage at any time.' : 'There are no obvious gaps in this short check. Continue into the core deep dive or choose a project.'}</p>
        {resultIds.length ? (
          <div className="recommendation-links">
            {resultIds.map((id) => {
              const lesson = getLesson(id)
              return lesson && <Link key={id} to={`/lesson/${id}`}>{lesson.title}<ArrowRight size={16} /></Link>
            })}
          </div>
        ) : <Link className="button button-primary" to="/learn?module=core-deep">Explore the deep dive <ArrowRight size={17} /></Link>}
        <button className="text-button" onClick={restart}><RotateCcw size={15} /> Retake placement</button>
      </div>
    )
  }

  return (
    <div className="placement-question">
      <div className="placement-progress"><span>Question {index + 1} of {placementQuestions.length}</span><span>{Math.round((index / placementQuestions.length) * 100)}%</span></div>
      <div className="placement-progress-track"><span style={{ width: `${(index / placementQuestions.length) * 100}%` }} /></div>
      <h3>{question.question}</h3>
      <div className="placement-options">
        {question.options.map((option, optionIndex) => (
          <button key={option} className={selected === optionIndex ? 'selected' : ''} onClick={() => setSelected(optionIndex)} aria-pressed={selected === optionIndex}>
            <span>{String.fromCharCode(65 + optionIndex)}</span>{option}
          </button>
        ))}
      </div>
      <button className="button button-primary" disabled={selected === null} onClick={next}>
        {index === placementQuestions.length - 1 ? 'Build my path' : 'Next question'} <ArrowRight size={17} />
      </button>
    </div>
  )
}
