import { describe, expect, it } from 'vitest'
import { foolQuestions } from './foolLesson'

describe('Fool lesson content', () => {
  it('contains five original, sourced questions with three distinct choices', () => {
    expect(foolQuestions).toHaveLength(5)

    for (const question of foolQuestions) {
      expect(question.prompt).toBeTruthy()
      expect(question.choices).toHaveLength(3)
      expect(new Set(question.choices.map((choice) => choice.label)).size).toBe(3)
      expect(question.choices.filter((choice) => choice.correct)).toHaveLength(1)
      expect(question.explanation).toBeTruthy()
      expect(question.source.url).toMatch(/^https:\/\//)
    }

    expect(new Set(foolQuestions.map((question) => question.choices.findIndex((choice) => choice.correct))).size).toBeGreaterThan(1)
  })
})
