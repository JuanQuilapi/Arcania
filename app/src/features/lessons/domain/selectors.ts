import type { Lesson, LessonQuestion } from '../data/types'
import type { LessonState } from './lessonReducer'

export function getCurrentQuestion(lesson: Lesson, state: LessonState): LessonQuestion | null {
  if (state.status !== 'in-progress') return null
  return lesson.questions[state.questionIndex] ?? null
}

export function getProgressPercent(lesson: Lesson, state: LessonState): number {
  if (state.status === 'complete') return 100
  if (state.status !== 'in-progress' || lesson.questions.length === 0) return 0
  return Math.round(((state.questionIndex + 1) / lesson.questions.length) * 100)
}

export function isSelectedAnswerCorrect(question: LessonQuestion | null, selectedChoice: number | null): boolean {
  if (selectedChoice === null || question === null) return false
  return Boolean(question.choices[selectedChoice]?.correct)
}
