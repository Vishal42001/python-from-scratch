import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { getLesson } from '../data/curriculum'
import { projects } from '../data/projects'

function setMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.content = content
}

export default function RouteMetadata() {
  const location = useLocation()

  useEffect(() => {
    const path = location.pathname
    const lesson = path.startsWith('/lesson/') ? getLesson(decodeURIComponent(path.slice('/lesson/'.length))) : undefined
    const project = path.startsWith('/projects/') ? projects.find((item) => item.id === decodeURIComponent(path.slice('/projects/'.length))) : undefined
    const pages: Record<string, { title: string; description: string }> = {
      '/': { title: 'PyCraft Atlas — Learn Python with guided practice', description: 'A dependency-ordered Python atlas with original lessons, real execution, guided projects, and local-first progress.' },
      '/learn': { title: 'Python curriculum — PyCraft Atlas', description: 'Browse Python lessons by stage, difficulty, completion, and reading time with clear prerequisites.' },
      '/practice': { title: 'Python practice editor — PyCraft Atlas', description: 'Run real Python in your browser with autosaved playgrounds and guided coding exercises.' },
      '/quiz': { title: 'Stage Python quizzes — PyCraft Atlas', description: 'Check foundation, intermediate, and advanced Python stages with explained answers and lesson-linked review.' },
      '/reference': { title: 'Python quick reference — PyCraft Atlas', description: 'Search common Python built-ins and collection methods with concise examples.' },
      '/path': { title: 'My learning path — PyCraft Atlas', description: 'Review adaptive recommendations, checkpoints, revision cards, notes, and portable local progress.' },
      '/projects': { title: 'Guided Python projects — PyCraft Atlas', description: 'Build automation, data, web, and computer-science projects with prerequisites and testable milestones.' },
      '/debugger': { title: 'Visual Python execution lab — PyCraft Atlas', description: 'Replay real CPython events and inspect variables, call stacks, and output.' },
      '/tutor': { title: 'Rules-based Python tutor — PyCraft Atlas', description: 'Inspect code with Python AST, search every lesson, and decode common exceptions.' },
    }
    const content = lesson
      ? { title: `${lesson.title} — PyCraft Atlas`, description: lesson.summary }
      : project
        ? { title: `${project.title} project — PyCraft Atlas`, description: project.description }
        : pages[path] ?? { title: 'PyCraft Atlas', description: 'Learn Python with guided practice and real execution.' }
    document.title = content.title
    setMeta('meta[name="description"]', 'name', 'description', content.description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', content.title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', content.description)
    setMeta('meta[property="og:type"]', 'property', 'og:type', lesson || project ? 'article' : 'website')
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary')
  }, [location.pathname])

  return null
}
