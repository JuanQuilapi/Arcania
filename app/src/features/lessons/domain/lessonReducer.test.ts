import { describe, expect, it } from 'vitest'
import { foolLesson } from '../data/cards/fool'
import { createLessonReducer, initialLessonState } from './lessonReducer'
import { getCurrentQuestion, getProgressPercent, isSelectedAnswerCorrect } from './selectors'

const reducer = createLessonReducer(foolLesson.questions)

describe('lessonReducer', () => {
  it('starts at the welcome state and begins at the first question', () => {
    expect(initialLessonState.status).toBe('welcome')

    const state = reducer(initialLessonState, { type: 'begin' })

    expect(state).toEqual({ status: 'in-progress', questionIndex: 0, selectedChoice: null, score: 0 })
    expect(getCurrentQuestion(foolLesson, state)).toBe(foolLesson.questions[0])
  })

  it('records only the first answer and scores correct choices', () => {
    const started = reducer(initialLessonState, { type: 'begin' })
    const answered = reducer(started, { type: 'answer', choiceIndex: 0 })

    expect(answered.selectedChoice).toBe(0)
    expect(answered.score).toBe(1)
    expect(reducer(answered, { type: 'answer', choiceIndex: 1 })).toBe(answered)
  })

  it('does not advance before answering', () => {
    const started = reducer(initialLessonState, { type: 'begin' })

    expect(reducer(started, { type: 'next' })).toBe(started)
  })

  it('completes after the last question and returns home', () => {
    let state = reducer(initialLessonState, { type: 'begin' })

    for (let index = 0; index < foolLesson.questions.length; index += 1) {
      state = reducer(state, { type: 'answer', choiceIndex: 0 })
      state = reducer(state, { type: 'next' })
    }

    expect(state.status).toBe('complete')
    expect(getProgressPercent(foolLesson, state)).toBe(100)
    expect(reducer(state, { type: 'home' })).toEqual(initialLessonState)
  })

  it('derives progress and answer correctness', () => {
    const state = reducer(initialLessonState, { type: 'begin' })
    const question = getCurrentQuestion(foolLesson, state)

    expect(getProgressPercent(foolLesson, state)).toBe(20)
    expect(isSelectedAnswerCorrect(question, 0)).toBe(true)
    expect(isSelectedAnswerCorrect(question, 1)).toBe(false)
    expect(isSelectedAnswerCorrect(question, null)).toBe(false)
  })
})
