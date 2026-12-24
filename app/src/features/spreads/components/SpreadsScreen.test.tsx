import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cardsById } from '../../lessons'
import { spreadTutorials } from '../data/tutorials'
import { SpreadsScreen } from './SpreadsScreen'

afterEach(cleanup)

function renderScreen(onHome = vi.fn()) {
  return {
    ...render(<SpreadsScreen tutorials={spreadTutorials} cardsById={cardsById} onHome={onHome} />),
    onHome,
  }
}

describe('SpreadsScreen', () => {
  it('shows the single-card tutorial with position, card message and curated reading in the dialog', () => {
    renderScreen()

    expect(screen.getByRole('heading', { name: 'Tiradas' })).toBeTruthy()
    expect(screen.getByRole('tab', { name: 'Una carta' }).getAttribute('aria-selected')).toBe('true')
    expect(screen.getByRole('heading', { name: 'La tirada de una carta' })).toBeTruthy()
    expect(screen.getByText(/¿Qué paso puedo dar hoy para empezar un proyecto creativo\?/)).toBeTruthy()
    expect(screen.getByText('Cómo funciona')).toBeTruthy()

    const cardButton = screen.getByRole('button', {
      name: /consultar carta 1: mensaje de la tirada, el loco/i,
    })
    fireEvent.click(cardButton)

    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByRole('heading', { name: 'El Loco' })).toBeTruthy()
    expect(within(dialog).getByText('La posición: Mensaje de la tirada')).toBeTruthy()
    expect(within(dialog).getByText('Mensaje de la carta')).toBeTruthy()
    expect(within(dialog).getByText('Lectura')).toBeTruthy()
    expect(within(dialog).getByText(/El Loco propone empezar con curiosidad/i)).toBeTruthy()
    expect(document.activeElement).toBe(
      within(dialog).getByRole('button', { name: 'Cerrar detalle de carta' }),
    )

    fireEvent.keyDown(document, { key: 'Escape' })

    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.activeElement).toBe(cardButton)
  })

  it('switches tutorials and exposes position, card message and reading for temporal and Celtic examples', () => {
    renderScreen()

    fireEvent.click(screen.getByRole('tab', { name: 'Temporal' }))
    expect(screen.getByRole('heading', { name: 'La tirada temporal' })).toBeTruthy()
    expect(screen.getByText(/¿Cómo puedo orientar mi búsqueda de un nuevo empleo\?/)).toBeTruthy()
    expect(screen.getAllByRole('button', { name: /^Consultar carta/ })).toHaveLength(3)

    fireEvent.click(screen.getByRole('button', { name: /consultar carta 2: presente, el mago/i }))
    let dialog = screen.getByRole('dialog')
    expect(within(dialog).getByText('La posición: Presente')).toBeTruthy()
    expect(within(dialog).getByText('Mensaje de la carta')).toBeTruthy()
    expect(within(dialog).getByText('Lectura')).toBeTruthy()
    expect(within(dialog).getByText(/Hoy cuentas con habilidades, experiencia y recursos concretos/i)).toBeTruthy()
    fireEvent.click(within(dialog).getByRole('button', { name: 'Cerrar detalle de carta' }))

    fireEvent.click(screen.getByRole('tab', { name: 'Cruz Celta' }))
    expect(screen.getByRole('heading', { name: 'La Cruz Celta' })).toBeTruthy()
    expect(screen.getByText(/¿Qué necesito considerar para dejar mi empleo actual/i)).toBeTruthy()
    expect(screen.getAllByRole('button', { name: /^Consultar carta/ })).toHaveLength(10)
    expect(screen.getByText(/La lectura pide revisar números, contratos y límites/i)).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /consultar carta 2: desafío, el emperador/i }))
    dialog = screen.getByRole('dialog')
    expect(within(dialog).getByText('La posición: Desafío')).toBeTruthy()
    expect(within(dialog).getByText('Mensaje de la carta')).toBeTruthy()
    expect(within(dialog).getByText(/La estabilidad y la estructura del empleo actual pesan/i)).toBeTruthy()
    fireEvent.click(within(dialog).getByRole('button', { name: 'Cerrar detalle de carta' }))

    expect(screen.getByText('Fuentes y criterio de lectura')).toBeTruthy()
  })

  it('explores the three curated example questions with full reading and returns to the tutorial', () => {
    renderScreen()

    fireEvent.click(screen.getByRole('button', { name: /ver las 3 preguntas de ejemplo/i }))
    expect(screen.getByRole('heading', { name: 'Tres preguntas de ejemplo' })).toBeTruthy()

    const first = screen.getByRole('radio', {
      name: /¿Qué paso puedo dar hoy para empezar un proyecto creativo\?/,
    })
    const second = screen.getByRole('radio', {
      name: /¿Qué necesito atender para ordenar mi rutina de estudio\?/,
    })
    expect((first as HTMLInputElement).checked).toBe(true)
    expect(screen.getByText('Pregunta seleccionada')).toBeTruthy()

    fireEvent.click(second)
    expect((second as HTMLInputElement).checked).toBe(true)
    expect(screen.getByText(/Una persona quiere estudiar con regularidad/i)).toBeTruthy()

    const cardButton = screen.getByRole('button', {
      name: /consultar carta 1: mensaje de la tirada, el ermitaño/i,
    })
    fireEvent.click(cardButton)

    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByText('La posición: Mensaje de la tirada')).toBeTruthy()
    expect(within(dialog).getByText('Mensaje de la carta')).toBeTruthy()
    expect(within(dialog).getByText('Lectura')).toBeTruthy()
    expect(within(dialog).getByText(/El Ermitaño sugiere revisar qué experiencia previa/i)).toBeTruthy()
    fireEvent.click(within(dialog).getByRole('button', { name: 'Cerrar detalle de carta' }))

    fireEvent.click(screen.getByRole('button', { name: 'Volver al tutorial' }))
    expect(screen.getByRole('heading', { name: 'La tirada de una carta' })).toBeTruthy()
  })

  it('offers three examples for each spread and resets the selection when changing tabs', () => {
    renderScreen()

    fireEvent.click(screen.getByRole('tab', { name: 'Temporal' }))
    fireEvent.click(screen.getByRole('button', { name: /ver las 3 preguntas de ejemplo/i }))
    expect(screen.getAllByRole('radio')).toHaveLength(3)
    expect(screen.getAllByRole('button', { name: /^Consultar carta/ })).toHaveLength(3)

    fireEvent.click(screen.getByRole('radio', {
      name: /¿Cómo puedo cuidar la confianza en un proyecto que recién empieza\?/,
    }))
    expect(screen.getByText(/El proyecto nació de una apertura/i)).toBeTruthy()

    fireEvent.click(screen.getByRole('tab', { name: 'Cruz Celta' }))
    expect(screen.getByRole('heading', { name: 'La Cruz Celta' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /ver las 3 preguntas de ejemplo/i }))
    expect(screen.getAllByRole('radio')).toHaveLength(3)
    expect(screen.getAllByRole('button', { name: /^Consultar carta/ })).toHaveLength(10)
    expect((screen.getByRole('radio', {
      name: /¿Qué necesito considerar para dejar mi empleo actual/i,
    }) as HTMLInputElement).checked).toBe(true)

    fireEvent.click(screen.getByRole('radio', {
      name: /¿Cómo puedo encarar un cambio de ciudad con más claridad\?/,
    }))
    expect(screen.getByText(/La situación se abre a un comienzo/i)).toBeTruthy()
    expect(screen.getByRole('button', { name: /consultar carta 1: situación central, el loco/i })).toBeTruthy()
  })

  it('navigates back to the menu', () => {
    const { onHome } = renderScreen()

    fireEvent.click(screen.getByRole('button', { name: 'Volver al menú' }))

    expect(onHome).toHaveBeenCalledOnce()
  })
})
