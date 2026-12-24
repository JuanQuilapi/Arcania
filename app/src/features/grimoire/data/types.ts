export type GrimoireCardStatus = 'available' | 'completed' | 'locked' | 'upcoming'

export type GrimoireCard = {
  id: string
  name: string
  number: string
  imageSrc: string
  imageAlt: string
  status: GrimoireCardStatus
  levelLabel?: string
  lessonId?: string
  stars: number
  maxStars: number
  completedLessons: number
  totalLessons: number
  levels?: Array<{ id: string; level: number; earned: boolean }>
  reviewDue?: boolean
}
