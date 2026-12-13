import type { Lesson } from '../data/types'

export type LessonUnlockStatus = 'locked' | 'available' | 'completed'

export function getLessonStatus(
  lessons: Lesson[],
  lessonId: string,
  completedLessonIds: readonly string[],
): LessonUnlockStatus {
  const index = lessons.findIndex((lesson) => lesson.id === lessonId)
  if (index === -1) return 'locked'
  if (completedLessonIds.includes(lessonId)) return 'completed'
  if (index === 0) return 'available'

  const previousLesson = lessons[index - 1]
  return previousLesson && completedLessonIds.includes(previousLesson.id) ? 'available' : 'locked'
}

export function getCardLessonStatus(
  lessons: Lesson[],
  lessonId: string,
  completedLessonIds: readonly string[],
): LessonUnlockStatus {
  const lesson = lessons.find((item) => item.id === lessonId)
  if (!lesson) return 'locked'
  if (completedLessonIds.includes(lessonId)) return 'completed'

  const cardLessons = lessons.filter((item) => item.cardId === lesson.cardId)
  const index = cardLessons.findIndex((item) => item.id === lessonId)
  if (index <= 0) return 'available'

  const previousLesson = cardLessons[index - 1]
  return previousLesson && completedLessonIds.includes(previousLesson.id) ? 'available' : 'locked'
}

export function getNextLesson(lessons: Lesson[], lessonId: string): Lesson | null {
  const index = lessons.findIndex((lesson) => lesson.id === lessonId)
  if (index === -1) return null
  return lessons[index + 1] ?? null
}
