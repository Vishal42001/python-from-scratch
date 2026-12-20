import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { ArrowRight, BookOpen, Check, Code2, Search, ShieldCheck, TriangleAlert } from 'lucide-react'
import { courseModules, lessons } from '../data/curriculum'
import { reviewPython, type ReviewResult } from '../lib/python'

const errorGuides = [
  { name: 'SyntaxError', lessonId: 'syntax', title: 'Python cannot parse the code yet.', detail: 'Check the reported line and the line just before it for missing brackets, quotes, colons, or invalid structure.' },
  { name: 'IndentationError', lessonId: 'syntax', title: 'The block spacing is inconsistent.', detail: 'Use four spaces per level, keep related lines aligned, and avoid mixing tabs with spaces.' },
  { name: 'NameError', lessonId: 'scope', title: 'A name has not been defined in this scope.', detail: 'Check spelling, capitalization, assignment order, imports, and whether the name belongs to a different function.' },
  { name: 'TypeError', lessonId: 'data-types', title: 'An operation received the wrong kind or number of values.', detail: 'Print type(value), inspect function arguments, and convert values deliberately rather than guessing.' },
  { name: 'ValueError', lessonId: 'casting', title: 'The type is right, but the value is not accepted.', detail: 'Check the input content—for example, whether numeric text really contains a valid number.' },
  { name: 'IndexError', lessonId: 'lists', title: 'The sequence position does not exist.', detail: 'Remember that indexes start at zero and end at len(sequence) - 1. Check empty sequences first.' },
  { name: 'KeyError', lessonId: 'dictionaries', title: 'The dictionary does not contain that key.', detail: 'Use get() for optional keys or verify membership with in before using square brackets.' },
  { name: 'AttributeError', lessonId: 'classes', title: 'That attribute or method is not available on this object.', detail: 'Inspect the object’s type and spelling. A method may belong to another type entirely.' },
  { name: 'FileNotFoundError', lessonId: 'file-read', title: 'Python cannot find the file at the supplied path.', detail: 'Check the working directory, spelling, and use an absolute or pathlib-based path during diagnosis.' },
  { name: 'ModuleNotFoundError', lessonId: 'pip', title: 'The active Python environment cannot import the package.', detail: 'Activate the project environment, install the distribution with python -m pip, and check the import name.' },
  { name: 'ImportError', lessonId: 'modules', title: 'The module was found, but the requested import failed.', detail: 'Check the imported name, circular imports, package version, and whether a local file shadows the dependency.' },
  { name: 'ZeroDivisionError', lessonId: 'numbers', title: 'A divisor evaluated to zero.', detail: 'Guard the operation with a zero check and decide what the application should do in that case.' },
  { name: 'StopIteration', lessonId: 'iterators', title: 'The iterator has no further values.', detail: 'A for loop handles this signal automatically. When calling next() directly, supply a default or handle exhaustion deliberately.' },
  { name: 'RecursionError', lessonId: 'recursion', title: 'The call chain exceeded Python’s recursion limit.', detail: 'Verify the base case and ensure every recursive call makes measurable progress toward it. Consider iteration for deep inputs.' },
  { name: 'PermissionError', lessonId: 'file-delete', title: 'The operating system denied the requested operation.', detail: 'Check file permissions, whether the path is a directory, open file handles, and whether the process has access to that location.' },
  { name: 'UnicodeDecodeError', lessonId: 'file-read', title: 'The bytes do not match the selected text encoding.', detail: 'Confirm the source encoding rather than guessing. Use encoding="utf-8" for your own portable text files and handle external encodings explicitly.' },
  { name: 'AssertionError', lessonId: 'testing', title: 'An assertion evaluated to false.', detail: 'Compare the expected and actual values, inspect the smallest failing input, and fix the behavior or incorrect expectation—not the test’s ability to fail.' },
]

export default function Tutor() {
  const location = useLocation()
  const initialCode = (location.state as { code?: string } | null)?.code ?? 'def greet(name):\n    return "Hello, " + name\n\nprint(greet("learner"))'
  const [tab, setTab] = useState<'review' | 'concepts' | 'errors'>('review')
  const [code, setCode] = useState(initialCode)
  const [review, setReview] = useState<ReviewResult | null>(null)
  const [reviewing, setReviewing] = useState(false)
  const [query, setQuery] = useState('')
  const [moduleId, setModuleId] = useState('all')
  const [visibleCount, setVisibleCount] = useState(12)
  const [traceback, setTraceback] = useState('Traceback (most recent call last):\n  File "main.py", line 2, in <module>\nKeyError: "name"')
  const [decoded, setDecoded] = useState<(typeof errorGuides)[number] | null>(null)
  const [errorMessage, setErrorMessage] = useState('')
  const concepts = useMemo(() => lessons.filter((lesson) => {
    const matchesQuery = `${lesson.title} ${lesson.summary} ${lesson.keyPoints.join(' ')}`.toLowerCase().includes(query.toLowerCase())
    return matchesQuery && (moduleId === 'all' || lesson.moduleId === moduleId)
  }), [query, moduleId])
  const visibleConcepts = concepts.slice(0, visibleCount)

  async function analyze() {
    if (!code.trim()) {
      setErrorMessage('Paste some Python code first.')
      return
    }
    setReviewing(true)
    setErrorMessage('')
    try {
      setReview(await reviewPython(code))
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'The code reviewer could not start.')
    } finally {
      setReviewing(false)
    }
  }

  function decodeError() {
    const match = [...errorGuides].sort((a, b) => b.name.length - a.name.length).find((guide) => traceback.includes(guide.name))
    setDecoded(match ?? null)
  }

  return (
    <div className="academy-page tutor-page">
      <header className="academy-hero compact-hero"><p className="eyebrow">RULES-BASED TUTOR</p><h1>Useful feedback, with no AI pretence.</h1><p>Inspect Python structure through its real AST, decode common tracebacks, and find focused explanations across every lesson. Deterministic checks do not replace tests.</p></header>
      <div className="tutor-tabs" aria-label="Tutor mode"><button className={tab === 'review' ? 'active' : ''} onClick={() => setTab('review')}><Code2 size={17} /> Code review</button><button className={tab === 'concepts' ? 'active' : ''} onClick={() => setTab('concepts')}><BookOpen size={17} /> Concept help</button><button className={tab === 'errors' ? 'active' : ''} onClick={() => setTab('errors')}><TriangleAlert size={17} /> Error decoder</button></div>

      {tab === 'review' && <div className="tutor-review-grid">
        <section className="tutor-editor-panel"><div className="editor-toolbar"><span>review.py</span><span>AST-powered checks</span></div><label className="sr-only" htmlFor="review-editor">Python code to review</label><textarea id="review-editor" className="python-editor tutor-editor" value={code} onChange={(event) => { setCode(event.target.value); setReview(null) }} spellCheck={false} /><div className="editor-actions"><button className="button button-run" onClick={analyze} disabled={reviewing}>{reviewing ? 'Inspecting code…' : 'Review my code'} <ArrowRight size={16} /></button><span>Runs locally in your browser</span></div></section>
        <section className="review-results"><div className="section-title-row"><div><p className="eyebrow">INSPECTION RESULT</p><h2>What the checks found</h2></div><ShieldCheck size={24} /></div>{errorMessage && <p className="form-error" role="alert">{errorMessage}</p>}{!review && !errorMessage && <div className="review-empty"><Code2 size={28} /><h3>Ready when you are.</h3><p>The reviewer checks syntax, mutable defaults, bare excepts, None comparisons, eval, and possible endless loops.</p></div>}{review && <><div className="structure-stats">{Object.entries(review.summary).map(([label, value]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div><div className="review-issues">{review.issues.map((issue, index) => <article key={`${issue.title}-${index}`} className={issue.severity}><div>{issue.severity === 'warning' ? <TriangleAlert size={19} /> : <Check size={19} />}<strong>{issue.title}</strong>{issue.line && <span>Line {issue.line}</span>}</div><p>{issue.detail}</p></article>)}</div></>}</section>
      </div>}

      {tab === 'concepts' && <section className="concept-browser">
        <div className="concept-controls"><label className="concept-search"><Search size={20} /><span className="sr-only">Search concept help</span><input type="search" value={query} onChange={(event) => { setQuery(event.target.value); setVisibleCount(12) }} placeholder={`Search all ${lessons.length} concepts…`} /></label><label className="module-select"><span>Stage</span><select value={moduleId} onChange={(event) => { setModuleId(event.target.value); setVisibleCount(12) }}><option value="all">All stages</option>{courseModules.map((module) => <option key={module.id} value={module.id}>{module.shortTitle}</option>)}</select></label></div>
        <div className="concept-result-summary"><strong>{concepts.length} matching explanations</strong><span>Showing {Math.min(visibleCount, concepts.length)}</span></div>
        <div className="concept-results">{visibleConcepts.map((lesson) => <Link to={`/lesson/${lesson.id}`} key={lesson.id}><span>{lesson.level} · {lesson.duration} min</span><h2>{lesson.title}</h2><p>{lesson.summary}</p><strong>{lesson.keyPoints[0]}</strong><span className="concept-open">Open explanation <ArrowRight size={16} /></span></Link>)}</div>
        {visibleCount < concepts.length && <button className="button button-outline concept-more" onClick={() => setVisibleCount((count) => count + 12)}>Show 12 more explanations <ArrowRight size={16} /></button>}
        {!concepts.length && <div className="empty-state"><h2>No matching concept</h2><p>Try a broader term or browse the full learning path.</p><Link className="button button-primary" to="/learn">Browse all lessons</Link></div>}
      </section>}

      {tab === 'errors' && <section className="error-decoder"><div><p className="eyebrow">PASTE A TRACEBACK</p><h2>Start with the exception name.</h2><label className="sr-only" htmlFor="traceback-input">Python traceback</label><textarea id="traceback-input" value={traceback} onChange={(event) => { setTraceback(event.target.value); setDecoded(null) }} spellCheck={false} /><button className="button button-primary" onClick={decodeError}>Decode this error <ArrowRight size={17} /></button></div><div className="decoded-result">{decoded ? <><span>{decoded.name}</span><h2>{decoded.title}</h2><p>{decoded.detail}</p><Link to={`/lesson/${decoded.lessonId}`}>Open the related lesson <ArrowRight size={16} /></Link></> : <><TriangleAlert size={30} /><h2>No supported exception selected yet</h2><p>Paste a traceback containing one of the {errorGuides.length} supported exceptions, such as TypeError, StopIteration, or UnicodeDecodeError.</p></>}</div></section>}
    </div>
  )
}
