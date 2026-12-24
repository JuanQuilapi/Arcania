import type { Card, CardExerciseLexicon } from '../types'
import * as fool from './fool'
import * as magician from './magician'
import * as highPriestess from './high-priestess'
import * as empress from './empress'
import * as emperor from './emperor'
import * as hierophant from './hierophant'
import * as lovers from './lovers'
import * as chariot from './chariot'
import * as strength from './strength'
import * as hermit from './hermit'
import * as wheelOfFortune from './wheel-of-fortune'
import * as justice from './justice'
import * as hangedMan from './hanged-man'
import * as death from './death'
import * as temperance from './temperance'
import * as devil from './devil'
import * as tower from './tower'
import * as star from './star'
import * as moon from './moon'
import * as sun from './sun'
import * as judgement from './judgement'
import * as world from './world'

const entries = [
  fool,
  magician,
  highPriestess,
  empress,
  emperor,
  hierophant,
  lovers,
  chariot,
  strength,
  hermit,
  wheelOfFortune,
  justice,
  hangedMan,
  death,
  temperance,
  devil,
  tower,
  star,
  moon,
  sun,
  judgement,
  world,
]

export const cards: Card[] = entries.map((entry) => entry.card)
export const cardsById = Object.fromEntries(cards.map((card) => [card.id, card])) as Record<string, Card>
export const lexiconsById = Object.fromEntries(
  entries.map((entry) => [entry.card.id, entry.lexicon]),
) as Record<string, CardExerciseLexicon>
