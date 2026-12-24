import type { Lesson } from '../../types'
import { emperorAdvancedLesson } from './advancedLesson'
import { emperorBasicLesson } from './basicLesson'
import { emperorIntermediateLesson } from './intermediateLesson'

export const emperorLessons: Lesson[] = [emperorBasicLesson, emperorIntermediateLesson, emperorAdvancedLesson]
