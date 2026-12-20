import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Check, RotateCcw, X } from 'lucide-react'
import { quizQuestions } from '../data/practice'
import { useProgress } from '../context/ProgressContext'

export default function Quiz() {
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const { bestQuiz, recordQuiz } = useProgress()
  const answered = Object.keys(answers).length
  const score = useMemo(() => quizQuestions.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0), [answers])
  const percentage = Math.round((score / quizQuestions.length) * 100)

  function choose(questionIndex: number, optionIndex: number) {
    setAnswers((current) => ({ ...current, [questionIndex]: optionIndex }))
    setError('')
  }

  function submitQuiz() {
    if (answered < quizQuestions.length) {
      setError(`Answer all ${quizQuestions.length} questions before submitting. ${quizQuestions.length - answered} remaining.`)
      return
    }
    setSubmitted(true)
    const mistakes = quizQuestions.flatMap((question, index) => answers[index] === question.answer ? [] : [index])
    recordQuiz(score, mistakes)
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
          <p className="eyebrow">KNOWLEDGE CHECK</p>
          <h1>How much Python stuck?</h1>
          <p>Twelve short questions covering values, collections, control flow, functions, files, and errors. You get one attempt per round—and a clear explanation afterward.</p>
        </div>
        <div className="quiz-best"><span>Personal best</span><strong>{bestQuiz === null ? '—' : `${bestQuiz}/${quizQuestions.length}`}</strong><small>Saved on this device</small></div>
      </header>

      {submitted && (
        <section className="quiz-result" aria-live="polite">
          <div className="quiz-score"><strong>{percentage}%</strong><span>{score} of {quizQuestions.length} correct</span></div>
          <div>
            <h2>{percentage >= 80 ? 'Strong work. Keep building.' : percentage >= 60 ? 'Good foundation. Review the gaps.' : 'A useful first check. Try the lessons again.'}</h2>
            <p>{percentage >= 80 ? 'You are ready for guided practice and more advanced lessons.' : 'Read the explanations below, revisit unfamiliar topics, then take another round.'}</p>
          </div>
          <button className="button button-primary" onClick={retake}><RotateCcw size={17} /> Try again</button>
        </section>
      )}

      <div className="quiz-progress">
        <span>{answered} of {quizQuestions.length} answered</span>
        <div role="progressbar" aria-label="Questions answered" aria-valuenow={answered} aria-valuemin={0} aria-valuemax={quizQuestions.length}><span style={{ width: `${(answered / quizQuestions.length) * 100}%` }} /></div>
      </div>

      <div className="question-list">
        {quizQuestions.map((question, questionIndex) => {
          const chosen = answers[questionIndex]
          const correct = chosen === question.answer
          return (
            <fieldset className={`question ${submitted ? (correct ? 'correct' : 'incorrect') : ''}`} key={question.question} disabled={submitted}>
              <legend><span>{String(questionIndex + 1).padStart(2, '0')}</span>{question.question}</legend>
              <div className="answer-options">
                {question.options.map((option, optionIndex) => (
                  <label key={option} className={chosen === optionIndex ? 'selected' : ''}>
                    <input type="radio" name={`question-${questionIndex}`} checked={chosen === optionIndex} onChange={() => choose(questionIndex, optionIndex)} />
                    <span className="radio-mark" />
                    <span>{option}</span>
                    {submitted && optionIndex === question.answer && <Check size={18} className="answer-correct" aria-label="Correct answer" />}
                    {submitted && chosen === optionIndex && optionIndex !== question.answer && <X size={18} className="answer-wrong" aria-label="Your incorrect answer" />}
                  </label>
                ))}
              </div>
              {submitted && <p className="answer-explanation"><strong>{correct ? 'Correct.' : 'Review this one.'}</strong> {question.explanation}</p>}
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
      {submitted && percentage < 80 && <Link to="/learn" className="button button-outline quiz-review-link">Review the lessons <ArrowRight size={17} /></Link>}
    </div>
  )
}
