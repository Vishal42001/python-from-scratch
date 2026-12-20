/* eslint-disable react-refresh/only-export-components -- the provider and its consumer hook intentionally share one module. */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type ReviewGrade = 'again' | 'hard' | 'good' | 'easy'
export type ReviewEntry = { due: number; interval: number }

export type ProgressState = {
  completedLessons: string[]
  completedExercises: string[]
  bestQuiz: number | null
  quizMistakes: number[]
  bookmarkedLessons: string[]
  lessonNotes: Record<string, string>
  projectSteps: Record<string, number[]>
  reviewSchedule: Record<string, ReviewEntry>
  placementRecommendations: string[]
}

type ProgressContextValue = ProgressState & {
  snapshot: ProgressState
  toggleLesson: (id: string) => void
  completeExercise: (id: string) => void
  recordQuiz: (score: number, mistakes: number[]) => void
  toggleBookmark: (id: string) => void
  setLessonNote: (id: string, note: string) => void
  toggleProjectStep: (projectId: string, stepIndex: number) => void
  gradeReview: (lessonId: string, grade: ReviewGrade) => void
  savePlacement: (lessonIds: string[]) => void
  replaceProgress: (next: ProgressState) => void
  resetProgress: () => void
}

const STORAGE_KEY = 'pycraft-learning-progress-v1'
const emptyState: ProgressState = {
  completedLessons: [], completedExercises: [], bestQuiz: null, quizMistakes: [],
  bookmarkedLessons: [], lessonNotes: {}, projectSteps: {}, reviewSchedule: {}, placementRecommendations: [],
}
const ProgressContext = createContext<ProgressContextValue | null>(null)

function strings(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
}

function numbers(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is number => typeof item === 'number' && Number.isFinite(item)) : []
}

function normalize(value: unknown): ProgressState {
  if (!value || typeof value !== 'object') return emptyState
  const saved = value as Partial<ProgressState>
  return {
    completedLessons: strings(saved.completedLessons),
    completedExercises: strings(saved.completedExercises),
    bestQuiz: typeof saved.bestQuiz === 'number' ? saved.bestQuiz : null,
    quizMistakes: numbers(saved.quizMistakes),
    bookmarkedLessons: strings(saved.bookmarkedLessons),
    lessonNotes: saved.lessonNotes && typeof saved.lessonNotes === 'object' ? saved.lessonNotes : {},
    projectSteps: saved.projectSteps && typeof saved.projectSteps === 'object' ? saved.projectSteps : {},
    reviewSchedule: saved.reviewSchedule && typeof saved.reviewSchedule === 'object' ? saved.reviewSchedule : {},
    placementRecommendations: strings(saved.placementRecommendations),
  }
}

function readProgress(): ProgressState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? normalize(JSON.parse(saved)) : emptyState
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
    snapshot: progress,
    toggleLesson: (id) => setProgress((current) => {
      const isComplete = current.completedLessons.includes(id)
      const reviewSchedule = { ...current.reviewSchedule }
      if (isComplete) delete reviewSchedule[id]
      else reviewSchedule[id] = { due: Date.now() + 86_400_000, interval: 1 }
      return {
        ...current,
        completedLessons: isComplete ? current.completedLessons.filter((item) => item !== id) : [...current.completedLessons, id],
        reviewSchedule,
      }
    }),
    completeExercise: (id) => setProgress((current) => ({
      ...current,
      completedExercises: current.completedExercises.includes(id) ? current.completedExercises : [...current.completedExercises, id],
    })),
    recordQuiz: (score, mistakes) => setProgress((current) => ({
      ...current,
      bestQuiz: current.bestQuiz === null ? score : Math.max(current.bestQuiz, score),
      quizMistakes: mistakes,
    })),
    toggleBookmark: (id) => setProgress((current) => ({
      ...current,
      bookmarkedLessons: current.bookmarkedLessons.includes(id)
        ? current.bookmarkedLessons.filter((item) => item !== id)
        : [...current.bookmarkedLessons, id],
    })),
    setLessonNote: (id, note) => setProgress((current) => ({
      ...current,
      lessonNotes: { ...current.lessonNotes, [id]: note },
    })),
    toggleProjectStep: (projectId, stepIndex) => setProgress((current) => {
      const existing = current.projectSteps[projectId] ?? []
      const next = existing.includes(stepIndex) ? existing.filter((item) => item !== stepIndex) : [...existing, stepIndex]
      return { ...current, projectSteps: { ...current.projectSteps, [projectId]: next } }
    }),
    gradeReview: (lessonId, grade) => setProgress((current) => {
      const previous = current.reviewSchedule[lessonId] ?? { due: Date.now(), interval: 0 }
      const intervals = { again: 0, hard: 1, good: Math.max(3, previous.interval * 2), easy: Math.max(7, previous.interval * 3) }
      const interval = intervals[grade]
      const delay = grade === 'again' ? 600_000 : interval * 86_400_000
      return { ...current, reviewSchedule: { ...current.reviewSchedule, [lessonId]: { due: Date.now() + delay, interval } } }
    }),
    savePlacement: (lessonIds) => setProgress((current) => ({ ...current, placementRecommendations: lessonIds })),
    replaceProgress: (next) => setProgress(normalize(next)),
    resetProgress: () => setProgress(emptyState),
  }), [progress])

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const context = useContext(ProgressContext)
  if (!context) throw new Error('useProgress must be used inside ProgressProvider')
  return context
}
