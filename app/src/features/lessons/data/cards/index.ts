import type { Card, Lesson } from '../types'
import { chariotCard, chariotLessons } from './chariot'
import { deathLesson } from './death'
import { devilLesson } from './devil'
import { empressCard, empressLessons } from './empress'
import { emperorCard, emperorLessons } from './emperor'
import { foolCard, foolLessons } from './fool'
import { hangedManLesson } from './hanged-man'
import { hermitLesson } from './hermit'
import { hierophantCard, hierophantLessons } from './hierophant'
import { highPriestessCard, highPriestessLessons } from './high-priestess'
import { judgementLesson } from './judgement'
import { justiceLesson } from './justice'
import { loversCard, loversLessons } from './lovers'
import { magicianCard, magicianLessons } from './magician'
import { majorArcanaCards } from './majorArcanaCards'
import { moonLesson } from './moon'
import { starLesson } from './star'
import { strengthLesson } from './strength'
import { sunLesson } from './sun'
import { temperanceLesson } from './temperance'
import { towerLesson } from './tower'
import { wheelOfFortuneLesson } from './wheel-of-fortune'
import { worldLesson } from './world'

export const cards: Card[] = [foolCard, magicianCard, highPriestessCard, empressCard, emperorCard, hierophantCard, loversCard, chariotCard, ...majorArcanaCards]

export const lessons: Lesson[] = [
  ...foolLessons,
  ...magicianLessons,
  ...highPriestessLessons,
  ...empressLessons,
  ...emperorLessons,
  ...hierophantLessons,
  ...loversLessons,
  ...chariotLessons,
  strengthLesson,
  hermitLesson,
  wheelOfFortuneLesson,
  justiceLesson,
  hangedManLesson,
  deathLesson,
  temperanceLesson,
  devilLesson,
  towerLesson,
  starLesson,
  moonLesson,
  sunLesson,
  judgementLesson,
  worldLesson,
]

export const cardsById = Object.fromEntries(cards.map((card) => [card.id, card])) as Record<string, Card>
