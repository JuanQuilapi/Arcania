import { describe, expect, it } from 'vitest'
import { cards } from './cardRegistry'
import {
  createCardLesson,
  getCelticExercises,
  getSingleCardExercises,
  getTemporalExercises,
} from '../exerciseBank'

const targetPositions = ['past', 'present', 'possible-future'] as const

function expectValidExercise(exercise: ReturnType<typeof getSingleCardExercises>[number], cardIds: Set<string>) {
  expect(exercise.id).toBeTruthy()
  expect(exercise.scenarioId).toBeTruthy()
  expect(exercise.prompt).toBeTruthy()
  expect(exercise.explanation).toBeTruthy()
  expect(exercise.choices).toHaveLength(3)
  expect(exercise.choices.filter((choice) => choice.correct)).toHaveLength(1)
  expect(exercise.choices.map((choice) => choice.label).every(Boolean)).toBe(true)
  expect(exercise.sources.length).toBeGreaterThan(0)
  expect(exercise.sources.every((source) => source.url.startsWith('https://'))).toBe(true)
  expect(exercise.cards.length).toBeGreaterThan(0)
  expect(exercise.cards.every((item) => cardIds.has(item.cardId))).toBe(true)
  expect(exercise.cards.some((item) => item.cardId === exercise.targetCardId)).toBe(true)
  expect(exercise.choices.every((choice) => !/copas|espadas|bastos|oros|paje|caballero|reina|rey/i.test(choice.label))).toBe(true)
  const prose = [exercise.prompt, exercise.explanation, ...exercise.choices.map((choice) => choice.label), ...exercise.sources.map((source) => source.title)].join(' ')
  expect(prose).not.toMatch(/\b(?:copas|espadas|bastos|oros|paje|caballero|reina|rey)\b/i)
  expect(exercise.choices.filter((choice) => choice.correct).every((choice) => !choice.label.includes(cardNameFor(exercise.targetCardId)))).toBe(true)
}

function cardNameFor(cardId: string) {
  return cards.find((card) => card.id === cardId)?.name ?? cardId
}

describe('Major Arcana exercise banks', () => {
  const cardIds = new Set(cards.map((card) => card.id))

  it('composes 15 unique single-card exercises per Major', () => {
    for (const card of cards) {
      const bank = getSingleCardExercises(card.id)
      expect(bank).toHaveLength(15)
      expect(new Set(bank.map((exercise) => exercise.id)).size).toBe(15)
      expect(new Set(bank.map((exercise) => exercise.scenarioId)).size).toBe(15)
      expect(bank.every((exercise) => exercise.spread === 'single' && exercise.targetCardId === card.id)).toBe(true)
      bank.forEach((exercise) => expectValidExercise(exercise, cardIds))
    }
  })

  it('composes ten integrated temporal readings for every target position', () => {
    for (const card of cards) {
      for (const targetPosition of targetPositions) {
        const bank = getTemporalExercises(card.id, targetPosition)
        expect(bank).toHaveLength(10)
        expect(new Set(bank.map((exercise) => exercise.scenarioId)).size).toBe(10)
        expect(bank.every((exercise) => exercise.cards.length === 3)).toBe(true)
        expect(bank.every((exercise) => exercise.targetPosition === targetPosition)).toBe(true)
        for (const exercise of bank) {
          expect(exercise.cards).toHaveLength(3)
          expect(new Set(exercise.cards.map((item) => item.cardId)).size).toBe(3)
          expect(exercise.cards.find((item) => item.position === targetPosition)?.cardId).toBe(card.id)
          expectValidExercise(exercise, cardIds)
        }
      }
    }
  })

  it('composes four ten-card Celtic readings for each named target position', () => {
    for (const card of cards) {
      for (let targetPosition = 1; targetPosition <= 10; targetPosition += 1) {
        const bank = getCelticExercises(card.id, targetPosition)
        expect(bank).toHaveLength(4)
        expect(new Set(bank.map((exercise) => exercise.scenarioId)).size).toBe(4)
        for (const exercise of bank) {
          expect(exercise.cards).toHaveLength(10)
          expect(new Set(exercise.cards.map((item) => item.cardId)).size).toBe(10)
          expect(exercise.cards.find((item) => item.position === targetPosition)?.cardId).toBe(card.id)
          expect(exercise.linkedPositions).toHaveLength(2)
          expect(exercise.sources.some((source) => /chcc\.htm/i.test(source.url))).toBe(true)
          expectValidExercise(exercise, cardIds)
        }
      }
    }
  })

  it('keeps generated exercise identities stable across repeated requests', () => {
    expect(getSingleCardExercises('fool').map((exercise) => exercise.id)).toEqual(
      getSingleCardExercises('fool').map((exercise) => exercise.id),
    )
    expect(getTemporalExercises('moon', 'possible-future')[3]?.id).toBe(
      getTemporalExercises('moon', 'possible-future')[3]?.id,
    )
  })

  it('loads only the five transitional lesson questions when the lesson is read', () => {
    const lesson = createCardLesson('magician', 'intermediate')
    const descriptor = Object.getOwnPropertyDescriptor(lesson, 'questions')
    expect(descriptor?.get).toBeTypeOf('function')
    expect(lesson.questions).toHaveLength(5)
    expect(lesson.questions.every((question) => question.id.includes('temporal-present'))).toBe(true)
  })
})
