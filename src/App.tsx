import { Navigate, Route, Routes, useLocation } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import Learn from './pages/Learn'
import Lesson from './pages/Lesson'
import Practice from './pages/Practice'
import Quiz from './pages/Quiz'
import Reference from './pages/Reference'
import MyPath from './pages/MyPath'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Debugger from './pages/Debugger'
import Tutor from './pages/Tutor'
import './App.css'

export default function App() {
  const location = useLocation()

  return (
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
  )
}
