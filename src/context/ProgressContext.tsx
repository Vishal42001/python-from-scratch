/* eslint-disable react-refresh/only-export-components -- context providers and their hook are intentionally colocated. */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

type ProgressState = {
  completedLessons: string[]
  completedExercises: string[]
  bestQuiz: number | null
}

type ProgressContextValue = ProgressState & {
  toggleLesson: (id: string) => void
  completeExercise: (id: string) => void
  recordQuiz: (score: number) => void
  resetProgress: () => void
}

const STORAGE_KEY = 'pycraft-learning-progress-v1'
const emptyState: ProgressState = { completedLessons: [], completedExercises: [], bestQuiz: null }
const ProgressContext = createContext<ProgressContextValue | null>(null)

function readProgress(): ProgressState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return emptyState
    const parsed = JSON.parse(saved) as Partial<ProgressState>
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      completedExercises: Array.isArray(parsed.completedExercises) ? parsed.completedExercises : [],
      bestQuiz: typeof parsed.bestQuiz === 'number' ? parsed.bestQuiz : null,
    }
  } catch {
    return emptyState
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(readProgress)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }, [progress])

  const value = useMemo<ProgressContextValue>(() => ({
    ...progress,
    toggleLesson: (id) => setProgress((current) => ({
      ...current,
      completedLessons: current.completedLessons.includes(id)
        ? current.completedLessons.filter((lessonId) => lessonId !== id)
        : [...current.completedLessons, id],
    })),
    completeExercise: (id) => setProgress((current) => ({
      ...current,
      completedExercises: current.completedExercises.includes(id)
        ? current.completedExercises
        : [...current.completedExercises, id],
    })),
    recordQuiz: (score) => setProgress((current) => ({
      ...current,
      bestQuiz: current.bestQuiz === null ? score : Math.max(current.bestQuiz, score),
    })),
    resetProgress: () => setProgress(emptyState),
  }), [progress])

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const context = useContext(ProgressContext)
  if (!context) throw new Error('useProgress must be used inside ProgressProvider')
  return context
}
