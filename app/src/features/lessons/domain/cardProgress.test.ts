import { describe, expect, it } from 'vitest'
import { getCardProgress, maxCardStars } from './cardProgress'

const lessons = [
  { id: 'fool-basic', cardId: 'fool' },
  { id: 'fool-intermediate', cardId: 'fool' },
  { id: 'fool-advanced', cardId: 'fool' },
  { id: 'magician-basic', cardId: 'magician' },
]

describe('getCardProgress', () => {
  it('starts a card with no completed lessons at zero stars', () => {
    const progress = getCardProgress('fool', lessons, [])

    expect(progress).toEqual({ completedLessons: 0, totalLessons: 3, stars: 0, percent: 0 })
  })

  it('turns completed levels into stars for a three-level card', () => {
    expect(getCardProgress('fool', lessons, ['fool-basic']).stars).toBe(1)
    expect(getCardProgress('fool', lessons, ['fool-basic', 'fool-intermediate']).stars).toBe(2)
    expect(
      getCardProgress('fool', lessons, [
        'fool-basic',
        'fool-intermediate',
        'fool-advanced',
      ]),
    ).toEqual({ completedLessons: 3, totalLessons: 3, stars: maxCardStars, percent: 100 })
  })

  it('awards three stars for a single-level card once completed', () => {
    expect(getCardProgress('magician', lessons, [])).toEqual({
      completedLessons: 0,
      totalLessons: 1,
      stars: 0,
      percent: 0,
    })
    expect(getCardProgress('magician', lessons, ['magician-basic'])).toEqual({
      completedLessons: 1,
      totalLessons: 1,
      stars: maxCardStars,
      percent: 100,
    })
  })

  it('returns zeroed progress for a card without lessons', () => {
    expect(getCardProgress('missing', lessons, [])).toEqual({
      completedLessons: 0,
      totalLessons: 0,
      stars: 0,
      percent: 0,
    })
  })
})
