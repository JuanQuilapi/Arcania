import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { card as foolCard } from '../data/cards/fool'
import type { Card } from '../data/types'
import { LessonsScreen } from './LessonsScreen'
import { createPracticeState, recordPracticeRound } from '../domain/smartPractice'

afterEach(cleanup)

const lesson = {
  id: 'observe-test',
  cardId: 'fool',
  level: 1,
  difficulty: 'basic' as const,
  eyebrow: '',
  title: 'Prueba',
  intro: 'Explicación de respaldo',
  estimatedMinutes: 1,

}

const symbols = foolCard.observe!

function screenFor(card: Card) {
  const currentLesson = { ...lesson, cardId: card.id }
  return <LessonsScreen card={card} lesson={currentLesson} cardsById={{ [card.id]: card }}
    cardLessons={[{ lesson: currentLesson, unlocked: true, mastered: false }]}
    mastered={false} practiceState={createPracticeState()}
    onRecord={(round) => recordPracticeRound(createPracticeState(), { ...round, now: 1 })}
    onOpenLesson={() => {}} onHome={() => {}} onBackToGrimoire={() => {}} />
}

function openObserve(card = foolCard) {
  render(screenFor(card))
  fireEvent.click(screen.getByRole('tab', { name: /observar/i }))
}

function hotspot(name: string) {
  return screen.getByRole('button', { name: new RegExp(name, 'i') })
}

async function closeWith(name: string) {
  fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name }))
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
}

describe('Observar', () => {
  it('renders the original image and the four data-driven percentage positions', () => {
    openObserve()
    const image = screen.getByRole('img', { name: /el loco, carta del tarot/i })
    expect(image.getAttribute('src')).toBe(foolCard.image.localPath)
    expect(image.parentElement?.className).toBe('interactive-tarot-card')
    expect(hotspot('perro blanco').style.left).toBe('80%')
    expect(hotspot('perro blanco').style.top).toBe('71.5%')
    expect(hotspot('precipicio').style.left).toBe('53%')
    expect(hotspot('rosa blanca').style.top).toBe('28%')
    expect(hotspot('sol').style.top).toBe('6.8%')
    expect(screen.getByRole('progressbar').getAttribute('aria-valuenow')).toBe('0')
    expect(screen.queryByRole('list', { name: /símbolos para consultar/i })).toBeNull()
  })

  it('opens the matching meaning, restores focus, and counts each symbol only once', async () => {
    openObserve()
    const dog = hotspot('perro blanco')
    dog.focus()
    fireEvent.click(dog)
    const dialog = screen.getByRole('dialog', { name: 'Perro blanco' })
    expect(within(dialog).getByText(symbols[0].meaning)).toBeTruthy()
    expect(document.activeElement).toBe(within(dialog).getByRole('button', { name: /cerrar/i }))
    expect(within(dialog).getByRole('region', { name: /significado del símbolo/i }).getAttribute('tabindex')).toBe('0')
    expect(screen.getByRole('progressbar').getAttribute('aria-valuenow')).toBe('1')
    expect(dog.getAttribute('data-state')).toBe('selected')

    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true })
    expect(document.activeElement).toBe(within(dialog).getByRole('button', { name: 'Entendido' }))
    fireEvent.keyDown(document, { key: 'Tab' })
    expect(document.activeElement).toBe(within(dialog).getByRole('button', { name: /cerrar/i }))
    await closeWith('Entendido')
    expect(document.activeElement).toBe(dog)
    expect(hotspot('perro blanco').getAttribute('data-state')).toBe('explored')

    fireEvent.click(hotspot('perro blanco'))
    fireEvent.keyDown(document, { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    expect(screen.getByRole('progressbar').getAttribute('aria-valuenow')).toBe('1')

    for (const name of ['precipicio', 'rosa blanca', 'sol']) {
      fireEvent.click(hotspot(name))
      expect(screen.getByRole('dialog', { name: new RegExp(name, 'i') })).toBeTruthy()
      await closeWith('Cerrar significado')
    }
    expect(screen.getByRole('progressbar').getAttribute('aria-valuenow')).toBe('4')
    expect(screen.getByRole('status').textContent).toMatch(/todos los símbolos/i)
    expect(screen.getByText('4/4 símbolos explorados')).toBeTruthy()
  })

  it('closes from outside and preserves exploration across tabs without locking Continuar', async () => {
    openObserve()
    fireEvent.click(hotspot('sol'))
    fireEvent.click(document.querySelector('.observe-sheet-backdrop')!)
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

    fireEvent.click(screen.getByRole('tab', { name: /descubrir/i }))
    expect(screen.getByRole('heading', { name: 'Prueba' })).toBeTruthy()
    fireEvent.click(screen.getByRole('tab', { name: /observar/i }))
    expect(screen.getByText('1/4 símbolos explorados')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /continuar/i }))
    expect(screen.getByRole('tab', { name: /lección/i }).getAttribute('aria-selected')).toBe('true')
    expect(screen.queryByRole('heading', { name: 'Pregunta' })).toBeNull()
  })

  it('consults unpositioned and partially positioned cards without inventing hotspots', async () => {
    const card: Card = {
      ...foolCard,
      observe: [
        { ...symbols[0], additionalInfo: 'Información adicional existente.' },
        { id: 'extra', symbol: 'Otro símbolo', meaning: 'Otro significado' },
      ],
    }
    openObserve(card)
    expect(screen.getAllByRole('button', { name: /perro blanco/i })).toHaveLength(1)
    expect(screen.queryByRole('button', { name: 'Otro símbolo' })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: /consultar otro símbolo/i }))
    expect(within(screen.getByRole('dialog')).getByText('Otro significado')).toBeTruthy()
    await closeWith('Entendido')
    expect(screen.getByText('1/2 símbolos explorados')).toBeTruthy()
    fireEvent.click(hotspot('perro blanco'))
    expect(within(screen.getByRole('dialog')).getByText('Información adicional existente.')).toBeTruthy()
    await closeWith('Entendido')
    expect(screen.getByText('2/2 símbolos explorados')).toBeTruthy()
  })

  it('keeps a card with no coordinates and no symbols usable, and isolates state by card', async () => {
    const noCoordinates = { ...foolCard, id: 'another', observe: [{ symbol: 'Sin coordenadas', meaning: 'Visible en la lista' }] }
    const { rerender } = render(screenFor(noCoordinates))
    fireEvent.click(screen.getByRole('tab', { name: /observar/i }))
    expect(screen.queryByRole('button', { name: 'Sin coordenadas' })).toBeNull()
    expect(screen.getByText('Visible en la lista')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /consultar sin coordenadas/i }))
    await closeWith('Entendido')
    expect(screen.getByText('1/1 símbolos explorados')).toBeTruthy()
    rerender(screenFor(foolCard))
    expect(screen.getByText('0/4 símbolos explorados')).toBeTruthy()
    rerender(screenFor(noCoordinates))
    expect(screen.getByText('1/1 símbolos explorados')).toBeTruthy()

    rerender(screenFor({ ...noCoordinates, observe: [] }))
    expect(screen.getByRole('button', { name: /consultar punto de atención/i })).toBeTruthy()
    expect(within(screen.getByRole('list', { name: /símbolos para consultar/i })).getByText('Explicación de respaldo')).toBeTruthy()
  })
})
