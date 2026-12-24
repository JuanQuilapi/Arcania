import { describe, expect, it } from 'vitest'
import { parseHashRoute, routeToHash } from './hashRoute'

describe('parseHashRoute', () => {
  it('uses the main menu for empty, unknown and removed hashes', () => {
    expect(parseHashRoute('')).toEqual({ name: 'menu' })
    expect(parseHashRoute('#/')).toEqual({ name: 'menu' })
    expect(parseHashRoute('#/desconocido')).toEqual({ name: 'menu' })
    expect(parseHashRoute('#/lecciones')).toEqual({ name: 'menu' })
    expect(parseHashRoute('#/lecciones/')).toEqual({ name: 'menu' })
    expect(parseHashRoute('#/tomos/major-arcana')).toEqual({ name: 'menu' })
  })

  it('parses the independent mixed practice route', () => {
    expect(parseHashRoute('#/practica-libre')).toEqual({ name: 'mixed-practice' })
    expect(parseHashRoute('#/practica-libre/extra')).toEqual({ name: 'menu' })
    expect(routeToHash({ name: 'mixed-practice' })).toBe('#/practica-libre')
  })

  it('parses the grimoire route', () => {
    expect(parseHashRoute('#/grimorio')).toEqual({ name: 'grimoire' })
    expect(parseHashRoute('#/grimorio/')).toEqual({ name: 'grimoire' })
    expect(parseHashRoute('#/grimorio/extra')).toEqual({ name: 'menu' })
  })

  it('parses the spreads route', () => {
    expect(parseHashRoute('#/tiradas')).toEqual({ name: 'spreads' })
    expect(parseHashRoute('#/tiradas/')).toEqual({ name: 'spreads' })
    expect(parseHashRoute('#/tiradas/extra')).toEqual({ name: 'menu' })
  })

  it('parses a lesson route and decodes its id', () => {
    expect(parseHashRoute('#/lecciones/fool-basic')).toEqual({
      name: 'lesson',
      lessonId: 'fool-basic',
    })
    expect(parseHashRoute('#/lecciones/el%20loco')).toEqual({
      name: 'lesson',
      lessonId: 'el loco',
    })
  })

  it('ignores extra path segments and malformed ids', () => {
    expect(parseHashRoute('#/lecciones/fool-basic/extra')).toEqual({ name: 'menu' })
    expect(parseHashRoute('#/lecciones/%E0%A4%A')).toEqual({ name: 'menu' })
  })
})

describe('routeToHash', () => {
  it('maps menu, grimoire and lesson routes to shareable hashes', () => {
    expect(routeToHash({ name: 'menu' })).toBe('#/')
    expect(routeToHash({ name: 'grimoire' })).toBe('#/grimorio')
    expect(routeToHash({ name: 'spreads' })).toBe('#/tiradas')
    expect(routeToHash({ name: 'lesson', lessonId: 'fool-basic' })).toBe(
      '#/lecciones/fool-basic',
    )
    expect(routeToHash({ name: 'lesson', lessonId: 'el loco' })).toBe(
      '#/lecciones/el%20loco',
    )
  })
})
