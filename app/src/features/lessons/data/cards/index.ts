import type { Card, Lesson } from '../types'
import { foolCard, foolLesson } from './fool'

export const cards: Card[] = [foolCard]
export const lessons: Lesson[] = [foolLesson]

export const cardsById = Object.fromEntries(cards.map((card) => [card.id, card])) as Record<string, Card>
