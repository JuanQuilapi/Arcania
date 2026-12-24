import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { MainMenuEntry } from '../data/types'
import { MenuScreen } from './MenuScreen'

afterEach(cleanup)

const entries: MainMenuEntry[] = [
  {
    id: 'grimoire',
    title: 'Mi Grimorio',
    subtitle: '22 arcanos mayores',
    image: { src: '/menu-book.webp', alt: '' },
  },
  {
    id: 'spreads',
    title: 'Tiradas',
    subtitle: 'Guía y práctica',
    symbol: '✦',
  },
]

describe('MenuScreen', () => {
  it('renders the grimoire entry with its book artwork', () => {
    render(<MenuScreen entries={entries} onOpenEntry={() => {}} />)

    expect(screen.getByRole('heading', { name: /aprende tarot/i })).toBeTruthy()
    expect(screen.getByRole('navigation', { name: /menú principal/i })).toBeTruthy()
    expect(screen.getByRole('button', { name: /abrir mi grimorio/i })).toBeTruthy()
    expect(screen.getByRole('button', { name: /abrir tiradas/i })).toBeTruthy()
    expect(screen.getByText(/22 arcanos mayores/i)).toBeTruthy()
    expect(screen.getByText('✦')).toBeTruthy()
    expect(document.querySelector('img[src="/menu-book.webp"]')).toBeTruthy()
  })

  it('opens the selected entry', () => {
    const onOpenEntry = vi.fn()
    render(<MenuScreen entries={entries} onOpenEntry={onOpenEntry} />)

    fireEvent.click(screen.getByRole('button', { name: /abrir mi grimorio/i }))
    expect(onOpenEntry).toHaveBeenCalledWith('grimoire')

    fireEvent.click(screen.getByRole('button', { name: /abrir tiradas/i }))
    expect(onOpenEntry).toHaveBeenCalledWith('spreads')
  })
})
