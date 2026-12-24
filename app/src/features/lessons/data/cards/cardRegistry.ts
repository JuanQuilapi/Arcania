import type { Card } from '../types'
import { chariotCard } from './chariot/card'
import { empressCard } from './empress/card'
import { emperorCard } from './emperor/card'
import { foolCard } from './fool/card'
import { hierophantCard } from './hierophant/card'
import { highPriestessCard } from './high-priestess/card'
import { loversCard } from './lovers/card'
import { magicianCard } from './magician/card'
import { majorArcanaCards } from './majorArcanaCards'

export const cards: Card[] = [
  foolCard,
  magicianCard,
  highPriestessCard,
  empressCard,
  emperorCard,
  hierophantCard,
  loversCard,
  chariotCard,
  ...majorArcanaCards,
]

export const cardsById = Object.fromEntries(cards.map((card) => [card.id, card])) as Record<string, Card>
