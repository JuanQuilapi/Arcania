export type LessonChoice = {
  label: string
  correct: boolean
}

export type LessonSource = {
  title: string
  url: string
}

export type LessonDifficulty = 'basic' | 'intermediate' | 'advanced'

export type LessonQuestion = {
  id: string
  prompt: string
  choices: LessonChoice[]
  explanation: string
  source: LessonSource
}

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
  additionalInfo?: string
  position?: {
    x: number
    y: number
  }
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
  completionTitle: string
  completionCopy: string
  questions: LessonQuestion[]
}
