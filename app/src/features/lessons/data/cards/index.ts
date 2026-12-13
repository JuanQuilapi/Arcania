import type { Card, Lesson } from '../types'
import { foolCard, foolLessons } from './fool'
import { majorArcanaCards } from './majorArcanaCards'

export const cards: Card[] = [foolCard, ...majorArcanaCards]
export const lessons: Lesson[] = [...foolLessons]

export const cardsById = Object.fromEntries(cards.map((card) => [card.id, card])) as Record<string, Card>
