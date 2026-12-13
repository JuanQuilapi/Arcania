import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { MainMenuEntry } from '../data/types'
import { MenuScreen } from './MenuScreen'

afterEach(cleanup)

const entries: MainMenuEntry[] = [
  {
    id: 'lessons',
    title: 'Lecciones',
  },
]

describe('MenuScreen', () => {
  it('renders entries from props inside the main menu navigation', () => {
    render(<MenuScreen entries={entries} onOpenEntry={() => {}} />)

    expect(screen.getByRole('heading', { name: /aprende tarot/i })).toBeTruthy()
    expect(screen.getByRole('navigation', { name: /menú principal/i })).toBeTruthy()
    expect(screen.getByRole('button', { name: /lecciones/i })).toBeTruthy()
  })

  it('opens the selected entry', () => {
    const onOpenEntry = vi.fn()
    render(<MenuScreen entries={entries} onOpenEntry={onOpenEntry} />)

    fireEvent.click(screen.getByRole('button', { name: /lecciones/i }))

    expect(onOpenEntry).toHaveBeenCalledWith('lessons')
  })
})
