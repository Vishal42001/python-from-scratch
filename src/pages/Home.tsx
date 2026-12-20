import { Link } from 'react-router'
import { ArrowRight, Check, Play, CircleHelp, Code2 } from 'lucide-react'
import { courseModules, getModuleLessons, lessons } from '../data/curriculum'
import { useProgress } from '../context/ProgressContext'

export default function Home() {
  const { completedLessons } = useProgress()
  const nextLesson = lessons.find((lesson) => !completedLessons.includes(lesson.id)) ?? lessons[0]

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">A PRACTICAL PYTHON COURSE</p>
          <h1>Learn Python.<br /><span>Make it useful.</span></h1>
          <p className="hero-intro">Short explanations, real code, and immediate practice—from your first print statement to data tools and Django.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to={`/lesson/${nextLesson.id}`}>
              {completedLessons.length ? 'Continue learning' : 'Start with lesson one'}
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
            <Link className="text-link" to="/learn">Browse the full path <ArrowRight size={17} /></Link>
          </div>
          <ul className="hero-facts" aria-label="Course features">
            <li><strong>{lessons.length}</strong> focused lessons</li>
            <li><strong>8</strong> coding exercises</li>
            <li><strong>0</strong> accounts required</li>
          </ul>
        </div>
        <div className="hero-code" aria-label="Example Python program">
          <div className="hero-code-top"><span>first_program.py</span><span>01 / 49</span></div>
          <pre><code><span className="code-pink">name</span> = <span className="code-yellow">"future you"</span>{'\n'}<span className="code-pink">skills</span> = []{'\n\n'}<span className="code-pink">for</span> step <span className="code-pink">in</span> [<span className="code-yellow">"read"</span>, <span className="code-yellow">"run"</span>, <span className="code-yellow">"repeat"</span>]:{'\n'}    skills.append(step){'\n\n'}print(<span className="code-yellow">f"&#123;name&#125;: ready"</span>)</code></pre>
          <div className="hero-code-output"><Play size={15} fill="currentColor" aria-hidden="true" /><span>future you: ready</span></div>
        </div>
      </section>

      <section className="course-section">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">THE LEARNING PATH</p>
            <h2>One course. Seven clear stages.</h2>
          </div>
          <p>Follow the order or jump to what you need. Every lesson stands on its own and includes a working example.</p>
        </div>
        <div className="module-list">
          {courseModules.map((module) => {
            const moduleLessons = getModuleLessons(module.id)
            const done = moduleLessons.filter((lesson) => completedLessons.includes(lesson.id)).length
            const width = Math.round((done / moduleLessons.length) * 100)
            return (
              <Link to={`/learn?module=${module.id}`} className="module-row" key={module.id}>
                <div className="module-title-wrap">
                  <span className="module-level">{module.level}</span>
                  <h3>{module.title}</h3>
                  <p>{module.description}</p>
                  <div className="module-progress" aria-label={`${done} of ${moduleLessons.length} lessons complete`}>
                    <span style={{ width: `${width}%` }} />
                  </div>
                </div>
                <div className="module-meta">
                    <span>{done}/{moduleLessons.length} complete</span>
                    <ArrowRight size={22} aria-hidden="true" />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="learning-loop">
        <div className="loop-heading">
          <p className="eyebrow">LEARN BY DOING</p>
          <h2>Less reading about code.<br />More writing it.</h2>
        </div>
        <div className="loop-steps">
          <article>
            <span className="step-icon"><Check size={22} /></span>
            <h3>Understand</h3>
            <p>Plain-language explanations tell you what a concept does and when to use it.</p>
            <Link to="/lesson/variables">Read a lesson <ArrowRight size={16} /></Link>
          </article>
          <article>
            <span className="step-icon"><Code2 size={22} /></span>
            <h3>Experiment</h3>
            <p>Run real Python in the browser. Change the code, make mistakes, and see what happens.</p>
            <Link to="/practice">Open the editor <ArrowRight size={16} /></Link>
          </article>
          <article>
            <span className="step-icon"><CircleHelp size={22} /></span>
            <h3>Check yourself</h3>
            <p>Use guided exercises and a scored quiz to find what you understand and what to revisit.</p>
            <Link to="/quiz">Take the quiz <ArrowRight size={16} /></Link>
          </article>
        </div>
      </section>

      <section className="home-cta">
        <p className="eyebrow">NO SETUP NEEDED</p>
        <h2>Your next line of Python is one click away.</h2>
        <Link className="button button-primary" to="/practice">Try Python now <ArrowRight size={19} /></Link>
      </section>
    </div>
  )
}
