import type { Lesson, LessonQuestion } from '../types'

export function createBasicLesson(
  cardId: string,
  cardName: string,
  questions: LessonQuestion[],
): Lesson {
  return {
    id: `${cardId}-basic`,
    cardId,
    level: 1,
    difficulty: 'basic',
    eyebrow: 'Nivel 1 · Básico',
    title: `${cardName}: primeros símbolos.`,
    intro: `Cinco preguntas sobre la imagen y los significados de ${cardName} en la clave pictórica de A. E. Waite.`,
    estimatedMinutes: 2,
    completionTitle: `Nivel básico de ${cardName} completado.`,
    completionCopy: `Vuelve a esta lección cuando quieras repasar los símbolos y significados de ${cardName}.`,
    questions,
  }
}
