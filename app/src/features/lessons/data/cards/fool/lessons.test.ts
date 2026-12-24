import { describe, expect, it } from 'vitest'
import { foolCard } from './card'
import { foolLessons } from './lessons'

describe('Fool lesson content', () => {
  it('moves from visible symbols to situated readings and then card combinations', () => {
    const intermediatePrompts = foolLessons[1].questions.map((question) => question.prompt)
    const advancedPrompts = foolLessons[2].questions.map((question) => question.prompt)

    expect(intermediatePrompts.some((prompt) => /lectura|posición|pregunta/i.test(prompt))).toBe(true)
    expect(advancedPrompts.some((prompt) => /lectura|posición|pregunta/i.test(prompt))).toBe(true)
    expect(advancedPrompts.some((prompt) => /y el (?:Hierofante|Diablo|Ocho de Oros)|y la (?:Muerte|Justicia)/i.test(prompt))).toBe(true)
  })

  it('contains fifteen sourced questions across three difficulty levels', () => {
    expect(foolLessons).toHaveLength(3)
    expect(foolLessons.map((lesson) => lesson.level)).toEqual([1, 2, 3])
    expect(foolLessons.map((lesson) => lesson.difficulty)).toEqual([
      'basic',
      'intermediate',
      'advanced',
    ])

    const allQuestions = foolLessons.flatMap((lesson) => lesson.questions)

    expect(allQuestions).toHaveLength(15)
    expect(new Set(foolLessons.map((lesson) => lesson.id)).size).toBe(foolLessons.length)
    expect(new Set(allQuestions.map((question) => question.id)).size).toBe(allQuestions.length)

    for (const lesson of foolLessons) {
      expect(lesson.cardId).toBe(foolCard.id)
      expect(lesson.questions).toHaveLength(5)

      for (const question of lesson.questions) {
        expect(question.id).toBeTruthy()
        expect(question.prompt).toBeTruthy()
        expect(question.choices).toHaveLength(3)
        expect(new Set(question.choices.map((choice) => choice.label)).size).toBe(3)
        expect(question.choices.filter((choice) => choice.correct)).toHaveLength(1)
        expect(question.explanation).toBeTruthy()
        expect(question.source.url).toMatch(/^https:\/\//)
      }

    }

    const correctIndexes = allQuestions.map((question) =>
      question.choices.findIndex((choice) => choice.correct),
    )

    expect(new Set(correctIndexes).size).toBeGreaterThan(1)
  })
})
