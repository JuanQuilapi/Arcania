import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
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
  fireEvent.click(screen.getByRole('button', { name: /abrir el loco nivel 1/i }))
}

function beginBasicLessonQuiz() {
  openBasicLesson()
  fireEvent.click(screen.getByRole('tab', { name: /lección/i }))
  fireEvent.click(screen.getByRole('button', { name: /continuar/i }))
}

describe('Menú principal', () => {
  it('abre la grilla del tomo con todas las cartas, sus datos y estrellas', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /aprende tarot/i })).toBeTruthy()
    openLessons()
    expect(screen.getByRole('heading', { name: /arcanos mayores/i })).toBeTruthy()
    expect(screen.getByRole('button', { name: /abrir el loco nivel 1/i })).toBeTruthy()
    expect(screen.getByRole('button', { name: /abrir el mago nivel 1/i })).toBeTruthy()
    const magician = screen.getByRole('button', { name: /abrir el mago nivel 1/i })
    expect(within(magician).getByText(/el mago/i)).toBeTruthy()
    expect(within(magician).getByText(/arcano 1/i)).toBeTruthy()
    expect(screen.getByRole('img', { name: /progreso de el loco: 0 de 3 estrellas/i })).toBeTruthy()
    expect(screen.getByRole('img', { name: /progreso de el mago: 0 de 3 estrellas/i })).toBeTruthy()
  })

  it('abre directamente el primer nivel desde su ruta hash', () => {
    window.history.replaceState(null, '', '#/lecciones/fool-basic')
    render(<App />)

    expect(screen.getByRole('heading', { name: /conoce al loco/i })).toBeTruthy()
  })

  it('si una lección está bloqueada, vuelve a la grilla del tomo', () => {
    window.history.replaceState(null, '', '#/lecciones/fool-intermediate')
    render(<App />)

    expect(screen.getByRole('heading', { name: /arcanos mayores/i })).toBeTruthy()
    expect(screen.queryByRole('button', { name: /abrir el loco nivel 2/i })).toBeNull()
  })

  it('abre directamente un tomo desde su ruta hash', () => {
    window.history.replaceState(null, '', '#/tomos/major-arcana')
    render(<App />)

    expect(screen.getByRole('heading', { name: /arcanos mayores/i })).toBeTruthy()
  })

  it('vuelve al menú al pulsar la marca desde una lección', () => {
    render(<App />)
    openBasicLesson()

    fireEvent.click(screen.getByRole('link', { name: /arcania/i }))

    expect(screen.getByRole('heading', { name: /aprende tarot/i })).toBeTruthy()
  })

  it('vuelve a la grilla del tomo con el botón de atrás', () => {
    render(<App />)
    openBasicLesson()

    fireEvent.click(screen.getByRole('button', { name: /volver a lecciones/i }))

    expect(screen.getByRole('heading', { name: /arcanos mayores/i })).toBeTruthy()
  })
})

describe('Lección del Loco', () => {
  it('inicia un cuestionario con la imagen de la carta y su atribución', () => {
    render(<App />)
    beginBasicLessonQuiz()

    expect(screen.getByRole('heading', { name: /qué número asigna/i })).toBeTruthy()
    expect(screen.getByRole('img', { name: /el loco.*pamela colman smith/i })).toBeTruthy()
    expect(screen.getByRole('link', { name: /etiqueta de dominio público 1\.0 universal/i })).toBeTruthy()
    expect(screen.getAllByRole('button', { name: /^[a-c]\./i })).toHaveLength(3)
  })

  it('muestra las secciones Descubrir y Observar de cada carta', () => {
    render(<App />)
    openLessons()

    fireEvent.click(screen.getByRole('button', { name: /abrir el mago nivel 1/i }))

    expect(screen.getByText(/voluntad consciente/i)).toBeTruthy()
    expect(screen.getByRole('list', { name: /palabras clave/i }).textContent).toMatch(/manifestación/i)

    fireEvent.click(screen.getByRole('tab', { name: /observar/i }))

    expect(screen.getByRole('heading', { name: /símbolos observables/i })).toBeTruthy()
    expect(screen.getByText(/vara alzada/i)).toBeTruthy()
  })

  it('permite completar una carta de un solo nivel y le otorga tres estrellas', () => {
    render(<App />)
    openLessons()

    fireEvent.click(screen.getByRole('button', { name: /abrir el mago nivel 1/i }))
    fireEvent.click(screen.getByRole('tab', { name: /lección/i }))
    fireEvent.click(screen.getByRole('button', { name: /continuar/i }))

    for (let index = 0; index < 5; index += 1) {
      fireEvent.click(screen.getAllByRole('button', { name: /^[a-c]\./i })[0])
      fireEvent.click(screen.getByRole('button', { name: /siguiente/i }))
    }

    expect(screen.getByText(/lección completada/i)).toBeTruthy()

    const backButtons = screen.getAllByRole('button', { name: /volver a lecciones/i })
    fireEvent.click(backButtons[backButtons.length - 1])

    expect(screen.getByRole('img', { name: /progreso de el mago: 3 de 3 estrellas/i })).toBeTruthy()
    expect(window.localStorage.getItem('arcania.lesson-progress.v1')).toContain('magician-basic')
  })

  it('muestra feedback, completa el nivel y desbloquea el siguiente en la grilla', () => {
    render(<App />)
    beginBasicLessonQuiz()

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
    expect(screen.getByRole('heading', { name: /arcanos mayores/i })).toBeTruthy()
    expect(screen.getByRole('img', { name: /progreso de el loco: 1 de 3 estrellas/i })).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /abrir el loco nivel 2/i }))
    expect(screen.getByRole('heading', { name: /descifra sus símbolos/i })).toBeTruthy()
  })
})
