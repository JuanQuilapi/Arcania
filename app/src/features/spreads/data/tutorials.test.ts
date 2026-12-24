import { describe, expect, it } from 'vitest'
import { cardsById } from '../../lessons'
import { spreadTutorials } from './tutorials'

const expectedPositionCounts = { single: 1, temporal: 3, celtic: 10 } as const

describe('spreadTutorials', () => {
  it('registers one complete tutorial with three examples for each lesson spread', () => {
    expect(spreadTutorials.map((tutorial) => tutorial.id)).toEqual(['single', 'temporal', 'celtic'])

    for (const tutorial of spreadTutorials) {
      expect(tutorial.positions).toHaveLength(expectedPositionCounts[tutorial.id])
      expect(tutorial.steps.length).toBeGreaterThanOrEqual(3)
      expect(tutorial.examples).toHaveLength(3)
      expect(tutorial.sources.length).toBeGreaterThan(0)

      const exampleIds = tutorial.examples.map((example) => example.id)
      expect(new Set(exampleIds).size).toBe(exampleIds.length)
      const questions = tutorial.examples.map((example) => example.question)
      expect(new Set(questions).size).toBe(questions.length)
      for (const example of tutorial.examples) {
        expect(example.question).toMatch(/^¿/)
        expect(example.context.length).toBeGreaterThan(40)
        expect(example.synthesis.length).toBeGreaterThan(40)
      }
    }
  })

  it('covers every position with a valid, unique example card in each example', () => {
    for (const tutorial of spreadTutorials) {
      for (const example of tutorial.examples) {
        expect(example.cards.map((card) => card.position)).toEqual(
          tutorial.positions.map((position) => position.number),
        )

        const cardIds = example.cards.map((card) => card.cardId)
        expect(new Set(cardIds).size).toBe(cardIds.length)
        for (const exampleCard of example.cards) {
          expect(cardsById[exampleCard.cardId]).toBeDefined()
          expect(exampleCard.reading.length).toBeGreaterThan(30)
        }
      }
    }
  })

  it('keeps tutorial positions ordered and complete', () => {
    for (const tutorial of spreadTutorials) {
      const numbers = tutorial.positions.map((position) => position.number)
      expect(numbers).toEqual(numbers.map((_, index) => index + 1))
      expect(new Set(numbers).size).toBe(numbers.length)
      tutorial.positions.forEach((position) => {
        expect(position.label.length).toBeGreaterThan(0)
        expect(position.meaning.length).toBeGreaterThan(20)
      })
    }
  })
})
