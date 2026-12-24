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
    const question = screen.getByRole('heading', { level: 1 }).textContent
    const exercise = bank.find((item) => item.question === question && screen.queryByText(item.context) !== null)
    expect(exercise).toBeTruthy()
    const reveal = screen.queryByText('Mostrar opciones')
    if (reveal) fireEvent.click(reveal)
    const wanted = exercise!.choices.find((choice) => choice.correct === (index < correctCount))!
    const button = screen.getAllByRole('button', { name: /^[a-c]\./i })
      .find((item) => item.textContent?.includes(wanted.label))
    expect(button).toBeTruthy()
    const displayed = screen.getAllByRole('button', { name: /^[a-c]\./i })
      .map((item) => exercise!.choices.find((choice) => item.textContent?.includes(choice.label))!)
    fireEvent.click(button!)
    expect(screen.getByRole('status')).toBeTruthy()
    const rows = screen.getByRole('list', { name: 'Interpretaciones' }).querySelectorAll('li')
    displayed.forEach((choice, i) => expect(rows[i]?.textContent).toContain(choice.rationale))
    fireEvent.click(screen.getByRole('button', { name: index === 4 ? /ver resultado/i : /^siguiente$/i }))
  }
}

describe('Práctica de Arcanos mayores', () => {
  it('muestra Descubrir y Observar sin iniciar una ronda', () => {
    renderAt('#/lecciones/magician-basic')
    expect(screen.getByText(/voluntad consciente/i)).toBeTruthy()
    fireEvent.click(screen.getByRole('tab', { name: /observar/i }))
    expect(screen.getByRole('heading', { name: /explora sus símbolos/i })).toBeTruthy()
    expect(screen.getByRole('button', { name: /vara alzada/i })).toBeTruthy()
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

  it('conserva el desbloqueo anterior sin certificar una evaluación de cero', () => {
    window.localStorage.setItem('arcania.lesson-progress.v1', JSON.stringify(['fool-basic']))
    const { unmount } = renderAt('#/lecciones/fool-intermediate')
    startRound()
    finishRound('fool', 'intermediate', 0)
    fireEvent.click(screen.getByRole('button', { name: /continuar a la evaluación/i }))
    finishRound('fool', 'intermediate', 0)
    expect(JSON.parse(window.localStorage.getItem('arcania.lesson-progress.v1')!)).toEqual(['fool-basic'])
    unmount()
    renderAt('#/lecciones/fool-advanced')
    expect(screen.getByRole('heading', { name: /mi grimorio/i })).toBeTruthy()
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

describe('Práctica libre', () => {
  it('explica el requisito antes de estudiar dos cartas', () => {
    renderAt('#/grimorio')
    fireEvent.click(screen.getByRole('button', { name: /práctica libre/i }))
    expect(screen.getByText(/estudia al menos dos cartas/i)).toBeTruthy()
    expect(screen.queryByRole('button', { name: /comenzar ronda/i })).toBeNull()
  })

  it('mezcla cartas estudiadas sin certificar niveles nuevos y permite reiniciar', () => {
    window.localStorage.setItem('arcania.lesson-progress.v1', JSON.stringify(['fool-basic', 'magician-basic']))
    const { unmount } = renderAt('#/grimorio')
    fireEvent.click(screen.getByRole('button', { name: /práctica libre/i }))
    fireEvent.click(screen.getByRole('button', { name: /comenzar ronda/i }))
    const bank = [...getMixedTestBank()]
    const cardsSeen = new Set<string>()
    const ids = new Set<string>()
    for (let index = 0; index < 5; index += 1) {
      const question = screen.getByRole('heading', { level: 1 }).textContent
      const exercise = bank.find((item) => item.question === question && screen.queryByText(item.context) !== null)!
      expect(exercise).toBeTruthy()
      cardsSeen.add(exercise.targetCardId)
      ids.add(exercise.id)
      const chosen = exercise.choices.find((choice) => choice.correct === (index !== 0))!
      const buttons = screen.getAllByRole('button', { name: /^[a-c]\./i })
      const button = buttons.find((item) => item.textContent?.includes(chosen.label))!
      const displayed = buttons.map((item) => exercise.choices.find((choice) => item.textContent?.includes(choice.label))!)
      fireEvent.click(button)
      const review = screen.getByRole('region', { name: 'Revisión de respuestas' })
      const rows = review.querySelectorAll('.feedback-interpretations li')
      displayed.forEach((choice, i) => expect(rows[i]?.textContent).toContain(choice.rationale))
      fireEvent.click(screen.getByRole('button', { name: index === 4 ? /ver resultado/i : /^siguiente$/i }))
    }
    expect(cardsSeen.size).toBe(2)
    expect(ids.size).toBe(5)
    expect(screen.getByText(/4 de 5/i)).toBeTruthy()
    expect(JSON.parse(window.localStorage.getItem('arcania.lesson-progress.v1')!)).toEqual(['fool-basic', 'magician-basic'])
    fireEvent.click(screen.getByRole('button', { name: /nueva ronda/i }))
    expect(screen.getByRole('heading', { level: 1 })).toBeTruthy()
    unmount()
    renderAt('#/practica-libre')
    expect(screen.getByRole('button', { name: /comenzar ronda/i })).toBeTruthy()
  })

  it('mantiene el progreso de la sesión cuando el almacenamiento bloquea escrituras', () => {
    window.localStorage.setItem('arcania.lesson-progress.v1', JSON.stringify(['fool-basic', 'magician-basic']))
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
    const clock = vi.spyOn(Date, 'now').mockReturnValue(1000)
    renderAt('#/practica-libre')
    fireEvent.click(screen.getByRole('button', { name: /comenzar ronda/i }))
    for (let index = 0; index < 5; index += 1) {
      fireEvent.click(screen.getAllByRole('button', { name: /^[a-c]\./i })[0]!)
      fireEvent.click(screen.getByRole('button', { name: index === 4 ? /ver resultado/i : /^siguiente$/i }))
    }
    clock.mockReturnValue(1000 + 24 * 60 * 60 * 1000)
    fireEvent.click(screen.getAllByRole('button', { name: /volver al grimorio/i }).at(-1)!)
    fireEvent(window, new HashChangeEvent('hashchange'))
    expect(screen.getByText(/repaso pendiente/i)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /práctica libre/i }))
    expect(screen.getByRole('button', { name: /comenzar ronda/i })).toBeTruthy()
    expect(window.localStorage.getItem('arcania.smart-practice.v1')).toBeNull()
  })

  it('muestra repaso pendiente para una carta dominada al volver al grimorio', () => {
    window.localStorage.setItem('arcania.lesson-progress.v1', JSON.stringify(['fool-basic']))
    const exercise = getLessonExerciseBank('fool', 'basic')[0]!
    window.localStorage.setItem('arcania.smart-practice.v1', JSON.stringify({
      version: 1, scopes: {}, processedRoundIds: [],
      items: { [exercise.id]: { reviewIndex: 1, nextReviewAt: 0, missCount: 1 } },
    }))
    renderAt('#/grimorio')
    expect(screen.getByText(/repaso pendiente/i)).toBeTruthy()
  })
})

function getMixedTestBank() {
  return [...getLessonExerciseBank('fool', 'basic'), ...getLessonExerciseBank('magician', 'basic')]
}
