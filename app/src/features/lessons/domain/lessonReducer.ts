import type { LessonQuestion } from '../data/types'

export type LessonStatus = 'welcome' | 'in-progress' | 'complete'

export type LessonState = {
  status: LessonStatus
  questionIndex: number
  selectedChoice: number | null
  score: number
}

export type LessonAction =
  | { type: 'begin' }
  | { type: 'answer'; choiceIndex: number }
  | { type: 'next' }
  | { type: 'home' }

export const initialLessonState: LessonState = {
  status: 'welcome',
  questionIndex: 0,
  selectedChoice: null,
  score: 0,
}

export function createLessonReducer(questions: LessonQuestion[]) {
  return function lessonReducer(state: LessonState, action: LessonAction): LessonState {
    switch (action.type) {
      case 'begin':
        return { status: 'in-progress', questionIndex: 0, selectedChoice: null, score: 0 }
      case 'home':
        return initialLessonState
      case 'answer': {
        if (state.status !== 'in-progress' || state.selectedChoice !== null) return state
        const question = questions[state.questionIndex]
        const choice = question?.choices[action.choiceIndex]
        if (!choice) return state
        return {
          ...state,
          selectedChoice: action.choiceIndex,
          score: state.score + (choice.correct ? 1 : 0),
        }
      }
      case 'next': {
        if (state.status !== 'in-progress' || state.selectedChoice === null) return state
        const nextIndex = state.questionIndex + 1
        if (nextIndex >= questions.length) {
          return { ...state, status: 'complete', selectedChoice: null }
        }
        return { ...state, questionIndex: nextIndex, selectedChoice: null }
      }
      default:
        return state
    }
  }
}
