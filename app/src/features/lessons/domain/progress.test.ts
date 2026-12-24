import { describe, expect, it } from 'vitest'
import type { Lesson } from '../data/types'
import { getCardLessonStatus, getLessonStatus, getNextLesson } from './progress'

const lessons: Lesson[] = [
  { id: 'one' } as Lesson,
  { id: 'two' } as Lesson,
  { id: 'three' } as Lesson,
]

describe('getLessonStatus', () => {
  it('makes every known lesson available when nothing is completed', () => {
    expect(getLessonStatus(lessons, 'one', [])).toBe('available')
    expect(getLessonStatus(lessons, 'two', [])).toBe('available')
    expect(getLessonStatus(lessons, 'three', [])).toBe('available')
  })

  it('marks completed lessons without locking other lessons', () => {
    expect(getLessonStatus(lessons, 'one', ['one'])).toBe('completed')
    expect(getLessonStatus(lessons, 'two', ['one'])).toBe('available')
    expect(getLessonStatus(lessons, 'three', ['one'])).toBe('available')
    expect(getLessonStatus(lessons, 'three', ['one', 'two'])).toBe('available')
  })

  it('treats unknown lessons as locked', () => {
    expect(getLessonStatus(lessons, 'missing', ['one', 'two'])).toBe('locked')
  })
})

describe('getCardLessonStatus', () => {
  const cardLessons: Lesson[] = [
    { id: 'fool-basic', cardId: 'fool', level: 1 } as Lesson,
    { id: 'fool-intermediate', cardId: 'fool', level: 2 } as Lesson,
    { id: 'magician-basic', cardId: 'magician', level: 1 } as Lesson,
  ]

  it('unlocks the first level of every card independently', () => {
    expect(getCardLessonStatus(cardLessons, 'fool-basic', [])).toBe('available')
    expect(getCardLessonStatus(cardLessons, 'magician-basic', [])).toBe('available')
    expect(getCardLessonStatus(cardLessons, 'fool-intermediate', [])).toBe('available')
  })

  it('keeps completed levels and other levels independently accessible', () => {
    expect(getCardLessonStatus(cardLessons, 'fool-basic', ['fool-basic'])).toBe('completed')
    expect(getCardLessonStatus(cardLessons, 'fool-intermediate', ['fool-basic'])).toBe('available')
    expect(getCardLessonStatus(cardLessons, 'fool-intermediate', [])).toBe('available')
  })

  it('treats unknown lessons as locked', () => {
    expect(getCardLessonStatus(cardLessons, 'missing', ['fool-basic'])).toBe('locked')
  })
})

describe('getNextLesson', () => {
  it('returns the following lesson or null at the end', () => {
    expect(getNextLesson(lessons, 'one')?.id).toBe('two')
    expect(getNextLesson(lessons, 'three')).toBeNull()
    expect(getNextLesson(lessons, 'missing')).toBeNull()
  })
})
