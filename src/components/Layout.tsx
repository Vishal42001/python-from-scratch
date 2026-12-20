import { useEffect, useState, type FormEvent } from 'react'
import { NavLink, Link, Outlet, useLocation, useNavigate } from 'react-router'
import { BookOpen, Bug, Code2, FolderKanban, Home, Library, Map, Menu, ScanSearch, Search, X, ArrowUpRight } from 'lucide-react'
import { lessons } from '../data/curriculum'
import { useProgress } from '../context/ProgressContext'

const navigation = [
  { to: '/learn', label: 'Learn', icon: BookOpen },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/practice', label: 'Practice', icon: Code2 },
  { to: '/debugger', label: 'Visual lab', icon: Bug },
  { to: '/tutor', label: 'Tutor', icon: ScanSearch },
  { to: '/reference', label: 'Reference', icon: Library },
]

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [now] = useState(() => Date.now())
  const location = useLocation()
  const navigate = useNavigate()
  const { completedLessons, reviewSchedule } = useProgress()
  const percentage = Math.round((completedLessons.length / lessons.length) * 100)
  const dueCount = Object.values(reviewSchedule).filter((entry) => entry.due <= now).length

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  useEffect(() => {
    if (!menuOpen) return
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [menuOpen])

  function submitSearch(event: FormEvent) {
    event.preventDefault()
    const query = search.trim()
    navigate(query ? `/learn?query=${encodeURIComponent(query)}` : '/learn')
    setMenuOpen(false)
  }

  return (
    <div className="academy-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="academy-header">
        <NavLink to="/" className="academy-brand" aria-label="PyCraft home"><span>py_</span><strong>craft</strong><small>THE PYTHON ATLAS</small></NavLink>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ to, label }) => <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'active' : ''}>{label}</NavLink>)}
        </nav>
        <form className="header-search" role="search" onSubmit={submitSearch}>
          <Search size={16} /><label className="sr-only" htmlFor="academy-search">Search all lessons</label>
          <input id="academy-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${lessons.length} lessons…`} />
        </form>
        <NavLink to="/path" className="my-path-link"><Map size={17} /><span>My path</span>{dueCount > 0 && <i>{dueCount}</i>}</NavLink>
        <button className="header-menu-button" aria-label="Open navigation" onClick={() => setMenuOpen(true)}><Menu size={23} /></button>
      </header>

      {menuOpen && <button className="menu-backdrop" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      <aside className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`} aria-label="Mobile navigation">
        <div className="mobile-drawer-top"><NavLink to="/" className="academy-brand" onClick={() => setMenuOpen(false)}><span>py_</span><strong>craft</strong></NavLink><button className="icon-button" aria-label="Close navigation" onClick={() => setMenuOpen(false)}><X size={21} /></button></div>
        <form className="mobile-search" role="search" onSubmit={submitSearch}><Search size={17} /><label className="sr-only" htmlFor="mobile-academy-search">Search all lessons</label><input id="mobile-academy-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${lessons.length} lessons…`} /></form>
        <nav>
          <NavLink to="/" end onClick={() => setMenuOpen(false)}><Home size={19} />Home</NavLink>
          <NavLink to="/path" onClick={() => setMenuOpen(false)}><Map size={19} />My path{dueCount > 0 && <span>{dueCount} due</span>}</NavLink>
          {navigation.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} onClick={() => setMenuOpen(false)}><Icon size={19} />{label}</NavLink>)}
        </nav>
        <div className="mobile-progress"><div><span>Course completion</span><strong>{percentage}%</strong></div><div className="segmented-progress">{Array.from({ length: 10 }, (_, index) => <i key={index} className={index < Math.round(percentage / 10) ? 'filled' : ''} />)}</div><small>{completedLessons.length} of {lessons.length} lessons · saved locally</small></div>
      </aside>

      <main id="main-content"><Outlet /></main>
      <footer className="academy-footer">
        <div><Link to="/" className="footer-wordmark">py_craft<span>/atlas</span></Link><p>A complete, local-first Python learning academy. Original lessons, real execution, useful practice.</p></div>
        <div className="footer-links"><div><strong>Learn</strong><Link to="/learn">Curriculum</Link><Link to="/projects">Projects</Link><Link to="/quiz">Knowledge quiz</Link></div><div><strong>Tools</strong><Link to="/debugger">Visual lab</Link><Link to="/tutor">Rules-based tutor</Link><Link to="/path">Progress export</Link></div><div><strong>Python</strong><a href="https://docs.python.org/3/" target="_blank" rel="noreferrer">Official docs <ArrowUpRight size={13} /></a><a href="https://www.python.org/downloads/" target="_blank" rel="noreferrer">Download Python <ArrowUpRight size={13} /></a><Link to="/reference">Quick reference</Link></div></div>
        <div className="footer-bottom"><span>No accounts. No cloud progress. Your work stays yours.</span><span>{lessons.length} lessons · 16 projects · 1 learning atlas</span></div>
      </footer>
    </div>
  )
}
