import { describe, expect, it } from 'vitest'
import {
  createPracticeState, loadPracticeState, persistPracticeState, recordPracticeRound,
  restorePracticeState, selectPracticeExercises, type PracticeExercise,
} from './smartPractice'
import { questionsPerRound } from './practiceRules'

const day = 24 * 60 * 60 * 1000
const exercises: PracticeExercise[] = Array.from({ length: 20 }, (_, index) => ({
  id: `question-${index}`, scopeId: 'fool-basic', scenarioId: `scenario-${index}`, spread: 'single',
}))
function answers(correct = 7) {
  return exercises.slice(0, questionsPerRound).map((item, index) => ({
    exerciseId: item.id, scenarioId: item.scenarioId, correct: index < correct,
  }))
}

describe('smart practice', () => {
  it('selects unique items and prioritizes due mistakes alongside fresh items', () => {
    const state = createPracticeState()
    state.items['question-3'] = { reviewIndex: 0, nextReviewAt: 5, missCount: 1 }
    state.items['question-4'] = { reviewIndex: 0, nextReviewAt: 5, missCount: 0 }
    const selected = selectPracticeExercises({ exercises, state, scopeId: 'fool-basic', roundType: 'practice', now: 10, random: () => 0 })
    expect(selected).toHaveLength(7)
    expect(new Set(selected.map((item) => item.scenarioId)).size).toBe(7)
    expect(selected.map((item) => item.id)).toContain('question-3')
    expect(selected.some((item) => !state.items[item.id])).toBe(true)
  })

  it('requires practice and a single passing evaluation, preserving earned stars on retry', () => {
    const initial = createPracticeState()
    const base = { scopeId: 'fool-basic', answers: answers(6), now: 1 }
    expect(selectPracticeExercises({ exercises, state: initial, scopeId: 'fool-basic', roundType: 'qualification', now: 1 })).toHaveLength(0)
    const premature = recordPracticeRound(initial, { ...base, roundId: 'early', roundType: 'qualification' })
    expect(premature.mastered).toBe(false)
    const practiced = recordPracticeRound(initial, { ...base, roundId: 'practice', roundType: 'practice' })
    expect(practiced.mastered).toBe(false)
    const failed = recordPracticeRound(practiced.state, { ...base, answers: answers(5), roundId: 'fail', roundType: 'qualification' })
    expect(failed.mastered).toBe(false)
    const passed = recordPracticeRound(failed.state, { ...base, roundId: 'pass', roundType: 'qualification' })
    expect(passed.qualifies).toBe(true)
    expect(passed.mastered).toBe(true)
    const retry = recordPracticeRound(passed.state, { ...base, answers: answers(0), roundId: 'retry', roundType: 'qualification', now: 2 })
    expect(retry.state.scopes['fool-basic']?.masteredAt).toBe(1)
    expect(recordPracticeRound(passed.state, { ...base, roundId: 'pass', roundType: 'qualification' }).duplicate).toBe(true)
  })

  it('rejects incomplete or duplicate rounds and never certifies mixed practice', () => {
    const state = createPracticeState()
    const base = { scopeId: 'fool-basic', now: 0 }
    expect(recordPracticeRound(state, { ...base, roundId: 'short', roundType: 'practice', answers: answers().slice(0, 5) }).state).toBe(state)
    expect(recordPracticeRound(state, { ...base, roundId: 'dupe', roundType: 'practice', answers: Array(7).fill(answers()[0]) }).state).toBe(state)
    const mixed = recordPracticeRound(state, { ...base, roundId: 'mixed', roundType: 'mixed', answers: answers() })
    expect(mixed.mastered).toBe(false)
    expect(mixed.state.scopes['fool-basic']?.practiceCompleted).toBe(false)
  })

  it('bounds submission history and schedules reviews', () => {
    let state = recordPracticeRound(createPracticeState(), { roundId: 'miss', scopeId: 'fool-basic', roundType: 'practice', answers: answers(0), now: 100 }).state
    expect(state.items['question-0']?.nextReviewAt).toBe(100 + day)
    const selected = selectPracticeExercises({ exercises, state, scopeId: 'fool-basic', roundType: 'review', now: day + 100, random: () => 0 })
    expect(selected.map((item) => item.id)).toContain('question-0')
    for (let i = 0; i < 600; i++) {
      state = recordPracticeRound(state, { roundId: `r-${i}`, scopeId: 'mixed-practice', roundType: 'mixed', answers: answers(), now: 100 }).state
      const days = [1, 3, 7, 14, 30][Math.min(i, 4)]!
      expect(state.items['question-0']?.nextReviewAt).toBe(100 + days * day)
    }
    expect(state.processedRoundIds.length).toBeLessThanOrEqual(500)
  })

  it('restores legacy progress and handles blocked storage', () => {
    expect(restorePracticeState('{invalid').version).toBe(1)
    const values = new Map<string, string>()
    const storage = { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value) } }
    const state = createPracticeState()
    state.scopes['fool-basic'] = { practiceCompleted: true, qualifyingRounds: [], masteredAt: 44 }
    expect(persistPracticeState(state, storage)).toBe(true)
    expect(loadPracticeState(storage)).toEqual(state)
    const blocked = { getItem: () => { throw new Error('blocked') }, setItem: () => { throw new Error('blocked') } }
    expect(loadPracticeState(blocked)).toEqual(createPracticeState())
    expect(persistPracticeState(state, blocked)).toBe(false)
  })
})
