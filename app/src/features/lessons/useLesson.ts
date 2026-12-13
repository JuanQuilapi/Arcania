import { useMemo, useReducer } from 'react'
import type { Lesson, LessonQuestion } from './data/types'
import { createLessonReducer, initialLessonState, type LessonState } from './domain/lessonReducer'
import { getCurrentQuestion, getProgressPercent, isSelectedAnswerCorrect } from './domain/selectors'

export type LessonController = {
  state: LessonState
  question: LessonQuestion | null
  progress: number
  selectedAnswerIsCorrect: boolean
  begin: () => void
  answer: (choiceIndex: number) => void
  next: () => void
  home: () => void
}

export function useLesson(lesson: Lesson): LessonController {
  const reducer = useMemo(() => createLessonReducer(lesson.questions), [lesson.questions])
  const [state, dispatch] = useReducer(reducer, initialLessonState)
  const question = getCurrentQuestion(lesson, state)

  return {
    state,
    question,
    progress: getProgressPercent(lesson, state),
    selectedAnswerIsCorrect: isSelectedAnswerCorrect(question, state.selectedChoice),
    begin: () => dispatch({ type: 'begin' }),
    answer: (choiceIndex) => dispatch({ type: 'answer', choiceIndex }),
    next: () => dispatch({ type: 'next' }),
    home: () => dispatch({ type: 'home' }),
  }
}
