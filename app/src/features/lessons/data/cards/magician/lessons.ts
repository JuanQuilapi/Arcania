import type { Lesson } from '../../types'
import { magicianAdvancedLesson } from './advancedLesson'
import { magicianBasicLesson } from './basicLesson'
import { magicianIntermediateLesson } from './intermediateLesson'

export const magicianLessons: Lesson[] = [
  magicianBasicLesson,
  magicianIntermediateLesson,
  magicianAdvancedLesson,
]
