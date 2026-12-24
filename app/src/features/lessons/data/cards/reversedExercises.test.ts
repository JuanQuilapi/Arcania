import { describe, expect, it } from 'vitest'
import { cards } from './cardRegistry'
import { getLessonExerciseBank } from '../exerciseBank'
import { createPracticeState, recordPracticeRound, selectPracticeExercises } from '../../domain/smartPractice'

describe('reversed practice cases', () => {
  it('provides distinct, orientation-aware cases for every card and temporal position', () => {
    for (const card of cards) {
      for (const difficulty of ['basic', 'intermediate'] as const) {
        const bank = getLessonExerciseBank(card.id, difficulty)
        const reversed = bank.filter((exercise) => exercise.orientation === 'reversed')
        expect(reversed.length).toBeGreaterThanOrEqual(difficulty === 'basic' ? 5 : 15)
        expect(new Set(bank.map((exercise) => exercise.id)).size).toBe(bank.length)
        expect(new Set(bank.map((exercise) => exercise.scenarioId)).size).toBe(bank.length)
        for (const exercise of reversed) {
          expect(exercise.context).toMatch(/invertid/i)
          expect(exercise.choices.filter((choice) => choice.correct)).toHaveLength(1)
          expect(new Set(exercise.choices.map((choice) => choice.label)).size).toBe(3)
          expect(exercise.choices.every((choice) => choice.rationale.length > 15)).toBe(true)
          expect(exercise.sources.some((source) => /reversed-tarot-cards/.test(source.url))).toBe(true)
        }
        if (difficulty === 'intermediate') {
          for (const position of ['past', 'present', 'possible-future']) {
            expect(reversed.filter((exercise) => exercise.targetPosition === position).length).toBeGreaterThanOrEqual(5)
          }
        }
      }
      expect(getLessonExerciseBank(card.id, 'advanced').every((exercise) => exercise.orientation !== 'reversed')).toBe(true)
    }
  })

  it('keeps upright identities and separates reversed review history and qualifying scenarios', () => {
    for (const card of cards) {
      const bank = getLessonExerciseBank(card.id, 'basic')
      expect(bank.some((item) => item.id === `${card.id}-single-1` && !item.orientation)).toBe(true)
      let state = createPracticeState()
      const seen = new Set<string>()
      for (const [roundIndex, roundType] of (['practice', 'qualification', 'qualification'] as const).entries()) {
        const selected = selectPracticeExercises({
          exercises: bank, state, scopeId: `${card.id}-basic`, roundType, now: roundIndex, random: () => 0.5,
        })
        expect(selected).toHaveLength(5)
        expect(new Set(selected.map((item) => item.orientation ?? 'upright'))).toEqual(new Set(['upright', 'reversed']))
        if (roundType === 'qualification') {
          for (const item of selected) {
            expect(seen.has(item.scenarioId)).toBe(false)
            seen.add(item.scenarioId)
          }
        }
        state = recordPracticeRound(state, {
          roundId: String(roundIndex), scopeId: `${card.id}-basic`, roundType, now: roundIndex,
          answers: selected.map((item) => ({ exerciseId: item.id, scenarioId: item.scenarioId, correct: true })),
        }).state
      }
      expect(state.scopes[`${card.id}-basic`]?.masteredAt).toBe(2)
      expect(Object.keys(state.items).some((id) => id.includes('-reversed-'))).toBe(true)
    }
  })

  it('keeps both lenses eligible for a shared scenario without showing it twice', () => {
    const items = [
      { id: 'a', scopeId: 'fool-basic', scenarioId: 'shared', spread: 'single' as const },
      { id: 'b', scopeId: 'fool-basic', scenarioId: 'shared', spread: 'single' as const, orientation: 'reversed' as const },
      ...Array.from({ length: 5 }, (_, i) => ({ id: `u${i}`, scopeId: 'fool-basic', scenarioId: `s${i}`, spread: 'single' as const })),
    ]
    const selected = selectPracticeExercises({ exercises: items, state: createPracticeState(), roundType: 'practice', now: 0, random: () => 0.5 })
    expect(selected.some((item) => item.id === 'b')).toBe(true)
    expect(new Set(selected.map((item) => item.scenarioId)).size).toBe(selected.length)
  })

  it('selects both orientations without repeating scenarios in disjoint rounds', () => {
    for (const card of cards) {
      const bank = getLessonExerciseBank(card.id, 'basic')
      const state = createPracticeState()
      const selection = selectPracticeExercises({
        exercises: bank, state, scopeId: card.id + '-basic', roundType: 'practice', now: 0, random: () => 0.5,
      })
      expect(selection).toHaveLength(5)
      expect(new Set(selection.map((item) => 'orientation' in item ? item.orientation : 'upright'))).toEqual(new Set(['upright', 'reversed']))
      expect(new Set(selection.map((item) => item.scenarioId)).size).toBe(5)
    }
  })
})
