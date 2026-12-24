import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cardsById } from '../data/cards/cardRegistry'
import { getCelticExercises, getLessonExerciseBank, getSingleCardExercises } from '../data/exerciseBank'
import { QuestionView } from './QuestionView'

afterEach(cleanup)

const exercise = getSingleCardExercises('chariot')[13]!
const props = {
  card: cardsById.chariot!,
  cardsById,
  questionIndex: 0,
  roundLabel: 'Práctica',
  onAnswer: vi.fn(),
  onNext: vi.fn(),
}

describe('QuestionView', () => {
  it('renders the actual reversed artwork and an explicit orientation in single and temporal readings', () => {
    const single = getLessonExerciseBank('chariot', 'basic').find((item) => item.orientation === 'reversed')!
    const view = render(<QuestionView {...props} exercise={single} selectedChoice={null} />)
    expect(screen.getByRole('img', { name: /El Carro.*invertida/ })).toBeTruthy()
    expect(screen.getByText('Invertida')).toBeTruthy()
    const temporal = getLessonExerciseBank('chariot', 'intermediate').find((item) => item.orientation === 'reversed')!
    view.rerender(<QuestionView {...props} exercise={temporal} selectedChoice={null} />)
    const positions = within(screen.getByRole('region', { name: 'Tirada temporal' })).getAllByRole('listitem')
    expect(positions).toHaveLength(3)
    expect(positions.filter((item) => within(item).queryByText('Invertida'))).toHaveLength(1)
    expect(positions.filter((item) => within(item).queryByText('Al derecho'))).toHaveLength(2)
    expect(positions.every((item) => item.querySelector('img'))).toBe(true)
    expect(positions.find((item) => within(item).queryByText('Invertida'))?.querySelector('img')?.dataset.orientation).toBe('reversed')
    expect(screen.queryByRole('status')).toBeNull()
  })

  it('renders the local artwork for all ten Celtic positions', () => {
    const celtic = getCelticExercises('justice', 2)[0]!
    render(<QuestionView {...props} exercise={celtic} selectedChoice={null} />)
    const positions = within(screen.getByRole('region', { name: 'Cruz Celta' })).getAllByRole('listitem')
    expect(positions).toHaveLength(10)
    positions.forEach((position, index) => {
      const card = celtic.cards[index]!
      const image = position.querySelector('img')
      expect(image?.getAttribute('src')).toBe(cardsById[card.cardId]!.image.localPath)
      expect(image?.dataset.orientation).toBe(card.orientation ?? 'upright')
      expect(position.textContent).toContain(cardsById[card.cardId]!.name)
    })
  })

  it('separates context and question without exposing feedback before selection', () => {
    render(<QuestionView {...props} exercise={exercise} selectedChoice={null} />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(exercise.question)
    expect(screen.getByText(exercise.context)).toBeTruthy()
    expect(screen.queryByRole('status')).toBeNull()
    for (const choice of exercise.choices) expect(screen.queryByText(choice.rationale!)).toBeNull()
  })

  it.each([true, false])('shows all rationales in displayed order after correct=%s', (correct) => {
    const reordered = { ...exercise, choices: [...exercise.choices].reverse() }
    const selected = reordered.choices.findIndex((choice) => choice.correct === correct)
    const view = render(<QuestionView {...props} exercise={reordered} selectedChoice={null} />)
    view.rerender(<QuestionView {...props} exercise={reordered} selectedChoice={selected} />)
    const status = screen.getByRole('status')
    expect(status.textContent).toMatch(correct ? /correcto/i : /no exactamente/i)
    const list = within(screen.getByRole('region', { name: 'Revisión de respuestas' })).getByRole('list', { name: 'Interpretaciones' })
    within(list).getAllByRole('listitem').forEach((item, index) => {
      expect(item.textContent).toContain(String.fromCharCode(65 + index))
      expect(item.textContent).toContain(reordered.choices[index]!.rationale)
      if (index === selected) expect(item.textContent).toMatch(/tu respuesta/i)
      if (reordered.choices[index]!.correct) expect(item.textContent).toMatch(/correcta/i)
    })
    view.rerender(<QuestionView {...props} exercise={getSingleCardExercises('fool')[0]!} selectedChoice={null} />)
    expect(screen.queryByRole('status')).toBeNull()
    expect(screen.queryByText(reordered.choices[selected]!.rationale!)).toBeNull()
  })

  it('moves focus to the verdict after answering and to the next question when advancing', () => {
    const view = render(<QuestionView {...props} exercise={exercise} selectedChoice={null} />)
    view.rerender(<QuestionView {...props} exercise={exercise} selectedChoice={0} />)
    expect(document.activeElement).toBe(screen.getByRole('status'))
    view.rerender(<QuestionView {...props} exercise={getSingleCardExercises('fool')[0]!} selectedChoice={null} />)
    expect(document.activeElement).toBe(screen.getByRole('region', { name: 'Ronda de práctica' }))
  })

  it('scrolls hidden feedback without animation when reduced motion is requested', () => {
    const scroll = vi.fn()
    const original = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollIntoView')
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', { configurable: true, value: scroll })
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: true })))
    const bounds = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
      top: window.innerHeight + 10, bottom: window.innerHeight + 30,
    } as DOMRect)
    try {
      const view = render(<QuestionView {...props} exercise={exercise} selectedChoice={null} />)
      view.rerender(<QuestionView {...props} exercise={exercise} selectedChoice={0} />)
      expect(scroll).toHaveBeenCalledWith({ block: 'start', behavior: 'auto' })
    } finally {
      bounds.mockRestore()
      vi.unstubAllGlobals()
      if (original) Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', original)
      else Reflect.deleteProperty(HTMLElement.prototype, 'scrollIntoView')
    }
  })

  it('opens choices for each multi-card question and allows closing and reopening', () => {
    const multi = getCelticExercises('justice', 2)[0]!
    const view = render(<QuestionView {...props} exercise={multi} selectedChoice={null} />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(multi.question)
    const summary = screen.getByText('Mostrar opciones')
    const disclosure = summary.closest('details')!
    expect(disclosure.open).toBe(true)
    fireEvent.click(summary)
    expect(disclosure.open).toBe(false)
    fireEvent.click(summary)
    expect(disclosure.open).toBe(true)
    const buttons = screen.getAllByRole('button', { name: /^[a-c]\./i })
    fireEvent.click(buttons[0]!)
    expect(props.onAnswer).toHaveBeenCalledWith(0)
    view.rerender(<QuestionView {...props} exercise={multi} selectedChoice={0} />)
    expect(within(screen.getByRole('list', { name: 'Interpretaciones' })).getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByRole('button', { name: 'Siguiente' })).toBeTruthy()
    fireEvent.click(summary)
    const temporal = getLessonExerciseBank('chariot', 'intermediate')[0]!
    view.rerender(<QuestionView {...props} exercise={temporal} selectedChoice={null} />)
    expect(screen.getByText('Mostrar opciones').closest('details')?.open).toBe(true)
  })
})
