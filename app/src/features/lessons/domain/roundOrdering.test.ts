import { describe, expect, it } from 'vitest'
import { getLessonExerciseBank } from '../data/exerciseBank'
import { createPracticeState, selectPracticeExercises } from './smartPractice'
import { selectMixedExercises } from './mixedPractice'

function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
}

describe('round ordering', () => {
  it('shuffles the final selection without losing orientation quotas or identities', () => {
    const bank = getLessonExerciseBank('fool', 'intermediate')
    const orders = Array.from({ length: 12 }, (_, seed) => {
      const selected = selectPracticeExercises({
        exercises: bank, state: createPracticeState(), scopeId: 'fool-intermediate',
        roundType: 'practice', now: 0, random: seeded(seed),
      })
      expect(selected).toHaveLength(7)
      expect(new Set(selected.map((item) => item.id)).size).toBe(7)
      const orientations = selected.map((item) => item.orientation ?? 'upright')
      expect(orientations.filter((value) => value === 'reversed').length).toBeGreaterThanOrEqual(2)
      expect(orientations.filter((value) => value === 'upright').length).toBeGreaterThanOrEqual(2)
      return orientations.join(',')
    })
    expect(new Set(orders).size).toBeGreaterThan(3)
    expect(orders.some((order) => !order.startsWith('reversed,reversed'))).toBe(true)
  })

  it('shuffles mixed rounds instead of alternating orientations mechanically', () => {
    const banks = ['fool', 'chariot'].map((id) => getLessonExerciseBank(id, 'basic'))
    const orders = Array.from({ length: 12 }, (_, seed) => {
      const selected = selectMixedExercises(banks, createPracticeState(), 0, seeded(seed))
      expect(selected).toHaveLength(7)
      expect(new Set(selected.map((item) => item.scenarioId)).size).toBe(7)
      return selected.map((item) => item.orientation ?? 'upright').join(',')
    })
    expect(new Set(orders).size).toBeGreaterThan(3)
    expect(orders.some((order) => /upright,upright|reversed,reversed/.test(order))).toBe(true)
  })
})
