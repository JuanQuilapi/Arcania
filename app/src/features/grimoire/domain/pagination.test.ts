import { describe, expect, it } from 'vitest'
import { paginate } from './pagination'

describe('paginate', () => {
  it('splits cards into pages of four, leaving the last page short', () => {
    const cards = Array.from({ length: 22 }, (_, index) => index + 1)

    const pages = paginate(cards, 4)

    expect(pages.map((page) => page.length)).toEqual([4, 4, 4, 4, 4, 2])
    expect(pages[0]).toEqual([1, 2, 3, 4])
    expect(pages[5]).toEqual([21, 22])
  })

  it('returns no pages for an empty deck', () => {
    expect(paginate([], 4)).toEqual([])
  })

  it('rejects invalid page sizes', () => {
    expect(() => paginate([1, 2], 0)).toThrow()
    expect(() => paginate([1, 2], 1.5)).toThrow()
  })
})
