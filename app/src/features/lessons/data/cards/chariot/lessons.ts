import type { Lesson } from '../../types'
import { chariotAdvancedLesson } from './advancedLesson'
import { chariotBasicLesson } from './basicLesson'
import { chariotIntermediateLesson } from './intermediateLesson'

export const chariotLessons: Lesson[] = [chariotBasicLesson, chariotIntermediateLesson, chariotAdvancedLesson]
