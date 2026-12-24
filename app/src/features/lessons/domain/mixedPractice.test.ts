import { describe, expect, it } from 'vitest'
import { lessons } from '../data'
import { getLessonExerciseBank } from '../data/exerciseBank'
import { getDueLessonIds, getStudiedLessons, planMixedLessons, selectMixedExercises } from './mixedPractice'
import { createPracticeState } from './smartPractice'

describe('mixed orientation sampling', () => {
  it('includes both lenses without repeating a scenario across cards', () => {
    const banks = ['fool', 'chariot'].map((id) => getLessonExerciseBank(id, 'basic'))
    const selected = selectMixedExercises(banks, createPracticeState(), 0, () => 0.5)
    expect(selected).toHaveLength(5)
    expect(new Set(selected.map((item) => item.orientation ?? 'upright'))).toEqual(new Set(['upright', 'reversed']))
    expect(new Set(selected.map((item) => item.scenarioId)).size).toBe(5)
  })
})

describe('mixed practice', () => {
  it('includes legacy mastery and completed practice but excludes locked or unstudied levels', () => {
    const state = createPracticeState()
    state.scopes['magician-basic'] = { practiceCompleted: true, qualifyingRounds: [], masteredAt: null }
    state.scopes['fool-advanced'] = { practiceCompleted: true, qualifyingRounds: [], masteredAt: null }
    const studied = getStudiedLessons(lessons, ['fool-basic'], state)
    expect(studied.map((lesson) => lesson.id)).toEqual(['fool-basic', 'magician-basic'])
  })

  it('plans at most one level per card and prioritizes due mistakes', () => {
    const state = createPracticeState()
    const bank = getLessonExerciseBank('magician', 'basic')
    state.items[bank[0]!.id] = { nextReviewAt: 1, reviewIndex: 0, missCount: 2 }
    const studied = getStudiedLessons(lessons, ['fool-basic', 'fool-intermediate', 'magician-basic'], state)
    expect([...getDueLessonIds(state, studied, 2)]).toEqual(['magician-basic'])
    const plan = planMixedLessons(studied, state, 2, () => 0)
    expect(plan.map((lesson) => lesson.cardId)).toEqual(['magician', 'fool'])
  })

  it('selects five distinct scenarios across cards, prioritizing due mistakes', () => {
    const state = createPracticeState()
    const fool = getLessonExerciseBank('fool', 'basic')
    const magician = getLessonExerciseBank('magician', 'basic')
    state.items[magician[8]!.id] = { nextReviewAt: 1, reviewIndex: 0, missCount: 1 }
    const selected = selectMixedExercises([fool, magician], state, 2, () => 0)
    expect(selected).toHaveLength(5)
    expect(new Set(selected.map((item) => item.targetCardId)).size).toBe(2)
    expect(new Set(selected.map((item) => item.id)).size).toBe(5)
    expect(new Set(selected.map((item) => item.scenarioId)).size).toBe(5)
    expect(selected.map((item) => item.id)).toContain(magician[8]!.id)
  })
})
