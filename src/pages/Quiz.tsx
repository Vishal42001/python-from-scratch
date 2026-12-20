import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Check, Code2, RotateCcw, X } from 'lucide-react'
import { quizLessonMap, quizQuestions } from '../data/practice'
import { courseModules } from '../data/curriculum'
import { stageCheckpointLessons, stageQuizzes } from '../data/stageQuizzes'
import { useProgress } from '../context/ProgressContext'

export default function Quiz() {
  const [selectedQuiz, setSelectedQuiz] = useState('foundations')
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const { bestQuiz, quizResults, recordQuiz } = useProgress()
  const activeQuestions = selectedQuiz === 'foundations' ? quizQuestions : stageQuizzes[selectedQuiz]
  const activeModule = courseModules.find((module) => module.id === selectedQuiz)
  const activeTitle = activeModule?.shortTitle ?? 'Python foundations'
  const checkpointLessonId = selectedQuiz === 'foundations' ? 'functions' : stageCheckpointLessons[selectedQuiz]
  const savedBest = quizResults[selectedQuiz]?.score ?? (selectedQuiz === 'foundations' ? bestQuiz : null)
  const answered = Object.keys(answers).length
  const score = useMemo(() => activeQuestions.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0), [activeQuestions, answers])
  const percentage = Math.round((score / activeQuestions.length) * 100)

  function chooseQuiz(id: string) {
    setSelectedQuiz(id)
    setAnswers({})
    setSubmitted(false)
    setError('')
  }

  function choose(questionIndex: number, optionIndex: number) {
    setAnswers((current) => ({ ...current, [questionIndex]: optionIndex }))
    setError('')
  }

  function submitQuiz() {
    if (answered < activeQuestions.length) {
      setError(`Answer all ${activeQuestions.length} questions before submitting. ${activeQuestions.length - answered} remaining.`)
      return
    }
    setSubmitted(true)
    const mistakes = activeQuestions.flatMap((question, index) => answers[index] === question.answer ? [] : [index])
    recordQuiz(score, mistakes, selectedQuiz, activeQuestions.length)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function retake() {
    setAnswers({})
    setSubmitted(false)
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="page-container quiz-page">
      <header className="page-heading quiz-heading">
        <div>
          <p className="eyebrow">STAGE KNOWLEDGE CHECKS</p>
          <h1>Check the stage you are learning.</h1>
          <p>Start with twelve foundation questions, then choose focused checks for intermediate and advanced stages. Every answer includes an explanation and a lesson link.</p>
        </div>
        <div className="quiz-best"><span>Best for this stage</span><strong>{savedBest === null ? '—' : `${savedBest}/${activeQuestions.length}`}</strong><small>Saved on this device</small></div>
      </header>

      <section className="quiz-stage-controls" aria-label="Quiz stage selection">
        <div>
          <label htmlFor="quiz-stage">Choose a curriculum stage</label>
          <select id="quiz-stage" value={selectedQuiz} onChange={(event) => chooseQuiz(event.target.value)}>
            <option value="foundations">Python foundations · 12 questions</option>
            {courseModules.filter((module) => stageQuizzes[module.id]).map((module) => <option value={module.id} key={module.id}>{module.shortTitle} · 4 questions</option>)}
          </select>
          <p><strong>{activeTitle}</strong> · {activeQuestions.length} questions · one attempt per round</p>
        </div>
        <Link className="button button-outline" to={`/lesson/${checkpointLessonId}`}><Code2 size={17} /> Open stage coding checkpoint</Link>
      </section>

      {submitted && (
        <section className="quiz-result" aria-live="polite">
          <div className="quiz-score"><strong>{percentage}%</strong><span>{score} of {activeQuestions.length} correct</span></div>
          <div>
            <h2>{percentage >= 80 ? 'Strong work. Keep building.' : percentage >= 60 ? 'Good foundation. Review the gaps.' : 'A useful first check. Try the lessons again.'}</h2>
            <p>{percentage >= 80 ? 'Use the linked coding checkpoint to demonstrate the ideas in code.' : 'Read the explanations below, revisit unfamiliar topics, then take another round.'}</p>
          </div>
          <button className="button button-primary" onClick={retake}><RotateCcw size={17} /> Try again</button>
        </section>
      )}

      <div className="quiz-progress">
        <span>{answered} of {activeQuestions.length} answered</span>
        <div role="progressbar" aria-label="Questions answered" aria-valuenow={answered} aria-valuemin={0} aria-valuemax={activeQuestions.length}><span style={{ width: `${(answered / activeQuestions.length) * 100}%` }} /></div>
      </div>

      <div className="question-list">
        {activeQuestions.map((question, questionIndex) => {
          const chosen = answers[questionIndex]
          const correct = chosen === question.answer
          const lessonId = selectedQuiz === 'foundations' ? quizLessonMap[questionIndex] : stageQuizzes[selectedQuiz][questionIndex].lessonId
          return (
            <fieldset className={`question ${submitted ? (correct ? 'correct' : 'incorrect') : ''}`} key={`${selectedQuiz}-${question.question}`} disabled={submitted}>
              <legend><span>{String(questionIndex + 1).padStart(2, '0')}</span>{question.question}</legend>
              <div className="answer-options">
                {question.options.map((option, optionIndex) => (
                  <label key={option} className={chosen === optionIndex ? 'selected' : ''}>
                    <input type="radio" name={`${selectedQuiz}-question-${questionIndex}`} checked={chosen === optionIndex} onChange={() => choose(questionIndex, optionIndex)} />
                    <span className="radio-mark" />
                    <span>{option}</span>
                    {submitted && optionIndex === question.answer && <Check size={18} className="answer-correct" aria-label="Correct answer" />}
                    {submitted && chosen === optionIndex && optionIndex !== question.answer && <X size={18} className="answer-wrong" aria-label="Your incorrect answer" />}
                  </label>
                ))}
              </div>
              {submitted && <div className="answer-explanation"><p><strong>{correct ? 'Correct.' : 'Review this one.'}</strong> {question.explanation}</p><Link to={`/lesson/${lessonId}`} className="text-link">Review the linked lesson <ArrowRight size={14} /></Link></div>}
            </fieldset>
          )
        })}
      </div>

      {!submitted && (
        <div className="quiz-submit">
          <div>{error && <p className="form-error" role="alert">{error}</p>}<p>You can change any answer before submitting.</p></div>
          <button className="button button-primary" onClick={submitQuiz}>Check my answers <ArrowRight size={18} /></button>
        </div>
      )}
      {submitted && percentage < 80 && <Link to={`/learn?module=${selectedQuiz === 'foundations' ? 'first-steps' : selectedQuiz}`} className="button button-outline quiz-review-link">Review this stage <ArrowRight size={17} /></Link>}
    </div>
  )
}
