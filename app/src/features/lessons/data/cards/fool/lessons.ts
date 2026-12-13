import type { Lesson } from '../../types'
import { foolAdvancedLesson } from './advancedLesson'
import { foolBasicLesson } from './basicLesson'
import { foolIntermediateLesson } from './intermediateLesson'

export const foolLessons: Lesson[] = [
  foolBasicLesson,
  foolIntermediateLesson,
  foolAdvancedLesson,
]
