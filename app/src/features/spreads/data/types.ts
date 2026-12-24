import type { CardOrientation } from '../../lessons'

export type SpreadKind = 'single' | 'temporal' | 'celtic'

export type SpreadSource = {
  title: string
  url: string
}

export type SpreadPosition = {
  number: number
  label: string
  meaning: string
}

export type SpreadStep = {
  title: string
  detail: string
}

export type SpreadExampleCard = {
  position: number
  cardId: string
  orientation?: CardOrientation
  reading: string
}

export type SpreadExample = {
  id: string
  question: string
  context: string
  cards: readonly SpreadExampleCard[]
  synthesis: string
}

export type SpreadTutorial = {
  id: SpreadKind
  tabLabel: string
  icon: string
  level: number
  eyebrow: string
  title: string
  summary: string
  steps: readonly SpreadStep[]
  positions: readonly SpreadPosition[]
  examples: readonly SpreadExample[]
  sources: readonly SpreadSource[]
}

export type SpreadCardSelection = {
  position: SpreadPosition
  cardId: string
  orientation: CardOrientation
  reading?: string
}
