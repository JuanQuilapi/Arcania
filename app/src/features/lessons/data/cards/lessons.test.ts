import { describe, expect, it } from 'vitest'
import { cards, lessons } from '.'

describe('Major Arcana lesson content', () => {
  it.each(['magician', 'high-priestess', 'empress', 'emperor', 'hierophant', 'lovers', 'chariot'])(
    'gives %s three ordered lessons and preserves its basic id',
    (cardId) => {
      const cardLessons = lessons.filter((lesson) => lesson.cardId === cardId)

      expect(cardLessons.map((lesson) => lesson.level)).toEqual([1, 2, 3])
      expect(cardLessons.map((lesson) => lesson.difficulty)).toEqual([
        'basic',
        'intermediate',
        'advanced',
      ])
      expect(cardLessons[0]?.id).toBe(`${cardId}-basic`)
    },
  )

  it('preserves card order through the Chariot', () => {
    expect(cards.slice(0, 8).map((card) => card.id)).toEqual([
      'fool',
      'magician',
      'high-priestess',
      'empress',
      'emperor',
      'hierophant',
      'lovers',
      'chariot',
    ])
  })

  it('gives every card at least one lesson', () => {
    const cardsWithLessons = new Set(lessons.map((lesson) => lesson.cardId))

    expect(cards).toHaveLength(22)
    for (const card of cards) {
      expect(cardsWithLessons.has(card.id)).toBe(true)
    }
  })

  it('gives every card Descubrir and Observar content', () => {
    for (const card of cards) {
      expect(card.discover?.summary).toBeTruthy()
      expect(card.discover?.keywords.length).toBeGreaterThanOrEqual(3)
      expect(card.observe?.length).toBeGreaterThanOrEqual(3)

      for (const item of card.observe ?? []) {
        expect(item.symbol).toBeTruthy()
        expect(item.meaning).toBeTruthy()
      }
    }
  })

  it('keeps lesson ids unique and ordered by level within each card', () => {
    expect(new Set(lessons.map((lesson) => lesson.id)).size).toBe(lessons.length)

    for (const card of cards) {
      const cardLessons = lessons.filter((lesson) => lesson.cardId === card.id)
      const levels = cardLessons.map((lesson) => lesson.level)

      expect(levels).toEqual([...levels].sort((a, b) => a - b))
      expect(new Set(levels).size).toBe(levels.length)
      if (levels.length === 3) {
        expect(levels).toEqual([1, 2, 3])
        expect(cardLessons.map((lesson) => lesson.difficulty)).toEqual([
          'basic',
          'intermediate',
          'advanced',
        ])

      }
    }
  })

  it('ships metadata for every reading level', () => {
    expect(lessons).toHaveLength(cards.length * 3)
    for (const lesson of lessons) {
      expect(lesson.intro).toBeTruthy()
      expect(lesson.title).toBeTruthy()
    }
  })
})
