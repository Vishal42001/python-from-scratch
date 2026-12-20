import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router'
import Layout from './components/Layout'
import './App.css'

const Home = lazy(() => import('./pages/Home'))
const Learn = lazy(() => import('./pages/Learn'))
const Lesson = lazy(() => import('./pages/Lesson'))
const Practice = lazy(() => import('./pages/Practice'))
const Quiz = lazy(() => import('./pages/Quiz'))
const Reference = lazy(() => import('./pages/Reference'))
const MyPath = lazy(() => import('./pages/MyPath'))
const Projects = lazy(() => import('./pages/Projects'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Debugger = lazy(() => import('./pages/Debugger'))
const Tutor = lazy(() => import('./pages/Tutor'))

export default function App() {
  const location = useLocation()

  return (
    <Suspense fallback={<div className="route-loading" role="status"><span />Loading your next learning view…</div>}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/lesson/:lessonId" element={<Lesson />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/reference" element={<Reference />} />
          <Route path="/path" element={<MyPath />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:projectId" element={<ProjectDetail key={location.pathname} />} />
          <Route path="/debugger" element={<Debugger />} />
          <Route path="/tutor" element={<Tutor />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
