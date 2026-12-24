export type LessonChoice = {
  label: string
  correct: boolean
  rationale: string
}

export type LessonSource = {
  title: string
  url: string
}

export type LessonDifficulty = 'basic' | 'intermediate' | 'advanced'

export type ImageAttribution = {
  alt: string
  localPath: string
  creator: string
  sourceUrl: string
  licenseName: string
  licenseUrl: string
}

export type CardSymbol = {
  id?: string
  symbol: string
  meaning: string
  reversedMeaning?: string
  additionalInfo?: string
  position?: {
    x: number
    y: number
  }
}

export type CardOrientation = 'upright' | 'reversed'

export type ReversedCardContent = {
  summary: string
  keywords: string[]
  symbols: Record<string, string>
}

export type Card = {
  id: string
  name: string
  number: string
  numberLabel: string
  tomeId?: string
  tomeTitle?: string
  edition: string
  image: ImageAttribution
  discover?: {
    summary: string
    keywords: string[]
  }
  reversed?: { summary: string; keywords: string[] }
  observe?: CardSymbol[]
}

export type Lesson = {
  id: string
  cardId: string
  level: number
  difficulty: LessonDifficulty
  eyebrow: string
  title: string
  intro: string
  estimatedMinutes: number
}

export type ExerciseSpread = 'single' | 'temporal' | 'celtic'
export type TemporalPosition = 'past' | 'present' | 'possible-future'

export type ExerciseCard = {
  position: TemporalPosition | number
  cardId: string
  orientation?: CardOrientation
}

export type ExerciseFormat = 'direct' | 'consultation' | 'decision' | 'reader'

export type SingleAnswer = { label: string; rationale: string }

export type CardExercise = {
  id: string
  scenarioId: string
  scopeId: string
  spread: ExerciseSpread
  targetCardId: string
  orientation?: CardOrientation
  targetPosition: TemporalPosition | number
  cards: ExerciseCard[]
  linkedPositions: number[]
  context: string
  format?: ExerciseFormat
  question: string
  choices: LessonChoice[]
  sources: LessonSource[]
}

export type CardReading = {
  challenge: string
  theme: string
  resource: string
  risk: string
  past: string
  present: string
  future: string
}

export type CardExerciseLexicon = {
  reading: CardReading
  contrasts: readonly [string, string]
  companions: readonly string[]
  facets: readonly [string, string, string, string, string, string]
  symbol: string
  action: string
  tension: string
  reflection: string
  cautions: readonly [string, string]
  singleAnswers: readonly SingleAnswer[]
}

export type ReversedPracticeProfile = {
  past: string
  present: string
  future: string
  answers: readonly [SingleAnswer, SingleAnswer, SingleAnswer, SingleAnswer, SingleAnswer]
}
