import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { GrimoireCard, GrimoireCardStatus } from '../data/types'
import { GrimoireScreen } from './GrimoireScreen'

afterEach(cleanup)

const names = [
  'El Loco',
  'El Mago',
  'La Sacerdotisa',
  'La Emperatriz',
  'El Emperador',
  'El Hierofante',
  'Los Enamorados',
  'El Carro',
  'La Fuerza',
  'El Ermitaño',
  'La Rueda',
  'La Justicia',
  'El Colgado',
  'La Muerte',
]

const statuses: GrimoireCardStatus[] = [
  'available',
  'completed',
  'locked',
  'upcoming',
  'upcoming',
  'upcoming',
  'upcoming',
  'upcoming',
  'upcoming',
  'upcoming',
  'upcoming',
  'upcoming',
  'upcoming',
  'upcoming',
]

const cards: GrimoireCard[] = names.map((name, index) => ({
  id: `card-${index}`,
  name,
  number: String(index),
  imageSrc: `/cards/card-${index}.png`,
  imageAlt: name,
  status: statuses[index],
  levelLabel: statuses[index] === 'upcoming' ? undefined : 'Nivel 1',
  lessonId:
    statuses[index] === 'available' || statuses[index] === 'completed'
      ? `lesson-${index}`
      : undefined,
  levels: Array.from({ length: 3 }, (_, level) => ({
    id: `lesson-${index}-${level + 1}`, level: level + 1, earned: statuses[index] === 'completed',
  })),
  completedLessons: statuses[index] === 'completed' ? 3 : 0,
  totalLessons: 3,
}))

function renderScreen() {
  const onOpenLesson = vi.fn()
  render(
    <GrimoireScreen
      cards={cards}
      discoveredCardIds={[]}
      onDiscoverCard={() => {}}
      onHome={() => {}}
      onOpenLesson={onOpenLesson}
    />,
  )
  return onOpenLesson
}

function getBook() {
  return screen.getByRole('group', { name: /cartas del grimorio/i })
}

describe('GrimoireScreen', () => {
  it('deals twelve face-down cards per page when there is room', () => {
    renderScreen()

    expect(screen.getByRole('heading', { name: /mi grimorio/i })).toBeTruthy()
    expect(screen.getByText(/página 1 de 2/i)).toBeTruthy()
    expect(screen.getAllByRole('button', { name: /^revelar/i })).toHaveLength(12)

    for (const label of [
      /revelar el loco$/i,
      /revelar el mago, completada/i,
      /revelar la sacerdotisa, bloqueada/i,
      /revelar la emperatriz, próximamente/i,
    ]) {
      expect(screen.getByRole('button', { name: label }).getAttribute('aria-disabled')).not.toBe('true')
    }
  })

  it('keeps a card revealed and opens its lesson on the second click', () => {
    const onOpenLesson = renderScreen()

    const card = screen.getByRole('button', { name: /revelar el loco$/i })
    fireEvent.click(card)

    expect(screen.getByRole('button', { name: /abrir lección de el loco/i })).toBeTruthy()
    expect(screen.queryByRole('button', { name: /ocultar/i })).toBeNull()
    expect(screen.getAllByText(/nivel 1/i).length).toBeGreaterThan(0)
    expect(
      screen.getByRole('img', { name: /progreso de el loco: nivel 1 sin estrella, nivel 2 sin estrella, nivel 3 sin estrella/i }),
    ).toBeTruthy()

    fireEvent.click(card)
    expect(onOpenLesson).toHaveBeenCalledWith('lesson-0')
    expect(screen.getByRole('button', { name: /abrir lección de el loco/i })).toBeTruthy()
  })

  it('never flips a card back when it has no lesson', () => {
    const onOpenLesson = renderScreen()

    const card = screen.getByRole('button', { name: /revelar la emperatriz/i })
    fireEvent.click(card)

    const revealed = screen.getByRole('button', {
      name: /la emperatriz, revelada, próximamente/i,
    })
    expect(revealed.getAttribute('aria-disabled')).toBe('true')

    fireEvent.click(revealed)
    expect(onOpenLesson).not.toHaveBeenCalled()
    expect(
      screen.getByRole('button', { name: /la emperatriz, revelada, próximamente/i }),
    ).toBeTruthy()
    expect(screen.queryByRole('button', { name: /revelar la emperatriz/i })).toBeNull()
  })

  it('marks completed, locked and upcoming cards when revealed', () => {
    renderScreen()

    fireEvent.click(screen.getByRole('button', { name: /revelar el mago/i }))
    expect(screen.getByText('Completada')).toBeTruthy()
    expect(screen.getByText(/✓ Nivel 1/)).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /revelar la sacerdotisa/i }))
    expect(screen.getByText('Bloqueada')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /revelar la emperatriz/i }))
    expect(screen.getAllByText('Próximamente').length).toBeGreaterThan(0)
  })

  it('moves between pages with the arrows, dots and keyboard', () => {
    renderScreen()

    const previous = screen.getByRole('button', { name: /página anterior/i })
    expect((previous as HTMLButtonElement).disabled).toBe(true)

    fireEvent.click(screen.getByRole('button', { name: /página siguiente/i }))
    expect(screen.getByText(/página 2 de 2/i)).toBeTruthy()
    expect(screen.getByRole('button', { name: /revelar el colgado/i })).toBeTruthy()

    fireEvent.keyDown(getBook(), { key: 'ArrowLeft' })
    expect(screen.getByText(/página 1 de 2/i)).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /ir a la página 2/i }))
    expect(screen.getByText(/página 2 de 2/i)).toBeTruthy()
    expect(screen.getAllByRole('button', { name: /^revelar/i })).toHaveLength(2)
    expect((screen.getByRole('button', { name: /página siguiente/i }) as HTMLButtonElement).disabled).toBe(true)
  })

  it('changes pages when swiping horizontally', () => {
    renderScreen()
    const book = getBook()

    fireEvent.pointerDown(book, { pointerType: 'touch', clientX: 300, clientY: 120, button: 0 })
    fireEvent.pointerUp(book, { pointerType: 'touch', clientX: 180, clientY: 124, button: 0 })
    expect(screen.getByText(/página 2 de 2/i)).toBeTruthy()

    fireEvent.pointerDown(book, { pointerType: 'touch', clientX: 160, clientY: 120, button: 0 })
    fireEvent.pointerUp(book, { pointerType: 'touch', clientX: 280, clientY: 118, button: 0 })
    expect(screen.getByText(/página 1 de 2/i)).toBeTruthy()
  })
})

