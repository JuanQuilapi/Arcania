import { describe, expect, it } from 'vitest'
import { parseHashRoute, routeToHash } from './hashRoute'

describe('parseHashRoute', () => {
  it('uses the main menu for empty and unknown hashes', () => {
    expect(parseHashRoute('')).toEqual({ name: 'menu' })
    expect(parseHashRoute('#/')).toEqual({ name: 'menu' })
    expect(parseHashRoute('#/desconocido')).toEqual({ name: 'menu' })
    expect(parseHashRoute('#/lecciones')).toEqual({ name: 'menu' })
  })

  it('parses a lesson route and decodes its id', () => {
    expect(parseHashRoute('#/lecciones/fool-intro')).toEqual({
      name: 'lesson',
      lessonId: 'fool-intro',
    })
    expect(parseHashRoute('#/lecciones/el%20loco')).toEqual({
      name: 'lesson',
      lessonId: 'el loco',
    })
  })

  it('parses a tome route and decodes its id', () => {
    expect(parseHashRoute('#/tomos/major-arcana')).toEqual({
      name: 'tome',
      tomeId: 'major-arcana',
    })
    expect(parseHashRoute('#/tomos/arcanos%20mayores')).toEqual({
      name: 'tome',
      tomeId: 'arcanos mayores',
    })
  })

  it('ignores extra path segments and malformed ids', () => {
    expect(parseHashRoute('#/lecciones/fool-intro/extra')).toEqual({ name: 'menu' })
    expect(parseHashRoute('#/lecciones/%E0%A4%A')).toEqual({ name: 'menu' })
  })
})

describe('routeToHash', () => {
  it('maps menu and lesson routes to shareable hashes', () => {
    expect(routeToHash({ name: 'menu' })).toBe('#/')
    expect(routeToHash({ name: 'tome', tomeId: 'major-arcana' })).toBe(
      '#/tomos/major-arcana',
    )
    expect(routeToHash({ name: 'lesson', lessonId: 'fool-intro' })).toBe(
      '#/lecciones/fool-intro',
    )
    expect(routeToHash({ name: 'lesson', lessonId: 'el loco' })).toBe(
      '#/lecciones/el%20loco',
    )
  })
})
