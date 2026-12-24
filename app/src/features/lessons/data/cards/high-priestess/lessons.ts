import type { Lesson } from '../../types'
import { highPriestessAdvancedLesson } from './advancedLesson'
import { highPriestessBasicLesson } from './basicLesson'
import { highPriestessIntermediateLesson } from './intermediateLesson'

export const highPriestessLessons: Lesson[] = [
  highPriestessBasicLesson,
  highPriestessIntermediateLesson,
  highPriestessAdvancedLesson,
]
