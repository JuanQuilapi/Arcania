import { createCardLesson } from '../exerciseBank'
import type { Lesson } from '../types'
import { cards } from './cardRegistry'

export { cards, cardsById } from './cardRegistry'

export const lessons: Lesson[] = cards.flatMap((card) => [
  createCardLesson(card.id, 'basic'),
  createCardLesson(card.id, 'intermediate'),
  createCardLesson(card.id, 'advanced'),
])
