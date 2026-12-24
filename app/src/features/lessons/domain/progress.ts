import type { Lesson } from '../data/types'

export type LessonUnlockStatus = 'locked' | 'available' | 'completed'

export function getLessonStatus(
  lessons: Lesson[],
  lessonId: string,
  completedLessonIds: readonly string[],
): LessonUnlockStatus {
  if (!lessons.some((lesson) => lesson.id === lessonId)) return 'locked'
  return completedLessonIds.includes(lessonId) ? 'completed' : 'available'
}

export function getCardLessonStatus(
  lessons: Lesson[],
  lessonId: string,
  completedLessonIds: readonly string[],
): LessonUnlockStatus {
  return getLessonStatus(lessons, lessonId, completedLessonIds)
}

export function getNextLesson(lessons: Lesson[], lessonId: string): Lesson | null {
  const index = lessons.findIndex((lesson) => lesson.id === lessonId)
  if (index === -1) return null
  return lessons[index + 1] ?? null
}
