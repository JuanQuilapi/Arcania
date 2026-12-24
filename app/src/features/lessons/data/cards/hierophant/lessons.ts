import type { Lesson } from '../../types'
import { hierophantAdvancedLesson } from './advancedLesson'
import { hierophantBasicLesson } from './basicLesson'
import { hierophantIntermediateLesson } from './intermediateLesson'

export const hierophantLessons: Lesson[] = [hierophantBasicLesson, hierophantIntermediateLesson, hierophantAdvancedLesson]
