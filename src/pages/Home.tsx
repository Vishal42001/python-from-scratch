import { Link } from 'react-router'
import { ArrowRight, BookOpen, Bug, Check, Code2, FolderKanban, Map, ScanSearch, Terminal } from 'lucide-react'
import { courseModules, getModuleLessons, lessons } from '../data/curriculum'
import { projects } from '../data/projects'
import { useProgress } from '../context/ProgressContext'

const projectTracks = ['Automation', 'Data & AI', 'Web & APIs', 'Computer Science'] as const

export default function Home() {
  const { completedLessons } = useProgress()
  const nextLesson = lessons.find((lesson) => !completedLessons.includes(lesson.id)) ?? lessons[0]
  const percentage = Math.round((completedLessons.length / lessons.length) * 100)

  return (
    <div className="home-page">
      <section className="atlas-hero">
        <div className="atlas-hero-copy">
          <p className="eyebrow">THE PYTHON ATLAS · FROM SYNTAX TO SYSTEMS</p>
          <h1>Don’t just read Python.<br /><span>Learn to think in it.</span></h1>
          <p className="hero-intro">A local-first Python academy with clear lessons, real browser execution, guided projects, visual debugging, and a path that adapts to what you know.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to={`/lesson/${nextLesson.id}`}>
              {completedLessons.length ? 'Continue your path' : 'Start learning Python'}<ArrowRight size={19} />
            </Link>
            <Link className="button button-dark-outline" to="/path"><Map size={18} /> Find my starting point</Link>
          </div>
          <div className="hero-assurance"><Check size={16} /><span>No account. No setup. Progress stays in your browser.</span></div>
        </div>

        <div className="atlas-console" aria-label="A visual preview of Python execution">
          <div className="console-top"><span><i /> execution_atlas.py</span><span>CPYTHON / LIVE</span></div>
          <div className="console-code">
            <div><span>01</span><code><b>def</b> grow(skill, practice):</code></div>
            <div><span>02</span><code>    <b>return</b> skill + practice</code></div>
            <div><span>03</span><code> </code></div>
            <div className="active"><span>04</span><code>level = grow(<em>"Python"</em>, <em>" projects"</em>)</code></div>
            <div><span>05</span><code>print(level)</code></div>
          </div>
          <div className="console-inspection">
            <div><span>LOCALS</span><p><code>skill</code><strong>"Python"</strong></p><p><code>practice</code><strong>" projects"</strong></p></div>
            <div><span>OUTPUT</span><pre>Python projects</pre><small><i /> Ready to trace</small></div>
          </div>
          <Link to="/debugger">Open the visual execution lab <ArrowRight size={17} /></Link>
        </div>

        <div className="atlas-hero-stats">
          <div><strong>{lessons.length}</strong><span>original lessons</span></div>
          <div><strong>{courseModules.length}</strong><span>learning stages</span></div>
          <div><strong>{projects.length}</strong><span>guided projects</span></div>
          <div><strong>{percentage}%</strong><span>your course complete</span></div>
        </div>
      </section>

      <section className="atlas-intro">
        <p className="eyebrow">ONE LANGUAGE. MANY DIRECTIONS.</p>
        <div><h2>A map for the Python you need now—and the Python you will need next.</h2><p>Follow the sequence from first principles to professional topics, or enter at the stage that matches your goal. Every lesson includes plain-English explanations, working code, key pitfalls, and a next action.</p></div>
      </section>

      <section className="atlas-curriculum">
        <div className="section-heading split-heading">
          <div><p className="eyebrow">THE CURRICULUM ATLAS</p><h2>Twelve stages. Choose your next direction.</h2></div>
          <Link className="text-link" to="/learn">Explore every lesson <ArrowRight size={17} /></Link>
        </div>
        <div className="atlas-module-list">
          {courseModules.map((module, index) => {
            const moduleLessons = getModuleLessons(module.id)
            const done = moduleLessons.filter((lesson) => completedLessons.includes(lesson.id)).length
            return (
              <Link to={`/learn?module=${module.id}`} className="atlas-module-row" key={module.id}>
                <span className="atlas-module-number">{String(index + 1).padStart(2, '0')}</span>
                <div><span className="module-level">{module.level} · {moduleLessons.length} lessons</span><h3>{module.title}</h3><p>{module.description}</p></div>
                <div className="atlas-module-progress"><span>{done}/{moduleLessons.length}</span><div>{moduleLessons.map((lesson) => <i key={lesson.id} className={completedLessons.includes(lesson.id) ? 'filled' : ''} />)}</div></div>
                <ArrowRight size={21} />
              </Link>
            )
          })}
        </div>
      </section>

      <section className="atlas-tools">
        <div className="tools-heading"><p className="eyebrow">TOOLS THAT MAKE THINKING VISIBLE</p><h2>Go beyond the answer.<br />See how you got there.</h2><p>PyCraft connects explanation, execution, inspection, and revision in one learning loop.</p></div>
        <div className="tool-stories">
          <article className="tool-story tool-story-trace">
            <div className="tool-story-copy"><span>01 / VISUAL LAB</span><Bug size={26} /><h3>Watch every value change.</h3><p>Record real CPython execution, then step through source lines, local variables, function calls, returns, and output.</p><Link to="/debugger">Trace a program <ArrowRight size={17} /></Link></div>
            <div className="mini-trace" aria-hidden="true"><div><span>LINE</span><span>EVENT</span><span>total</span></div><div><code>2</code><span>line</span><strong>0</strong></div><div className="active"><code>3</code><span>line</span><strong>1</strong></div><div><code>3</code><span>line</span><strong>3</strong></div><div><code>3</code><span>line</span><strong>6</strong></div></div>
          </article>
          <article className="tool-story">
            <div className="tool-story-copy"><span>02 / RULES-BASED TUTOR</span><ScanSearch size={26} /><h3>Get feedback you can trust.</h3><p>Inspect code with Python’s real AST, decode common errors, and find focused explanations. Deterministic checks, honestly labelled.</p><Link to="/tutor">Inspect your code <ArrowRight size={17} /></Link></div>
            <div className="review-peek" aria-hidden="true"><span>STRUCTURE CHECK</span><p><Check size={15} /> Syntax parsed successfully</p><p><Check size={15} /> No mutable defaults found</p><p><Check size={15} /> 3 focused checks passed</p></div>
          </article>
          <article className="tool-story">
            <div className="tool-story-copy"><span>03 / ADAPTIVE PATH</span><Map size={26} /><h3>Practice what matters next.</h3><p>Use an optional placement check, learn from quiz mistakes, and revisit ideas with confidence-based spaced revision.</p><Link to="/path">Build my learning path <ArrowRight size={17} /></Link></div>
            <div className="path-peek" aria-hidden="true"><span>YOUR NEXT STEPS</span><div><i>01</i><strong>Functions &amp; scope</strong><small>Recommended now</small></div><div><i>02</i><strong>Testing with pytest</strong><small>Up next</small></div><div><i>03</i><strong>Generators</strong><small>Later</small></div></div>
          </article>
        </div>
      </section>

      <section className="atlas-projects">
        <div className="section-heading split-heading"><div><p className="eyebrow">PROJECT STUDIO</p><h2>Build evidence, not just completion percentages.</h2></div><p>Sixteen projects take you from a blank editor to a working outcome. Four flagship builds add detailed milestone instructions, automated checks, downloadable starter files, rubrics, and honest environment guidance.</p></div>
        <div className="project-track-grid">
          {projectTracks.map((track, index) => {
            const trackProjects = projects.filter((project) => project.track === track)
            return <Link to={`/projects?track=${encodeURIComponent(track)}`} key={track} className="project-track"><span>0{index + 1}</span><FolderKanban size={24} /><h3>{track}</h3><p>{trackProjects.map((project) => project.title).join(' · ')}</p><strong>{trackProjects.length} guided builds <ArrowRight size={16} /></strong></Link>
          })}
        </div>
        <Link to="/projects" className="button button-primary">Choose a project <ArrowRight size={18} /></Link>
      </section>

      <section className="learning-contract">
        <div><p className="eyebrow">YOUR LEARNING, YOUR DATA</p><h2>Private by default.<br />Portable by choice.</h2></div>
        <div><p>Lessons, notes, bookmarks, project milestones, quiz results, and revision schedules are stored only in this browser. Export everything as JSON whenever you want a backup.</p><ul><li><Check size={17} /> No registration or tracking profile</li><li><Check size={17} /> JSON progress export and import</li><li><Check size={17} /> Real Python through WebAssembly</li></ul><Link to="/path" className="text-link">Open my local dashboard <ArrowRight size={17} /></Link></div>
      </section>

      <section className="atlas-final-cta">
        <Terminal size={34} />
        <p className="eyebrow">READY FOR YOUR FIRST REAL RUN?</p>
        <h2>Open the editor.<br />Make Python do something.</h2>
        <div className="hero-actions"><Link className="button button-primary" to="/practice"><Code2 size={18} /> Try Python now</Link><Link className="button button-dark-outline" to="/learn"><BookOpen size={18} /> Browse the atlas</Link></div>
      </section>
    </div>
  )
}
