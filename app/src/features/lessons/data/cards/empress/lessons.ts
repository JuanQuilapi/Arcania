import type { Lesson } from '../../types'
import { empressAdvancedLesson } from './advancedLesson'
import { empressBasicLesson } from './basicLesson'
import { empressIntermediateLesson } from './intermediateLesson'

export const empressLessons: Lesson[] = [empressBasicLesson, empressIntermediateLesson, empressAdvancedLesson]
