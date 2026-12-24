import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cardsById, lessons } from '../data'
import { createPracticeState, recordPracticeRound } from '../domain/smartPractice'
import { LessonsScreen } from './LessonsScreen'
import { GrimoirePage } from '../../../shared/components/GrimoirePage'

afterEach(cleanup)

const lesson = lessons.find((item) => item.id === 'fool-basic')!
const card = cardsById[lesson.cardId]!
const cardLessons = lessons.filter((item) => item.cardId === card.id).map((item) => ({
  lesson: item, unlocked: item.level === 1, mastered: false,
}))

function renderLesson() {
  const onBack = vi.fn()
  const onHome = vi.fn()
  const onOpenLesson = vi.fn()
  render(<LessonsScreen lesson={lesson} card={card} cardsById={cardsById}
    cardLessons={cardLessons} mastered={false} practiceState={createPracticeState()}
    onRecord={(round) => recordPracticeRound(createPracticeState(), { ...round, now: 1 })}
    onBackToGrimoire={onBack} onHome={onHome} onOpenLesson={onOpenLesson} />)
  return { onBack, onHome, onOpenLesson }
}

describe('LessonsScreen', () => {
  it('supports keyboard tabs and keeps locked levels unavailable', () => {
    const { onOpenLesson } = renderLesson()
    fireEvent.keyDown(screen.getByRole('tab', { name: /descubrir/i }), { key: 'ArrowRight' })
    expect(screen.getByRole('heading', { name: /explora sus símbolos/i })).toBeTruthy()
    expect((screen.getByRole('button', { name: /nivel 2/i }) as HTMLButtonElement).disabled).toBe(true)
    fireEvent.click(screen.getByRole('button', { name: /nivel 2/i }))
    expect(onOpenLesson).not.toHaveBeenCalled()
  })

  it('keeps navigation and attribution accessible', () => {
    const { onBack, onHome } = renderLesson()
    expect(screen.getByRole('link', { name: card.image.creator }).getAttribute('href')).toBe(card.image.sourceUrl)
    fireEvent.click(screen.getByRole('link', { name: /arcania/i }))
    fireEvent.click(screen.getByRole('button', { name: /volver al grimorio/i }))
    expect(onHome).toHaveBeenCalledOnce()
    expect(onBack).toHaveBeenCalledOnce()
  })
})

describe('GrimoirePage', () => {
  it('renders decorative segments without hiding content', () => {
    const { container } = render(<GrimoirePage><p>Contenido extensible</p></GrimoirePage>)
    expect(container.querySelectorAll('.grimoire-page-background svg')).toHaveLength(3)
    expect(container.querySelector('.grimoire-page-content')?.textContent).toBe('Contenido extensible')
    expect(container.querySelector('.grimoire-page-background')?.getAttribute('aria-hidden')).toBe('true')
  })
})
