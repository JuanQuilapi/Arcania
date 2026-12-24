import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

beforeEach(() => {
  window.localStorage.clear()
  window.history.replaceState(null, '', '#/')
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function renderAt(hash: string) {
  window.history.replaceState(null, '', hash)
  render(<App />)
}

function openBasicLesson() {
  renderAt('#/lecciones/fool-basic')
}

function beginBasicLessonQuiz() {
  openBasicLesson()
  fireEvent.click(screen.getByRole('tab', { name: /lección/i }))
  fireEvent.click(screen.getByRole('button', { name: /continuar/i }))
}

describe('Menú principal', () => {
  it('abre Mi Grimorio desde el menú principal', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /aprende tarot/i })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /abrir mi grimorio/i }))

    expect(screen.getByRole('heading', { name: /mi grimorio/i })).toBeTruthy()
    expect(screen.getByText(/página 1 de \d+/i)).toBeTruthy()
    expect(screen.getAllByRole('button', { name: /^revelar/i })).toHaveLength(12)

    fireEvent.click(screen.getByRole('button', { name: /revelar el loco$/i }))
    expect(screen.getByRole('button', { name: /abrir lección de el loco/i })).toBeTruthy()
    expect(screen.queryByRole('button', { name: /ocultar/i })).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: /abrir lección de el loco/i }))
    expect(screen.getByRole('heading', { name: /reconoce el comienzo/i })).toBeTruthy()
  })

  it('abre directamente el primer nivel desde su ruta hash', () => {
    renderAt('#/lecciones/fool-basic')

    expect(screen.getByRole('heading', { name: /reconoce el comienzo/i })).toBeTruthy()
  })

  it('si una lección está bloqueada, vuelve al grimorio', () => {
    renderAt('#/lecciones/fool-intermediate')

    expect(screen.getByRole('heading', { name: /mi grimorio/i })).toBeTruthy()
    expect(screen.getByText(/página 1 de \d+/i)).toBeTruthy()
  })

  it('abre directamente el grimorio desde su ruta hash', () => {
    renderAt('#/grimorio')

    expect(screen.getByRole('heading', { name: /mi grimorio/i })).toBeTruthy()
    expect(screen.getByText(/página 1 de \d+/i)).toBeTruthy()
  })

  it('conserva una carta descubierta al navegar y volver a abrir el grimorio', () => {
    renderAt('#/grimorio')
    fireEvent.click(screen.getByRole('button', { name: /revelar el loco$/i }))
    fireEvent.click(screen.getByRole('button', { name: /volver al menú/i }))
    fireEvent.click(screen.getByRole('button', { name: /abrir mi grimorio/i }))

    expect(screen.getByRole('button', { name: /abrir lección de el loco/i })).toBeTruthy()
  })

  it('restaura cartas descubiertas tras montar de nuevo la aplicación', () => {
    const { unmount } = render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /abrir mi grimorio/i }))
    fireEvent.click(screen.getByRole('button', { name: /revelar el loco$/i }))
    unmount()

    renderAt('#/grimorio')

    expect(screen.getByRole('button', { name: /abrir lección de el loco/i })).toBeTruthy()
  })

  it('restaura como descubiertas las cartas con progreso v1 guardado', () => {
    window.localStorage.setItem('arcania.lesson-progress.v1', JSON.stringify(['fool-basic']))
    renderAt('#/grimorio')

    expect(screen.getByRole('button', { name: /abrir lección de el loco/i })).toBeTruthy()
    expect(window.localStorage.getItem('arcania.lesson-progress.v1')).toContain('fool-basic')
  })

  it('mantiene el descubrimiento en memoria si el navegador bloquea el almacenamiento', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('storage blocked')
    })
    renderAt('#/grimorio')
    fireEvent.click(screen.getByRole('button', { name: /revelar el loco$/i }))
    fireEvent.click(screen.getByRole('button', { name: /volver al menú/i }))
    fireEvent.click(screen.getByRole('button', { name: /abrir mi grimorio/i }))

    expect(screen.getByRole('button', { name: /abrir lección de el loco/i })).toBeTruthy()
  })

  it('vuelve al menú al pulsar la marca desde una lección', () => {
    openBasicLesson()

    fireEvent.click(screen.getByRole('link', { name: /arcania/i }))

    expect(screen.getByRole('heading', { name: /aprende tarot/i })).toBeTruthy()
  })

  it('vuelve al grimorio con el botón de atrás', () => {
    openBasicLesson()

    fireEvent.click(screen.getByRole('button', { name: /volver al grimorio/i }))

    expect(screen.getByRole('heading', { name: /mi grimorio/i })).toBeTruthy()
    expect(screen.getByText(/página 1 de \d+/i)).toBeTruthy()
  })
})

describe('Lecciones de Arcanos mayores', () => {
  it('muestra las secciones Descubrir y Observar del Mago', () => {
    renderAt('#/grimorio')

    fireEvent.click(screen.getByRole('button', { name: /revelar el mago$/i }))
    fireEvent.click(screen.getByRole('button', { name: /abrir lección de el mago/i }))

    expect(screen.getByText(/voluntad consciente/i)).toBeTruthy()
    expect(screen.getByRole('list', { name: /palabras clave/i }).textContent).toMatch(
      /manifestación/i,
    )

    fireEvent.click(screen.getByRole('tab', { name: /observar/i }))

    expect(screen.getByRole('heading', { name: /símbolos observables/i })).toBeTruthy()
    expect(screen.getByText(/vara alzada/i)).toBeTruthy()
  })

  it('guarda el nivel básico del Mago y desbloquea el siguiente nivel', () => {
    renderAt('#/grimorio')

    fireEvent.click(screen.getByRole('button', { name: /revelar el mago$/i }))
    fireEvent.click(screen.getByRole('button', { name: /abrir lección de el mago/i }))
    fireEvent.click(screen.getByRole('tab', { name: /lección/i }))
    fireEvent.click(screen.getByRole('button', { name: /continuar/i }))

    const magicianBasicCorrectIndexes = [0, 1, 2, 1, 1]
    for (const choiceIndex of magicianBasicCorrectIndexes) {
      fireEvent.click(screen.getAllByRole('button', { name: /^[a-c]\./i })[choiceIndex])
      fireEvent.click(screen.getByRole('button', { name: /siguiente/i }))
    }

    expect(screen.getByText(/lección completada/i)).toBeTruthy()

    const backButtons = screen.getAllByRole('button', { name: /volver al grimorio/i })
    fireEvent.click(backButtons[backButtons.length - 1])

    expect(screen.getByRole('heading', { name: /mi grimorio/i })).toBeTruthy()
    expect(screen.getByRole('button', { name: /abrir lección de el mago/i })).toBeTruthy()
    expect(
      screen.getByRole('img', { name: /progreso de el mago: 1 de 3 estrellas/i }),
    ).toBeTruthy()
    expect(window.localStorage.getItem('arcania.lesson-progress.v1')).toContain('magician-basic')

    fireEvent.click(screen.getByRole('button', { name: /abrir lección de el mago/i }))
    fireEvent.click(screen.getByRole('tab', { name: /lección/i }))
    expect(screen.getByRole('heading', { name: /pon la intención en práctica/i })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /continuar/i }))
    expect(window.location.hash).toContain('magician-intermediate')
  })

  it('inicia un cuestionario con la imagen de la carta como protagonista', () => {
    beginBasicLessonQuiz()

    expect(screen.getByRole('heading', { name: /qué actitud ayuda a leer esta carta/i })).toBeTruthy()
    expect(screen.getByRole('img', { name: /el loco, carta del tarot/i })).toBeTruthy()
    expect(screen.getAllByRole('button', { name: /^[a-c]\./i })).toHaveLength(3)
  })

  it('muestra feedback, completa el nivel y desbloquea el siguiente en el grimorio', () => {
    beginBasicLessonQuiz()

    fireEvent.click(screen.getByRole('button', { name: /apertura curiosa hacia una etapa nueva/i }))
    expect(screen.getByRole('status').textContent).toMatch(/correcto/i)
    expect(screen.getByText(/no tomarla como resultado seguro/i)).toBeTruthy()
    expect(screen.getByRole('link', { name: /consultar la fuente original: significado de el loco/i })).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /^siguiente$/i }))
    expect(screen.getByText(/pregunta 2 de 5/i)).toBeTruthy()

    const laterAnswerIndexes = [1, 2, 1, 2]
    for (let index = 1; index < 5; index += 1) {
      fireEvent.click(
        screen.getAllByRole('button', { name: /^[a-c]\./i })[laterAnswerIndexes[index - 1]],
      )
      fireEvent.click(screen.getByRole('button', { name: /^siguiente$/i }))
    }

    expect(screen.getByText(/lección completada/i)).toBeTruthy()
    expect(screen.getByRole('button', { name: /siguiente nivel/i })).toBeTruthy()
    expect(window.localStorage.getItem('arcania.lesson-progress.v1')).toContain('fool-basic')

    fireEvent.click(screen.getByRole('button', { name: /repetir lección/i }))
    expect(screen.getByRole('heading', { name: /qué actitud ayuda a leer esta carta/i })).toBeTruthy()
    expect(screen.getByText(/pregunta 1 de 5/i)).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /volver al grimorio/i }))
    expect(screen.getByRole('heading', { name: /mi grimorio/i })).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /abrir lección de el loco/i }))
    expect(screen.getByRole('heading', { name: /relaciona el loco con una situación/i })).toBeTruthy()
  })
})
