export const maxCardStars = 3

export type CardProgress = {
  completedLessons: number
  totalLessons: number
  stars: number
  percent: number
}

export function getCardProgress(
  cardId: string,
  lessons: Array<{ id: string; cardId: string }>,
  completedLessonIds: readonly string[],
): CardProgress {
  const cardLessons = lessons.filter((lesson) => lesson.cardId === cardId)
  const completedLessons = cardLessons.filter((lesson) =>
    completedLessonIds.includes(lesson.id),
  ).length
  const totalLessons = cardLessons.length

  if (totalLessons === 0) {
    return { completedLessons: 0, totalLessons: 0, stars: 0, percent: 0 }
  }

  const percent = Math.round((completedLessons / totalLessons) * 100)
  const stars = Math.round((completedLessons / totalLessons) * maxCardStars)

  return { completedLessons, totalLessons, stars, percent }
}
