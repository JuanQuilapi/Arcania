import type { Lesson } from '../../types'
import { loversAdvancedLesson } from './advancedLesson'
import { loversBasicLesson } from './basicLesson'
import { loversIntermediateLesson } from './intermediateLesson'

export const loversLessons: Lesson[] = [loversBasicLesson, loversIntermediateLesson, loversAdvancedLesson]
