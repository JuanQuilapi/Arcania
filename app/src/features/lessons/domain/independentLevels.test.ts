import { describe, expect, it } from 'vitest'
import { lessons } from '../data'
import { getCardLessonStatus } from './progress'
import { createPracticeState, recordPracticeRound, selectPracticeExercises } from './smartPractice'

describe('independent levels', () => {
  it('allows direct access to each level without granting stars', () => {
    expect(getCardLessonStatus(lessons, 'fool-advanced', [])).toBe('available')
    expect(getCardLessonStatus(lessons, 'fool-intermediate', [])).toBe('available')
  })

  it('requires practice in the same level, then awards one star at six of seven', () => {
    const answers = Array.from({ length: 7 }, (_, i) => ({ exerciseId: `q${i}`, scenarioId: `s${i}`, correct: i < 6 }))
    const base = { scopeId: 'fool-advanced', now: 1 }
    let state = createPracticeState()
    state = recordPracticeRound(state, { ...base, roundId: 'premature', roundType: 'qualification', answers }).state
    expect(state.scopes['fool-advanced']?.masteredAt ?? null).toBeNull()
    state = recordPracticeRound(state, { ...base, roundId: 'practice', roundType: 'practice', answers }).state
    const failed = recordPracticeRound(state, { ...base, roundId: 'fail', roundType: 'qualification', answers: answers.map((a, i) => ({ ...a, correct: i < 5 })) })
    expect(failed.mastered).toBe(false)
    const passed = recordPracticeRound(failed.state, { ...base, roundId: 'pass', roundType: 'qualification', answers })
    expect(passed.mastered).toBe(true)
    expect(passed.state.scopes['fool-basic']).toBeUndefined()
    expect(passed.state.scopes['fool-intermediate']).toBeUndefined()
  })

  it('does not let old five-item qualification history block a new round', () => {
    const state = createPracticeState()
    state.scopes['fool-basic'] = { practiceCompleted: true, masteredAt: null, qualifyingRounds: [{
      roundId: 'old', exerciseIds: ['q0', 'q1', 'q2', 'q3', 'q4'], scenarioIds: ['s0', 's1', 's2', 's3', 's4'], completedAt: 0,
    }] }
    const exercises = Array.from({ length: 15 }, (_, i) => ({ id: `q${i}`, scenarioId: `s${i}`, scopeId: 'fool-basic', spread: 'single' as const }))
    expect(selectPracticeExercises({ exercises, state, scopeId: 'fool-basic', roundType: 'qualification', now: 1 })).toHaveLength(7)
  })
})
