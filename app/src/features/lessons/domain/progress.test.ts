import { describe, expect, it } from 'vitest'
import type { Lesson } from '../data/types'
import { getLessonStatus, getNextLesson } from './progress'

const lessons: Lesson[] = [
  { id: 'one' } as Lesson,
  { id: 'two' } as Lesson,
  { id: 'three' } as Lesson,
]

describe('getLessonStatus', () => {
  it('unlocks only the first lesson when nothing is completed', () => {
    expect(getLessonStatus(lessons, 'one', [])).toBe('available')
    expect(getLessonStatus(lessons, 'two', [])).toBe('locked')
    expect(getLessonStatus(lessons, 'three', [])).toBe('locked')
  })

  it('marks completed lessons and unlocks the next one', () => {
    expect(getLessonStatus(lessons, 'one', ['one'])).toBe('completed')
    expect(getLessonStatus(lessons, 'two', ['one'])).toBe('available')
    expect(getLessonStatus(lessons, 'three', ['one'])).toBe('locked')
    expect(getLessonStatus(lessons, 'three', ['one', 'two'])).toBe('available')
  })

  it('treats unknown lessons as locked', () => {
    expect(getLessonStatus(lessons, 'missing', ['one', 'two'])).toBe('locked')
  })
})

describe('getNextLesson', () => {
  it('returns the following lesson or null at the end', () => {
    expect(getNextLesson(lessons, 'one')?.id).toBe('two')
    expect(getNextLesson(lessons, 'three')).toBeNull()
    expect(getNextLesson(lessons, 'missing')).toBeNull()
  })
})
