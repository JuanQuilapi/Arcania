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

  it('opens position and card message details for single and temporal cards without revealing the interpretation', () => {
    const view = render(<QuestionView {...props} exercise={exercise} selectedChoice={null} />)
    const singleTrigger = screen.getByRole('button', { name: /consultar carta: mensaje de la tirada, el carro/i })
    fireEvent.click(singleTrigger)

    let dialog = screen.getByRole('dialog')
    expect(within(dialog).getByText('La posición: Mensaje de la tirada')).toBeTruthy()
    expect(within(dialog).getByText('Mensaje de la carta')).toBeTruthy()
    expect(dialog.textContent).toContain(cardsById.chariot!.discover!.summary)
    expect(within(dialog).queryByText('Lectura')).toBeNull()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.activeElement).toBe(singleTrigger)

    const temporal = getLessonExerciseBank('chariot', 'intermediate')[0]!
    view.rerender(<QuestionView {...props} exercise={temporal} selectedChoice={null} />)
    const spread = screen.getByRole('region', { name: 'Tirada temporal' })
    const triggers = within(spread).getAllByRole('button', { name: /^Consultar carta/ })
    expect(triggers).toHaveLength(3)
    fireEvent.click(triggers[0]!)

    dialog = screen.getByRole('dialog')
    expect(within(dialog).getByText('La posición: Pasado')).toBeTruthy()
    expect(within(dialog).getByText('Mensaje de la carta')).toBeTruthy()
    expect(dialog.querySelector('img')?.getAttribute('src')).toContain('/images/major-arcana/')
    expect(within(dialog).queryByText('Lectura')).toBeNull()
    fireEvent.click(within(dialog).getByRole('button', { name: 'Cerrar detalle de carta' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(props.onAnswer).not.toHaveBeenCalled()
  })

  it('opens the matching Celtic card and position details, restoring focus without changing answers', () => {
    const celtic = getCelticExercises('justice', 2)[0]!
    const reordered = { ...celtic, cards: [...celtic.cards].reverse() }
    const view = render(<QuestionView {...props} exercise={reordered} selectedChoice={null} />)
    const spread = screen.getByRole('region', { name: 'Cruz Celta' })
    const diagram = spread.querySelector<HTMLElement>('.celtic-diagram')!
    const triggers = within(diagram).getAllByRole('button')
    expect(triggers).toHaveLength(10)
    expect(spread.textContent).toContain('Toca una carta para verla en grande y entender su posición.')
    const meanings = [
      'Muestra qué está pasando ahora. Es el punto de partida para interpretar las demás cartas.',
      'Muestra qué dificulta avanzar o qué tensión hay que resolver. Se lee junto con la carta central.',
      'Revela qué sostiene la situación, aunque la persona todavía no sea consciente de ello.',
      'Indica qué experiencia anterior sigue influyendo en el presente.',
      'Muestra qué quiere conseguir la persona, aunque el resultado pueda ser distinto.',
      'Señala qué podría ocurrir a continuación. Es un paso cercano, no el desenlace.',
      'Muestra cómo afronta la persona lo que ocurre y qué actitud adopta.',
      'Señala cómo influyen otras personas o las circunstancias externas.',
      'Muestra lo que la persona desea o teme que ocurra y cómo eso puede afectar su mirada.',
      'Indica hacia dónde podría ir la situación si se mantiene el rumbo actual. No es un destino fijo.',
    ]
    triggers.forEach((trigger, index) => {
      const position = index + 1
      const entry = celtic.cards.find((card) => card.position === position)!
      const card = cardsById[entry.cardId]!
      expect(trigger.dataset.position).toBe(String(position))
      expect(trigger.getAttribute('aria-label')).toContain(`Consultar carta ${position}:`)
      expect(trigger.getAttribute('aria-label')).toContain(card.name)
      expect(trigger.querySelector('img')?.getAttribute('src')).toBe(card.image.localPath)
      expect(trigger.querySelector('img')?.dataset.orientation).toBe(entry.orientation ?? 'upright')
      expect(trigger.getAttribute('data-target')).toBe(position === celtic.targetPosition ? 'true' : null)
      expect(trigger.getAttribute('data-linked')).toBe(celtic.linkedPositions.includes(position) && position !== celtic.targetPosition ? 'true' : null)
      trigger.focus()
      fireEvent.click(trigger)
      const dialog = screen.getByRole('dialog')
      expect(dialog.textContent).toContain(card.name)
      expect(dialog.textContent).toContain(`${position}.`)
      expect(within(dialog).getByText(meanings[index]!)).toBeTruthy()
      expect(dialog.querySelector('img')?.getAttribute('src')).toBe(card.image.localPath)
      expect(document.activeElement).toBe(within(dialog).getByRole('button', { name: /cerrar/i }))
      if (position === 1) {
        fireEvent.keyDown(document, { key: 'Tab' })
        expect(document.activeElement).toBe(within(dialog).getByRole('button', { name: /cerrar/i }))
        fireEvent.keyDown(document, { key: 'Escape' })
      } else fireEvent.click(within(dialog).getByRole('button', { name: /cerrar/i }))
      expect(screen.queryByRole('dialog')).toBeNull()
      expect(document.activeElement).toBe(trigger)
    })
    expect(props.onAnswer).not.toHaveBeenCalled()
    fireEvent.click(triggers[0]!)
    view.rerender(<QuestionView {...props} exercise={getSingleCardExercises('fool')[0]!} selectedChoice={null} />)
    expect(screen.queryByRole('dialog')).toBeNull()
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
