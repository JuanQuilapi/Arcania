import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cards, cardsById } from '../data'
import { createPracticeState, recordPracticeRound } from '../domain/smartPractice'
import { LessonsScreen } from './LessonsScreen'

afterEach(cleanup)

function openCard(id: string) {
  const card = cardsById[id]!
  const lesson = { id: `${id}-basic`, cardId: id, level: 1, difficulty: 'basic' as const,
    eyebrow: '', title: 'Lección de prueba', intro: '', estimatedMinutes: 5 }
  const onRecord = vi.fn((round) => recordPracticeRound(createPracticeState(), { ...round, now: 1 }))
  render(<LessonsScreen card={card} lesson={lesson} cardsById={cardsById}
    cardLessons={[{ lesson, mastered: false }]} mastered={false}
    practiceState={createPracticeState()} onRecord={onRecord} onOpenLesson={() => {}}
    onHome={() => {}} onBackToGrimoire={() => {}} />)
  return { card, onRecord }
}

describe('Orientación de las cartas', () => {
  it('provides authored reversed meanings for every Major and every symbol', () => {
    expect(cards).toHaveLength(22)
    expect(new Set(cards.map((card) => card.reversed?.summary)).size).toBe(22)
    for (const card of cards) {
      expect(card.reversed?.summary).toBeTruthy()
      expect(card.reversed?.summary).not.toBe(card.discover?.summary)
      expect(card.reversed?.keywords.length).toBeGreaterThanOrEqual(3)
      expect(card.observe?.length).toBeGreaterThan(0)
      for (const symbol of card.observe ?? []) {
        expect(symbol.reversedMeaning).toBeTruthy()
        expect(symbol.reversedMeaning).not.toBe(symbol.meaning)
      }
    }
  })

  it('updates unpositioned symbol interpretations and labels without inventing coordinates', async () => {
    const { card, onRecord } = openCard('hermit')
    fireEvent.click(screen.getByRole('button', { name: 'Invertida' }))
    fireEvent.click(screen.getByRole('tab', { name: /observar/i }))
    const symbol = card.observe!.find((item) => item.id === 'beacon-on-the-height')!
    expect(symbol.position).toBeUndefined()
    const button = screen.getByRole('button', { name: /consultar faro en la eminencia, carta invertida/i })
    fireEvent.click(button)
    expect(within(screen.getByRole('dialog')).getByText(symbol.reversedMeaning!)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /cerrar significado/i }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    fireEvent.click(screen.getByRole('tab', { name: /lección/i }))
    expect(screen.queryByRole('button', { name: 'Invertida' })).toBeNull()
    fireEvent.click(screen.getByRole('tab', { name: /descubrir/i }))
    expect(screen.getByRole('button', { name: 'Invertida' }).getAttribute('aria-pressed')).toBe('true')
    expect(onRecord).not.toHaveBeenCalled()
  })

  it('flips artwork and meanings, retains orientation across tabs and does not record progress', () => {
    const { card, onRecord } = openCard('fool')
    const upright = screen.getByRole('button', { name: 'Al derecho' })
    const reversed = screen.getByRole('button', { name: 'Invertida' })
    expect(upright.getAttribute('aria-pressed')).toBe('true')
    fireEvent.click(reversed)
    expect(reversed.getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByText(card.reversed!.summary)).toBeTruthy()
    expect(screen.getByRole('img', { name: /el loco.*invertida/i })).toBeTruthy()
    fireEvent.click(screen.getByRole('tab', { name: /observar/i }))
    const dog = screen.getByRole('button', { name: /perro blanco.*invertida/i })
    expect(dog.style.left).toBe('20%')
    expect(dog.style.top).toBe('28.5%')
    dog.focus()
    fireEvent.click(dog)
    const dialog = screen.getByRole('dialog', { name: 'Perro blanco' })
    expect(within(dialog).getByText(card.observe![0]!.reversedMeaning!)).toBeTruthy()
    fireEvent.click(within(dialog).getByRole('button', { name: /cerrar/i }))
    fireEvent.click(screen.getByRole('tab', { name: /descubrir/i }))
    expect(screen.getByRole('button', { name: 'Invertida' }).getAttribute('aria-pressed')).toBe('true')
    fireEvent.click(screen.getByRole('button', { name: 'Al derecho' }))
    expect(screen.getByText(card.discover!.summary)).toBeTruthy()
    expect(onRecord).not.toHaveBeenCalled()
  })
})
