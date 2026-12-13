import { describe, expect, it } from 'vitest'
import { parseHashRoute, routeToHash } from './hashRoute'

describe('parseHashRoute', () => {
  it('uses the main menu for empty and unknown hashes', () => {
    expect(parseHashRoute('')).toEqual({ name: 'menu' })
    expect(parseHashRoute('#/')).toEqual({ name: 'menu' })
    expect(parseHashRoute('#/desconocido')).toEqual({ name: 'menu' })
  })

  it('parses the lessons list route', () => {
    expect(parseHashRoute('#/lecciones')).toEqual({ name: 'lessons' })
    expect(parseHashRoute('#/lecciones/')).toEqual({ name: 'lessons' })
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
  it('maps menu, lessons and lesson routes to shareable hashes', () => {
    expect(routeToHash({ name: 'menu' })).toBe('#/')
    expect(routeToHash({ name: 'lessons' })).toBe('#/lecciones')
    expect(routeToHash({ name: 'lesson', lessonId: 'fool-basic' })).toBe(
      '#/lecciones/fool-basic',
    )
    expect(routeToHash({ name: 'lesson', lessonId: 'el loco' })).toBe(
      '#/lecciones/el%20loco',
    )
  })
})
