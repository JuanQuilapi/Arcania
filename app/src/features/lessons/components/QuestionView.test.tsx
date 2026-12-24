import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cardsById } from '../data/cards/cardRegistry'
import { getCelticExercises, getSingleCardExercises } from '../data/exerciseBank'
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

  it('keeps multi-card choices hidden until revealed and explains after selection', () => {
    const multi = getCelticExercises('justice', 2)[0]!
    const view = render(<QuestionView {...props} exercise={multi} selectedChoice={null} />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(multi.question)
    fireEvent.click(screen.getByText('Mostrar opciones'))
    const buttons = screen.getAllByRole('button', { name: /^[a-c]\./i })
    fireEvent.click(buttons[0]!)
    expect(props.onAnswer).toHaveBeenCalledWith(0)
    view.rerender(<QuestionView {...props} exercise={multi} selectedChoice={0} />)
    expect(within(screen.getByRole('list', { name: 'Interpretaciones' })).getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByRole('button', { name: 'Siguiente' })).toBeTruthy()
  })
})
