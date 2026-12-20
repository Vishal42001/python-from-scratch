import { useEffect, useState, type FormEvent } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router'
import { BookOpen, Code2, Home, Library, Menu, Search, CircleHelp, X, ArrowUpRight } from 'lucide-react'
import { lessons } from '../data/curriculum'
import { useProgress } from '../context/ProgressContext'

const navigation = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/learn', label: 'Learn', icon: BookOpen },
  { to: '/practice', label: 'Practice', icon: Code2 },
  { to: '/quiz', label: 'Quiz', icon: CircleHelp },
  { to: '/reference', label: 'Reference', icon: Library },
]

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState('')
  const location = useLocation()
  const navigate = useNavigate()
  const { completedLessons } = useProgress()
  const percentage = Math.round((completedLessons.length / lessons.length) * 100)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  function submitSearch(event: FormEvent) {
    event.preventDefault()
    const query = search.trim()
    navigate(query ? `/learn?query=${encodeURIComponent(query)}` : '/learn')
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      {menuOpen && <button className="menu-backdrop" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      <aside className={`app-sidebar ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
        <div className="brand-row">
          <NavLink to="/" className="brand" aria-label="PyCraft home" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">py_</span>
            <span className="brand-name">craft</span>
          </NavLink>
          <button className="icon-button sidebar-close" aria-label="Close navigation" onClick={() => setMenuOpen(false)}>
            <X size={22} />
          </button>
        </div>
        <p className="brand-note">Python, without the noise.</p>
        <nav className="primary-nav">
          {navigation.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="progress-label">
            <span>Your course</span>
            <strong>{percentage}%</strong>
          </div>
          <div className="progress-track" role="progressbar" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100} aria-label="Course completion">
            <span style={{ width: `${percentage}%` }} />
          </div>
          <p>{completedLessons.length} of {lessons.length} lessons complete</p>
          <NavLink to="/learn" className="continue-link" onClick={() => setMenuOpen(false)}>
            Open learning path <ArrowUpRight size={16} aria-hidden="true" />
          </NavLink>
          <small>Progress is saved on this device.</small>
        </div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <button className="icon-button menu-button" aria-label="Open navigation" onClick={() => setMenuOpen(true)}>
            <Menu size={23} />
          </button>
          <form className="search-form" role="search" onSubmit={submitSearch}>
            <Search size={18} aria-hidden="true" />
            <label className="sr-only" htmlFor="lesson-search">Search lessons</label>
            <input
              id="lesson-search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search 49 lessons…"
              type="search"
            />
            <kbd>Enter</kbd>
          </form>
          <NavLink to="/practice" className="topbar-practice">
            <Code2 size={18} aria-hidden="true" />
            <span>Try Python</span>
          </NavLink>
        </header>
        <main id="main-content">
          <Outlet />
        </main>
        <footer className="site-footer">
          <NavLink to="/" className="footer-brand">py_craft</NavLink>
          <p>Original lessons for curious people. Learn at your own pace.</p>
          <a href="https://www.python.org/" target="_blank" rel="noreferrer">Python.org <ArrowUpRight size={14} aria-hidden="true" /></a>
        </footer>
      </div>
    </div>
  )
}
