import { describe, expect, it } from 'vitest'
import { magicianLessons } from './lessons'

const levelPrompts = (level: number) =>
  magicianLessons.find((lesson) => lesson.level === level)?.questions.map((question) => question.prompt) ?? []

describe('Magician lesson content', () => {
  it('moves from image meaning to situated readings and companion-card nuance', () => {
    expect(levelPrompts(1).some((prompt) => /símbolos|gesto|cabeza|mesa/i.test(prompt))).toBe(true)
    expect(levelPrompts(2).some((prompt) => /consejo|recurso|obstáculo|posición/i.test(prompt))).toBe(true)
    expect(levelPrompts(3).some((prompt) => /Sacerdotisa|Carro|Siete de Copas|Ocho de Espadas/i.test(prompt))).toBe(true)
  })

  it('keeps the three levels in order with five distinct sourced questions each', () => {
    expect(magicianLessons.map((lesson) => lesson.id)).toEqual([
      'magician-basic',
      'magician-intermediate',
      'magician-advanced',
    ])
    expect(magicianLessons.map((lesson) => lesson.level)).toEqual([1, 2, 3])

    const questions = magicianLessons.flatMap((lesson) => lesson.questions)
    expect(questions).toHaveLength(15)
    expect(new Set(questions.map((question) => question.id)).size).toBe(15)

    for (const lesson of magicianLessons) {
      expect(lesson.questions).toHaveLength(5)
      for (const question of lesson.questions) {
        expect(question.choices).toHaveLength(3)
        expect(question.choices.filter((choice) => choice.correct)).toHaveLength(1)
        expect(question.source.url).toMatch(/^https:\/\//)
      }
    }
  })
})
