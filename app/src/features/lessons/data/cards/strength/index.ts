import { withReversedContent } from '../createMajorArcanaCard'
import { card as uprightCard } from './card'
import { reversal } from './reversal'

export const card = withReversedContent(uprightCard, reversal)
export { lexicon } from './lexicon'
