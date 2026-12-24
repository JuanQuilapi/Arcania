import type { Card, CardExerciseLexicon, ReversedPracticeProfile } from '../types'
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

import { reversedPractice as foolReversedPractice } from './fool/reversedPractice'
import { reversedPractice as magicianReversedPractice } from './magician/reversedPractice'
import { reversedPractice as highPriestessReversedPractice } from './high-priestess/reversedPractice'
import { reversedPractice as empressReversedPractice } from './empress/reversedPractice'
import { reversedPractice as emperorReversedPractice } from './emperor/reversedPractice'
import { reversedPractice as hierophantReversedPractice } from './hierophant/reversedPractice'
import { reversedPractice as loversReversedPractice } from './lovers/reversedPractice'
import { reversedPractice as chariotReversedPractice } from './chariot/reversedPractice'
import { reversedPractice as strengthReversedPractice } from './strength/reversedPractice'
import { reversedPractice as hermitReversedPractice } from './hermit/reversedPractice'
import { reversedPractice as wheelOfFortuneReversedPractice } from './wheel-of-fortune/reversedPractice'
import { reversedPractice as justiceReversedPractice } from './justice/reversedPractice'
import { reversedPractice as hangedManReversedPractice } from './hanged-man/reversedPractice'
import { reversedPractice as deathReversedPractice } from './death/reversedPractice'
import { reversedPractice as temperanceReversedPractice } from './temperance/reversedPractice'
import { reversedPractice as devilReversedPractice } from './devil/reversedPractice'
import { reversedPractice as towerReversedPractice } from './tower/reversedPractice'
import { reversedPractice as starReversedPractice } from './star/reversedPractice'
import { reversedPractice as moonReversedPractice } from './moon/reversedPractice'
import { reversedPractice as sunReversedPractice } from './sun/reversedPractice'
import { reversedPractice as judgementReversedPractice } from './judgement/reversedPractice'
import { reversedPractice as worldReversedPractice } from './world/reversedPractice'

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


export const reversedPracticeById: Record<string, ReversedPracticeProfile> = {
  "fool": foolReversedPractice,
  "magician": magicianReversedPractice,
  "high-priestess": highPriestessReversedPractice,
  "empress": empressReversedPractice,
  "emperor": emperorReversedPractice,
  "hierophant": hierophantReversedPractice,
  "lovers": loversReversedPractice,
  "chariot": chariotReversedPractice,
  "strength": strengthReversedPractice,
  "hermit": hermitReversedPractice,
  "wheel-of-fortune": wheelOfFortuneReversedPractice,
  "justice": justiceReversedPractice,
  "hanged-man": hangedManReversedPractice,
  "death": deathReversedPractice,
  "temperance": temperanceReversedPractice,
  "devil": devilReversedPractice,
  "tower": towerReversedPractice,
  "star": starReversedPractice,
  "moon": moonReversedPractice,
  "sun": sunReversedPractice,
  "judgement": judgementReversedPractice,
  "world": worldReversedPractice,
}
