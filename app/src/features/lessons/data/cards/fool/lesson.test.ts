import { describe, expect, it } from 'vitest'
import { foolCard } from './card'
import { foolLesson } from './lesson'

describe('Fool lesson content', () => {
  it('contains five original, sourced questions with three distinct choices', () => {
    const questions = foolLesson.questions

    expect(questions).toHaveLength(5)
    expect(foolLesson.cardId).toBe(foolCard.id)

    for (const question of questions) {
      expect(question.id).toBeTruthy()
      expect(question.prompt).toBeTruthy()
      expect(question.choices).toHaveLength(3)
      expect(new Set(question.choices.map((choice) => choice.label)).size).toBe(3)
      expect(question.choices.filter((choice) => choice.correct)).toHaveLength(1)
      expect(question.explanation).toBeTruthy()
      expect(question.source.url).toMatch(/^https:\/\//)
    }

    expect(new Set(questions.map((question) => question.id)).size).toBe(questions.length)
    expect(new Set(questions.map((question) => question.choices.findIndex((choice) => choice.correct))).size).toBeGreaterThan(1)
  })
})
