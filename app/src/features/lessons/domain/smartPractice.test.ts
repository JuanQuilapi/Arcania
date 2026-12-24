import { describe, expect, it } from 'vitest'
import {
  createPracticeState,
  loadPracticeState,
  persistPracticeState,
  recordPracticeRound,
  restorePracticeState,
  selectPracticeExercises,
  type PracticeExercise,
} from './smartPractice'

const day = 24 * 60 * 60 * 1000
const exercises: PracticeExercise[] = Array.from({ length: 15 }, (_, index) => ({
  id: `question-${index}`,
  scopeId: 'fool-single',
  scenarioId: `scenario-${index}`,
  spread: 'single',
}))

function answer(ids: string[], correct = 4) {
  return ids.map((exerciseId, index) => ({
    exerciseId,
    scenarioId: exercises.find((item) => item.id === exerciseId)?.scenarioId ?? `scenario-${exerciseId}`,
    correct: index < correct,
  }))
}

describe('smart practice sampling', () => {
  it('selects five unique exercises, preferring a mix of unseen and due items', () => {
    const state = createPracticeState()
    state.items['question-3'] = { reviewIndex: 0, nextReviewAt: 5, missCount: 1 }
    state.items['question-4'] = { reviewIndex: 0, nextReviewAt: 5, missCount: 0 }
    const selected = selectPracticeExercises({
      exercises,
      state,
      scopeId: 'fool-single',
      roundType: 'practice',
      now: 10,
      random: () => 0,
    })

    expect(selected).toHaveLength(5)
    expect(new Set(selected.map((item) => item.id)).size).toBe(5)
    expect(new Set(selected.map((item) => item.scenarioId)).size).toBe(5)
    expect(selected.map((item) => item.id)).toContain('question-3')
    expect(selected.filter((item) => !state.items[item.id]).length).toBeGreaterThan(0)
  })

  it('uses all unseen basic items across practice and two successful evaluations when nothing is due', () => {
    const bank = Array.from({ length: 15 }, (_, index) => ({
      id: `fool-single-${index + 1}`, scopeId: 'fool-basic',
      scenarioId: `single-${index + 1}`, spread: 'single' as const,
    }))
    let state = createPracticeState()
    const seen = new Set<string>()
    for (const [index, roundType] of (['practice', 'qualification', 'qualification'] as const).entries()) {
      const selected = selectPracticeExercises({
        exercises: bank, state, scopeId: 'fool-basic', roundType, now: index, random: () => 0.5,
      })
      expect(selected).toHaveLength(5)
      selected.forEach((item) => seen.add(item.id))
      state = recordPracticeRound(state, {
        roundId: `round-${index}`, scopeId: 'fool-basic', roundType, now: index,
        answers: selected.map((item) => ({ exerciseId: item.id, scenarioId: item.scenarioId, correct: true })),
      }).state
    }
    expect(seen.size).toBe(15)
    expect(state.scopes['fool-basic']?.masteredAt).toBe(2)
  })

  it('bounds the duplicate-submission history while retaining recent rounds', () => {
    let state = createPracticeState()
    const answers = Array.from({ length: 5 }, (_, index) => ({
      exerciseId: `item-${index}`, scenarioId: `scene-${index}`, correct: true,
    }))
    for (let index = 0; index < 600; index += 1) {
      state = recordPracticeRound(state, {
        roundId: `round-${index}`, scopeId: 'mixed-practice', roundType: 'mixed', answers, now: index,
      }).state
    }
    expect(state.processedRoundIds.length).toBeLessThanOrEqual(500)
    expect(state.processedRoundIds).toContain('round-599')
    expect(recordPracticeRound(state, {
      roundId: 'round-599', scopeId: 'mixed-practice', roundType: 'mixed', answers, now: 600,
    }).duplicate).toBe(true)
  })

  it('requires a first practice, then two passing disjoint rounds to master a scope', () => {
    const initial = createPracticeState()
    const premature = recordPracticeRound(initial, {
      roundId: 'q0', scopeId: 'fool-single', roundType: 'qualification', answers: answer(exercises.slice(0, 5).map((item) => item.id)), now: 1,
    })
    expect(premature.mastered).toBe(false)
    expect(premature.qualifies).toBe(false)

    const practiced = recordPracticeRound(initial, {
      roundId: 'practice', scopeId: 'fool-single', roundType: 'practice', answers: answer(exercises.slice(0, 5).map((item) => item.id), 2), now: 2,
    })
    const first = recordPracticeRound(practiced.state, {
      roundId: 'q1', scopeId: 'fool-single', roundType: 'qualification', answers: answer(exercises.slice(0, 5).map((item) => item.id)), now: 3,
    })
    const nextSet = selectPracticeExercises({
      exercises,
      state: first.state,
      scopeId: 'fool-single',
      roundType: 'qualification',
      now: 4,
      random: () => 0,
    })
    const replay = recordPracticeRound(first.state, {
      roundId: 'q2-replay', scopeId: 'fool-single', roundType: 'qualification', answers: answer(exercises.slice(0, 5).map((item) => item.id)), now: 4,
    })
    const second = recordPracticeRound(first.state, {
      roundId: 'q2', scopeId: 'fool-single', roundType: 'qualification', answers: answer(exercises.slice(5, 10).map((item) => item.id), 4), now: 5,
    })

    expect(first.qualifies).toBe(true)
    expect(nextSet).toHaveLength(5)
    expect(nextSet.every((item) => !exercises.slice(0, 5).some((used) => used.id === item.id))).toBe(true)
    expect(replay.qualifies).toBe(false)
    expect(second.mastered).toBe(true)
    expect(second.state.scopes['fool-single'].qualifyingRounds).toHaveLength(2)
    const laterMistake = recordPracticeRound(second.state, {
      roundId: 'later-mixed', scopeId: 'fool-single', roundType: 'mixed',
      answers: answer(exercises.slice(10, 15).map((item) => item.id), 0), now: 6,
    })
    expect(laterMistake.mastered).toBe(true)
    expect(laterMistake.state.scopes['fool-single'].masteredAt).toBe(5)
  })

  it('never lets mixed practice certify and ignores duplicate round submissions', () => {
    const state = recordPracticeRound(createPracticeState(), {
      roundId: 'practice', scopeId: 'fool-single', roundType: 'practice', answers: answer(exercises.slice(0, 5).map((item) => item.id)), now: 0,
    }).state
    const mixed = recordPracticeRound(state, {
      roundId: 'mix', scopeId: 'fool-single', roundType: 'mixed', answers: answer(exercises.slice(0, 5).map((item) => item.id)), now: 10,
    })
    const duplicate = recordPracticeRound(state, {
      roundId: 'practice', scopeId: 'fool-single', roundType: 'qualification', answers: answer(exercises.slice(5, 10).map((item) => item.id)), now: 20,
    })

    expect(mixed.qualifies).toBe(false)
    expect(mixed.mastered).toBe(false)
    expect(duplicate.duplicate).toBe(true)
    expect(duplicate.state).toBe(state)
  })
})

describe('practice review state', () => {
  it('prioritizes due mistakes for review without certifying', () => {
    const ids = exercises.slice(0, 5).map((item) => item.id)
    const state = recordPracticeRound(createPracticeState(), {
      roundId: 'practice', scopeId: 'fool-single', roundType: 'practice', answers: answer(ids, 0), now: 0,
    }).state
    const selected = selectPracticeExercises({
      exercises, state, scopeId: 'fool-single', roundType: 'review', now: day, random: () => 0,
    })
    expect(new Set(selected.map((item) => item.id))).toEqual(new Set(ids))
    const result = recordPracticeRound(state, {
      roundId: 'review', scopeId: 'fool-single', roundType: 'review', answers: answer(ids), now: day,
    })
    expect(result.qualifies).toBe(false)
    expect(result.mastered).toBe(false)
  })

  it('schedules mistakes for one day and correct reviews at 1, 3, 7, 14, then 30 days', () => {
    const ids = exercises.slice(0, 5).map((item) => item.id)
    let state = recordPracticeRound(createPracticeState(), {
      roundId: 'mistake', scopeId: 'fool-single', roundType: 'practice', answers: answer(ids, 0), now: 100,
    }).state
    expect(state.items[ids[0]].nextReviewAt).toBe(100 + day)

    for (const [roundId, expectedDays] of [['review-1', 1], ['review-2', 3], ['review-3', 7], ['review-4', 14], ['review-5', 30]] as const) {
      state = recordPracticeRound(state, {
        roundId, scopeId: 'fool-single', roundType: 'mixed', answers: answer(ids, 1), now: 100 + day,
      }).state
      expect(state.items[ids[0]].nextReviewAt).toBe(100 + day + expectedDays * day)
    }
  })

  it('restores valid data and safely falls back when storage is corrupt or blocked', () => {
    expect(restorePracticeState('{invalid').version).toBe(1)
    const values = new Map<string, string>()
    const memoryStorage = {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    }
    const saved = createPracticeState()
    saved.scopes['fool-single'] = { practiceCompleted: true, qualifyingRounds: [], masteredAt: 44 }
    expect(persistPracticeState(saved, memoryStorage)).toBe(true)
    expect(loadPracticeState(memoryStorage)).toEqual(saved)

    const blocked = { getItem: () => { throw new Error('blocked') }, setItem: () => { throw new Error('blocked') } }
    expect(loadPracticeState(blocked)).toEqual(createPracticeState())
    expect(persistPracticeState(createPracticeState(), blocked)).toBe(false)
  })
})
