import { describe, expect, it } from 'vitest'
import { createCardLesson } from '../data/exerciseBank'
import { createLessonReducer, initialLessonState } from './lessonReducer'
import { getCurrentQuestion, getProgressPercent, isSelectedAnswerCorrect } from './selectors'

const foolBasicLesson = { ...createCardLesson('fool', 'basic') }
const reducer = createLessonReducer(foolBasicLesson.questions)
const firstCorrectIndex = foolBasicLesson.questions[0].choices.findIndex((choice) => choice.correct)

describe('lessonReducer', () => {
  it('starts at the welcome state and begins at the first question', () => {
    expect(initialLessonState.status).toBe('welcome')

    const state = reducer(initialLessonState, { type: 'begin' })

    expect(state).toEqual({ status: 'in-progress', questionIndex: 0, selectedChoice: null, score: 0 })
    expect(getCurrentQuestion(foolBasicLesson, state)).toBe(foolBasicLesson.questions[0])
  })

  it('records only the first answer and scores correct choices', () => {
    const started = reducer(initialLessonState, { type: 'begin' })
    const answered = reducer(started, { type: 'answer', choiceIndex: firstCorrectIndex })

    expect(answered.selectedChoice).toBe(firstCorrectIndex)
    expect(answered.score).toBe(1)
    expect(reducer(answered, { type: 'answer', choiceIndex: 0 })).toBe(answered)
  })

  it('does not advance before answering', () => {
    const started = reducer(initialLessonState, { type: 'begin' })

    expect(reducer(started, { type: 'next' })).toBe(started)
  })

  it('completes after the last question and returns home', () => {
    let state = reducer(initialLessonState, { type: 'begin' })

    for (let index = 0; index < foolBasicLesson.questions.length; index += 1) {
      state = reducer(state, { type: 'answer', choiceIndex: 0 })
      state = reducer(state, { type: 'next' })
    }

    expect(state.status).toBe('complete')
    expect(getProgressPercent(foolBasicLesson, state)).toBe(100)
    expect(reducer(state, { type: 'home' })).toEqual(initialLessonState)
  })

  it('derives progress and answer correctness', () => {
    const state = reducer(initialLessonState, { type: 'begin' })
    const question = getCurrentQuestion(foolBasicLesson, state)

    expect(getProgressPercent(foolBasicLesson, state)).toBe(20)
    expect(isSelectedAnswerCorrect(question, firstCorrectIndex)).toBe(true)
    expect(
      isSelectedAnswerCorrect(
        question,
        foolBasicLesson.questions[0].choices.findIndex((choice) => !choice.correct),
      ),
    ).toBe(false)
    expect(isSelectedAnswerCorrect(question, null)).toBe(false)
  })
})
