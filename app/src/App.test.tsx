import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { getLessonExerciseBank, type LessonDifficulty } from './features/lessons'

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
  return render(<App />)
}

function openBasicLesson() {
  renderAt('#/lecciones/fool-basic')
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


function startRound() {
  fireEvent.click(screen.getByRole('tab', { name: /lección/i }))
  fireEvent.click(screen.getByRole('button', { name: /comenzar práctica|continuar a la evaluación|repasar/i }))
}

function finishRound(cardId: string, difficulty: LessonDifficulty, correctCount: number) {
  const bank = getLessonExerciseBank(cardId, difficulty)
  for (let index = 0; index < 5; index += 1) {
    const prompt = screen.getByRole('heading', { level: 1 }).textContent
    const exercise = bank.find((item) => item.prompt === prompt)
    expect(exercise).toBeTruthy()
    const reveal = screen.queryByText('Mostrar opciones')
    if (reveal) fireEvent.click(reveal)
    const wanted = exercise!.choices.find((choice) => choice.correct === (index < correctCount))!
    const button = screen.getAllByRole('button', { name: /^[a-c]\./i })
      .find((item) => item.textContent?.includes(wanted.label))
    expect(button).toBeTruthy()
    fireEvent.click(button!)
    expect(screen.getByRole('status')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: index === 4 ? /ver resultado/i : /^siguiente$/i }))
  }
}

describe('Práctica de Arcanos mayores', () => {
  it('muestra Descubrir y Observar sin iniciar una ronda', () => {
    renderAt('#/lecciones/magician-basic')
    expect(screen.getByText(/voluntad consciente/i)).toBeTruthy()
    fireEvent.click(screen.getByRole('tab', { name: /observar/i }))
    expect(screen.getByRole('heading', { name: /símbolos observables/i })).toBeTruthy()
    expect(screen.getByText(/vara alzada/i)).toBeTruthy()
  })

  it('requiere práctica y dos evaluaciones distintas de 4/5 para desbloquear', () => {
    const { unmount } = renderAt('#/lecciones/fool-basic')
    startRound()
    finishRound('fool', 'basic', 0)
    expect(screen.getByText(/0 de 5/i)).toBeTruthy()
    expect(window.localStorage.getItem('arcania.lesson-progress.v1') ?? '').not.toContain('fool-basic')

    fireEvent.click(screen.getByRole('button', { name: /continuar a la evaluación/i }))
    finishRound('fool', 'basic', 3)
    expect(screen.getByText(/necesitas al menos 4 de 5/i)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /repetir evaluación/i }))
    finishRound('fool', 'basic', 4)
    expect(window.localStorage.getItem('arcania.lesson-progress.v1') ?? '').not.toContain('fool-basic')
    unmount()
    renderAt('#/lecciones/fool-basic')
    fireEvent.click(screen.getByRole('tab', { name: /lección/i }))
    expect(screen.getByText(/1 de 2 evaluaciones aprobadas/i)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /continuar a la evaluación/i }))
    finishRound('fool', 'basic', 4)
    expect(window.localStorage.getItem('arcania.lesson-progress.v1')).toContain('fool-basic')
    fireEvent.click(screen.getByRole('button', { name: /siguiente nivel/i }))
    expect(window.location.hash).toContain('fool-intermediate')
  })

  it('restaura estrellas, permite repasar niveles anteriores y bloquea rutas sin dominio', () => {
    window.localStorage.setItem('arcania.lesson-progress.v1', JSON.stringify(['fool-basic', 'fool-intermediate', 'fool-advanced']))
    const { unmount } = render(<App />)
    unmount()
    renderAt('#/lecciones/fool-advanced')
    expect(screen.getByText(/3 de 3 estrellas/i)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /nivel 1/i }))
    expect(window.location.hash).toContain('fool-basic')
    fireEvent.click(screen.getByRole('tab', { name: /lección/i }))
    fireEvent.click(screen.getByRole('button', { name: /repasar/i }))
    finishRound('fool', 'basic', 0)
    expect(window.localStorage.getItem('arcania.lesson-progress.v1')).toContain('fool-advanced')
  })

  it('permite repasar errores pendientes sin aprobar evaluaciones', () => {
    const { unmount } = renderAt('#/lecciones/fool-basic')
    startRound()
    finishRound('fool', 'basic', 0)
    unmount()
    const key = 'arcania.smart-practice.v1'
    const state = JSON.parse(window.localStorage.getItem(key)!) as {
      items: Record<string, { nextReviewAt: number }>
    }
    for (const item of Object.values(state.items)) item.nextReviewAt = 0
    window.localStorage.setItem(key, JSON.stringify(state))
    renderAt('#/lecciones/fool-basic')
    fireEvent.click(screen.getByRole('tab', { name: /lección/i }))
    fireEvent.click(screen.getByRole('button', { name: /repasar ahora/i }))
    finishRound('fool', 'basic', 5)
    expect(screen.getByText(/0 de 2 evaluaciones aprobadas/i)).toBeTruthy()
    expect(window.localStorage.getItem('arcania.lesson-progress.v1') ?? '').not.toContain('fool-basic')
  })

  it('presenta las posiciones de las tiradas temporal y celta sin diez imágenes', () => {
    window.localStorage.setItem('arcania.lesson-progress.v1', JSON.stringify(['fool-basic', 'fool-intermediate']))
    renderAt('#/lecciones/fool-intermediate')
    fireEvent.click(screen.getByRole('tab', { name: /lección/i }))
    fireEvent.click(screen.getByRole('button', { name: /repasar|comenzar práctica/i }))
    expect(screen.getByRole('region', { name: /tirada temporal/i })).toBeTruthy()
    cleanup()
    renderAt('#/lecciones/fool-advanced')
    fireEvent.click(screen.getByRole('tab', { name: /lección/i }))
    fireEvent.click(screen.getByRole('button', { name: /comenzar práctica/i }))
    const spread = screen.getByRole('region', { name: /cruz celta/i })
    expect(spread.querySelectorAll('li')).toHaveLength(10)
    expect(spread.querySelectorAll('img')).toHaveLength(0)
  })
})
