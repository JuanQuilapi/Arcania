import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Card, Lesson } from '../data/types'
import { LessonsScreen } from './LessonsScreen'
import { GrimoirePage } from '../../../shared/components/GrimoirePage'

afterEach(cleanup)

const card: Card = {
  id: 'fixture',
  name: 'Carta de prueba',
  number: '0',
  numberLabel: 'Cero',
  tomeId: 'test-tome',
  tomeTitle: 'Tomo de prueba',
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

const lesson: Lesson = {
  id: 'fixture-lesson',
  cardId: card.id,
  level: 1,
  difficulty: 'basic',
  eyebrow: 'Lección de prueba',
  title: 'Aprende con una carta de prueba.',
  intro: 'Una lección ficticia para comprobar que la vista no depende del Loco.',
  estimatedMinutes: 1,
  completionTitle: 'Prueba completada.',
  completionCopy: 'La misma vista sirve para cualquier contenido.',
  questions: [
    {
      id: 'fixture-1',
      prompt: '¿Pregunta de prueba?',
      choices: [
        { label: 'Correcta', correct: true },
        { label: 'Incorrecta A', correct: false },
        { label: 'Incorrecta B', correct: false },
      ],
      explanation: 'Explicación de prueba.',
      source: { title: 'Fuente de prueba', url: 'https://example.com/source' },
    },
    {
      id: 'fixture-2',
      prompt: '¿Segunda pregunta?',
      choices: [
        { label: 'Correcta', correct: true },
        { label: 'Incorrecta A', correct: false },
        { label: 'Incorrecta B', correct: false },
      ],
      explanation: 'Segunda explicación.',
      source: { title: 'Fuente de prueba', url: 'https://example.com/source' },
    },
  ],
}

describe('LessonsScreen', () => {
  it('opens Discover and continues to Observe without starting the quiz', () => {
    const onBack = vi.fn()
    render(<LessonsScreen lesson={lesson} card={card} onBack={onBack} />)

    expect(screen.getByRole('tab', { name: /descubrir/i }).getAttribute('aria-selected')).toBe('true')
    expect(screen.getByText('Carta de prueba', { selector: 'h1' })).toBeTruthy()
    expect(screen.getByRole('link', { name: /autor de prueba/i }).getAttribute('href')).toBe(card.image.sourceUrl)
    expect(screen.getByRole('link', { name: /licencia de prueba/i }).getAttribute('href')).toBe(card.image.licenseUrl)
    expect(screen.queryByRole('heading', { name: /palabras clave/i })).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: /continuar/i }))
    expect(screen.getByRole('tab', { name: /observar/i }).getAttribute('aria-selected')).toBe('true')
    expect(screen.getByRole('heading', { name: /símbolos observables/i })).toBeTruthy()
    expect(screen.queryByRole('button', { name: /a\. correcta/i })).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: /volver al grimorio/i }))
    expect(onBack).toHaveBeenCalledOnce()
  })

  it('supports keyboard tab navigation and renders existing keywords and long names', () => {
    render(<LessonsScreen lesson={lesson} card={{
      ...card,
      name: 'La Rueda de la Fortuna',
      discover: { summary: 'Una interpretación extensa.', keywords: ['Cambio', 'Oportunidad'] },
    }} />)

    expect(screen.getByRole('heading', { name: /la rueda de la fortuna/i })).toBeTruthy()
    expect(screen.getByRole('list', { name: /palabras clave/i }).textContent).toBe('CambioOportunidad')
    fireEvent.keyDown(screen.getByRole('tab', { name: /descubrir/i }), { key: 'ArrowRight' })
    expect(screen.getByRole('tab', { name: /observar/i }).getAttribute('aria-selected')).toBe('true')
    fireEvent.keyDown(screen.getByRole('tab', { name: /observar/i }), { key: 'End' })
    expect(screen.getByRole('tab', { name: /lección/i }).getAttribute('aria-selected')).toBe('true')
  })

  it('renders any lesson from props and exposes answer state for styling', () => {
    render(<LessonsScreen lesson={lesson} card={card} />)

    expect(screen.getByRole('heading', { level: 1, name: /carta de prueba/i })).toBeTruthy()
    fireEvent.click(screen.getByRole('tab', { name: /lección/i }))
    fireEvent.click(screen.getByRole('button', { name: /continuar/i }))

    expect(screen.getByRole('heading', { name: /pregunta de prueba/i })).toBeTruthy()
    const correct = screen.getByRole('button', { name: /a\. correcta/i })
    fireEvent.click(correct)

    expect(correct.getAttribute('data-state')).toBe('correct')
    expect(screen.getByRole('status').textContent).toMatch(/correcto/i)

    fireEvent.click(screen.getByRole('button', { name: /siguiente/i }))
    fireEvent.click(screen.getByRole('button', { name: /a\. correcta/i }))
    fireEvent.click(screen.getByRole('button', { name: /siguiente/i }))

    expect(screen.getByText(/prueba completada/i)).toBeTruthy()
    expect(screen.getByText(/2 de 2/i)).toBeTruthy()
  })

  it('uses onHome for the brand link when provided', () => {
    const onHome = vi.fn()
    render(<LessonsScreen lesson={lesson} card={card} onHome={onHome} />)

    fireEvent.click(screen.getByRole('link', { name: /arcania/i }))

    expect(onHome).toHaveBeenCalledOnce()
  })
})

describe('GrimoirePage', () => {
  it('renders three decorative segments and keeps arbitrary children in normal flow', () => {
    const { container } = render(
      <GrimoirePage><p>Contenido extensible</p></GrimoirePage>,
    )

    expect(container.querySelectorAll('.grimoire-page-background svg')).toHaveLength(3)
    expect(container.querySelector('.grimoire-page-middle pattern')).toBeTruthy()
    expect(container.querySelector('.grimoire-page-content')?.textContent).toBe('Contenido extensible')
    expect(container.querySelector('.grimoire-page-background')?.getAttribute('aria-hidden')).toBe('true')
  })
})
