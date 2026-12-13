import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from './App'

beforeEach(() => {
  window.history.replaceState(null, '', '#/')
})

afterEach(cleanup)

function openLessonsGrid() {
  fireEvent.click(screen.getByRole('button', { name: /lecciones/i }))
}

function openFoolLesson() {
  openLessonsGrid()
  fireEvent.click(screen.getByRole('button', { name: /abrir el loco/i }))
}

describe('Menú principal', () => {
  it('es la pantalla inicial y abre la grilla de cartas del tomo', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /aprende tarot/i })).toBeTruthy()
    openLessonsGrid()
    expect(screen.getByRole('heading', { name: /arcanos mayores/i })).toBeTruthy()
    expect(screen.getByRole('img', { name: /el loco.*pamela colman smith/i })).toBeTruthy()
  })

  it('abre directamente una lección desde su ruta hash', () => {
    window.history.replaceState(null, '', '#/lecciones/fool-intro')
    render(<App />)

    expect(screen.getByRole('heading', { name: /conoce al loco/i })).toBeTruthy()
  })

  it('abre directamente un tomo desde su ruta hash', () => {
    window.history.replaceState(null, '', '#/tomos/major-arcana')
    render(<App />)

    expect(screen.getByRole('heading', { name: /arcanos mayores/i })).toBeTruthy()
  })

  it('vuelve al menú al pulsar la marca desde la grilla', () => {
    render(<App />)
    openLessonsGrid()

    fireEvent.click(screen.getByRole('link', { name: /arcania/i }))

    expect(screen.getByRole('heading', { name: /aprende tarot/i })).toBeTruthy()
  })
})

describe('Lección del Loco', () => {
  it('inicia un cuestionario con la imagen de la carta y su atribución', () => {
    render(<App />)
    openFoolLesson()

    fireEvent.click(screen.getByRole('button', { name: /^comenzar/i }))

    expect(screen.getByRole('heading', { name: /el loco/i })).toBeTruthy()
    expect(screen.getByRole('img', { name: /el loco.*pamela colman smith/i })).toBeTruthy()
    expect(screen.getByRole('link', { name: /etiqueta de dominio público 1\.0 universal/i })).toBeTruthy()
    expect(screen.getAllByRole('button', { name: /^[a-c]\./i })).toHaveLength(3)
  })

  it('ofrece comentarios con fuentes, avanza por la lección y permite reiniciarla', () => {
    render(<App />)
    openFoolLesson()
    fireEvent.click(screen.getByRole('button', { name: /^comenzar/i }))

    fireEvent.click(screen.getByRole('button', { name: /a\. un viaje hacia lo desconocido/i }))
    expect(screen.getByRole('status').textContent).toMatch(/correcto/i)
    expect(screen.getByText(/espíritu en busca de experiencia/i)).toBeTruthy()
    expect(
      screen.getByRole('link', {
        name: /consultar la fuente original: A\. E\. Waite, La clave pictórica del tarot, parte II/i,
      }),
    ).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /siguiente/i }))
    expect(screen.getByText(/pregunta 2 de 5/i)).toBeTruthy()

    for (let index = 1; index < 5; index += 1) {
      fireEvent.click(screen.getAllByRole('button', { name: /^[a-c]\./i })[0])
      fireEvent.click(screen.getByRole('button', { name: /siguiente/i }))
    }

    expect(screen.getByText(/lección completada/i)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /volver a empezar/i }))
    expect(screen.getByRole('heading', { name: /el loco/i })).toBeTruthy()
    expect(screen.getByText(/pregunta 1 de 5/i)).toBeTruthy()
  })
})
