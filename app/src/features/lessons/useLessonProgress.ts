import { useCallback, useState } from 'react'

const storageKey = 'arcania.lesson-progress.v1'

function readCompletedLessonIds(): string[] {
  if (typeof window === 'undefined') return []

  try {
    const stored = window.localStorage.getItem(storageKey)
    if (!stored) return []
    const parsed: unknown = JSON.parse(stored)
    return Array.isArray(parsed)
      ? parsed.filter((value): value is string => typeof value === 'string')
      : []
  } catch {
    return []
  }
}

function persistCompletedLessonIds(lessonIds: string[]) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(lessonIds))
  } catch {
    // El progreso sigue disponible durante la sesión aunque el almacenamiento falle.
  }
}

export function useLessonProgress() {
  const [completedLessonIds, setCompletedLessonIds] = useState(readCompletedLessonIds)

  const completeLesson = useCallback((lessonId: string) => {
    setCompletedLessonIds((current) => {
      if (current.includes(lessonId)) return current
      const next = [...current, lessonId]
      persistCompletedLessonIds(next)
      return next
    })
  }, [])

  return { completedLessonIds, completeLesson }
}
