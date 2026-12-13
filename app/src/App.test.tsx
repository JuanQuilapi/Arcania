import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from './App'

beforeEach(() => {
  window.localStorage.clear()
  window.history.replaceState(null, '', '#/')
})

afterEach(cleanup)

function openLessons() {
  fireEvent.click(screen.getByRole('button', { name: /lecciones/i }))
}

function openBasicLesson() {
  openLessons()
  fireEvent.click(screen.getByRole('button', { name: /nivel 1/i }))
}

describe('Menú principal', () => {
  it('abre la lista de lecciones desde el menú', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /aprende tarot/i })).toBeTruthy()
    openLessons()
    expect(screen.getByRole('heading', { name: /^lecciones$/i })).toBeTruthy()
    expect(screen.getByText(/0 de 3 completadas/i)).toBeTruthy()
  })

  it('abre directamente el primer nivel desde su ruta hash', () => {
    window.history.replaceState(null, '', '#/lecciones/fool-basic')
    render(<App />)

    expect(screen.getByRole('heading', { name: /conoce al loco/i })).toBeTruthy()
  })

  it('bloquea un nivel si no se completó el anterior', () => {
    window.history.replaceState(null, '', '#/lecciones/fool-intermediate')
    render(<App />)

    expect(screen.getByRole('heading', { name: /^lecciones$/i })).toBeTruthy()
    const intermediate = screen.getByRole('button', { name: /nivel 2/i }) as HTMLButtonElement
    expect(intermediate.disabled).toBe(true)
  })

  it('vuelve al menú al pulsar la marca desde una lección', () => {
    render(<App />)
    openBasicLesson()

    fireEvent.click(screen.getByRole('link', { name: /arcania/i }))

    expect(screen.getByRole('heading', { name: /aprende tarot/i })).toBeTruthy()
  })

  it('vuelve a la lista de lecciones con el botón de atrás', () => {
    render(<App />)
    openBasicLesson()

    fireEvent.click(screen.getByRole('button', { name: /volver a lecciones/i }))

    expect(screen.getByRole('heading', { name: /^lecciones$/i })).toBeTruthy()
  })
})

describe('Lección del Loco', () => {
  it('inicia un cuestionario con la imagen de la carta y su atribución', () => {
    render(<App />)
    openBasicLesson()

    fireEvent.click(screen.getByRole('button', { name: /^comenzar/i }))

    expect(screen.getByRole('heading', { name: /qué número asigna/i })).toBeTruthy()
    expect(screen.getByRole('img', { name: /el loco.*pamela colman smith/i })).toBeTruthy()
    expect(screen.getByRole('link', { name: /etiqueta de dominio público 1\.0 universal/i })).toBeTruthy()
    expect(screen.getAllByRole('button', { name: /^[a-c]\./i })).toHaveLength(3)
  })

  it('muestra feedback, completa el nivel y desbloquea el siguiente', () => {
    render(<App />)
    openBasicLesson()
    fireEvent.click(screen.getByRole('button', { name: /^comenzar/i }))

    fireEvent.click(screen.getByRole('button', { name: /b\. cero/i }))
    expect(screen.getByRole('status').textContent).toMatch(/correcto/i)
    expect(screen.getByText(/titula esta carta/i)).toBeTruthy()
    expect(screen.getByRole('link', { name: /consultar la fuente original: A\. E\. Waite, La clave pictórica del tarot, parte II/i })).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /siguiente/i }))
    expect(screen.getByText(/pregunta 2 de 5/i)).toBeTruthy()

    for (let index = 1; index < 5; index += 1) {
      fireEvent.click(screen.getAllByRole('button', { name: /^[a-c]\./i })[0])
      fireEvent.click(screen.getByRole('button', { name: /siguiente/i }))
    }

    expect(screen.getByText(/lección completada/i)).toBeTruthy()
    expect(screen.getByRole('button', { name: /siguiente nivel/i })).toBeTruthy()
    expect(window.localStorage.getItem('arcania.lesson-progress.v1')).toContain('fool-basic')

    fireEvent.click(screen.getByRole('button', { name: /repetir lección/i }))
    expect(screen.getByRole('heading', { name: /qué número asigna/i })).toBeTruthy()
    expect(screen.getByText(/pregunta 1 de 5/i)).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /volver a lecciones/i }))
    expect(screen.getByText(/1 de 3 completadas/i)).toBeTruthy()

    const intermediate = screen.getByRole('button', { name: /nivel 2/i }) as HTMLButtonElement
    expect(intermediate.disabled).toBe(false)
    fireEvent.click(intermediate)
    expect(screen.getByRole('heading', { name: /descifra sus símbolos/i })).toBeTruthy()
  })
})
