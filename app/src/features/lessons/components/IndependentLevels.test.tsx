import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from '../../../App'

beforeEach(() => { localStorage.clear(); window.history.replaceState(null, '', '#/lecciones/fool-advanced') })
afterEach(cleanup)

describe('independent level navigation', () => {
  it('opens any level directly and offers practice and gated evaluation', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('tab', { name: /lección/i }))
    expect(screen.getByRole('button', { name: 'Practicar' })).toBeTruthy()
    expect((screen.getByRole('button', { name: 'Evaluación' }) as HTMLButtonElement).disabled).toBe(true)
    expect(screen.getByText(/una sesión de práctica/i)).toBeTruthy()
    expect(screen.getByRole('button', { name: /nivel 1.*sin estrella/i })).toBeTruthy()
    expect(screen.getByRole('button', { name: /nivel 3.*sin estrella/i }).getAttribute('aria-current')).toBe('page')
  })
})
