import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Card, Lesson } from '../data/types'
import { LessonsListScreen } from './LessonsListScreen'

afterEach(cleanup)

const card: Card = {
  id: 'fixture',
  name: 'Carta de prueba',
  number: '0',
  numberLabel: 'Cero',
  edition: 'Mazo de prueba',
  image: {
    alt: 'Carta de prueba',
    localPath: '/test-card.png',
    creator: 'Autor de prueba',
    sourceUrl: 'https://example.com/card',
    licenseName: 'Licencia de prueba',
    licenseUrl: 'https://example.com/license',
  },
}

function makeLesson(id: string, level: number, difficulty: Lesson['difficulty']): Lesson {
  return {
    id,
    cardId: card.id,
    level,
    difficulty,
    eyebrow: `Nivel ${level}`,
    title: `Lección ${level}`,
    intro: '',
    estimatedMinutes: level,
    completionTitle: '',
    completionCopy: '',
    questions: [],
  }
}

const lessons = [
  makeLesson('one', 1, 'basic'),
  makeLesson('two', 2, 'intermediate'),
  makeLesson('three', 3, 'advanced'),
]

describe('LessonsListScreen', () => {
  it('only enables the first level when nothing is completed', () => {
    render(
      <LessonsListScreen
        lessons={lessons}
        cardsById={{ [card.id]: card }}
        completedLessonIds={[]}
        onOpenLesson={() => {}}
        onHome={() => {}}
      />,
    )

    expect(screen.getByText(/0 de 3 completadas/i)).toBeTruthy()
    expect((screen.getByRole('button', { name: /nivel 1/i }) as HTMLButtonElement).disabled).toBe(false)
    expect((screen.getByRole('button', { name: /nivel 2/i }) as HTMLButtonElement).disabled).toBe(true)
    expect((screen.getByRole('button', { name: /nivel 3/i }) as HTMLButtonElement).disabled).toBe(true)
  })

  it('marks completed levels and unlocks the next one', () => {
    const onOpenLesson = vi.fn()

    render(
      <LessonsListScreen
        lessons={lessons}
        cardsById={{ [card.id]: card }}
        completedLessonIds={['one']}
        onOpenLesson={onOpenLesson}
        onHome={() => {}}
      />,
    )

    expect(screen.getByText(/1 de 3 completadas/i)).toBeTruthy()
    expect(screen.getByRole('button', { name: /nivel 1/i }).textContent).toContain('✓')

    const intermediate = screen.getByRole('button', { name: /nivel 2/i }) as HTMLButtonElement
    expect(intermediate.disabled).toBe(false)
    fireEvent.click(intermediate)
    expect(onOpenLesson).toHaveBeenCalledWith('two')
  })
})
