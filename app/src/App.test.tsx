import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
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

  it('abre Tiradas desde el menú principal y permite volver', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: /abrir tiradas/i }))
    expect(window.location.hash).toBe('#/tiradas')
    expect(screen.getByRole('heading', { name: /^tiradas$/i })).toBeTruthy()
    expect(screen.getByRole('heading', { name: /la tirada de una carta/i })).toBeTruthy()

    fireEvent.click(screen.getByRole('tab', { name: 'Cruz Celta' }))
    expect(screen.getAllByRole('button', { name: /^Consultar carta/ })).toHaveLength(10)

    fireEvent.click(screen.getByRole('button', { name: 'Volver al menú' }))
    expect(screen.getByRole('heading', { name: /aprende tarot/i })).toBeTruthy()
  })

  it('abre directamente Tiradas desde su ruta hash y explora los ejemplos sin guardar progreso', () => {
    renderAt('#/tiradas')

    expect(screen.getByRole('heading', { name: /^tiradas$/i })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /ver las 3 preguntas de ejemplo/i }))

    expect(screen.getByRole('heading', { name: /tres preguntas de ejemplo/i })).toBeTruthy()
    expect(screen.getAllByRole('radio')).toHaveLength(3)
    expect(screen.getAllByRole('button', { name: /^Consultar carta/ })).toHaveLength(1)
    expect(window.localStorage.getItem('arcania.lesson-progress.v1')).toBeNull()
  })

  it('muestra estrellas no contiguas sobre cartas reveladas sin mostrar las ocultas', () => {
    window.localStorage.setItem('arcania.lesson-progress.v1', JSON.stringify(['fool-advanced', 'magician-basic', 'magician-advanced']))
    renderAt('#/grimorio')
    const fool = screen.getByRole('img', { name: /progreso de el loco: nivel 1 sin estrella, nivel 2 sin estrella, nivel 3 con estrella/i })
    const magician = screen.getByRole('img', { name: /progreso de el mago: nivel 1 con estrella, nivel 2 sin estrella, nivel 3 con estrella/i })
    expect([...fool.children].map((star) => star.textContent)).toEqual(['☆', '☆', '★'])
    expect([...magician.children].map((star) => star.textContent)).toEqual(['★', '☆', '★'])
    expect(fool.closest('button')?.getAttribute('aria-label')).toMatch(/abrir lección de el loco/i)
    expect(screen.queryByRole('img', { name: /progreso de la sacerdotisa/i })).toBeNull()
    expect(screen.queryByRole('region', { name: /niveles de el loco/i })).toBeNull()
  })

  it('abre la ficha desde la carta y permite elegir el nivel dentro de ella', () => {
    window.localStorage.setItem('arcania.lesson-progress.v1', JSON.stringify(['fool-advanced']))
    renderAt('#/grimorio')
    fireEvent.click(screen.getByRole('button', { name: /abrir lección de el loco/i }))
    expect(window.location.hash).toContain('fool-basic')
    fireEvent.click(screen.getByRole('button', { name: /nivel 3: estrella obtenida/i }))
    expect(window.location.hash).toContain('fool-advanced')
    expect(screen.getByRole('button', { name: 'Practicar' })).toBeTruthy()
  })

  it('abre directamente el primer nivel desde su ruta hash', () => {
    renderAt('#/lecciones/fool-basic')

    expect(screen.getByRole('heading', { name: /reconoce el comienzo/i })).toBeTruthy()
  })

  it('abre niveles superiores directamente sin conceder estrellas', () => {
    renderAt('#/lecciones/fool-intermediate')
    expect(screen.getByRole('heading', { name: /relaciona el loco/i })).toBeTruthy()
    expect(screen.getByText(/0 de 3 estrellas/i)).toBeTruthy()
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


function openLessonTab() {
  fireEvent.click(screen.getByRole('tab', { name: /lección/i }))
}

function finishRound(cardId: string, difficulty: LessonDifficulty, correctCount: number) {
  const bank = getLessonExerciseBank(cardId, difficulty)
  for (let index = 0; index < 7; index += 1) {
    const question = screen.getByRole('heading', { level: 1 }).textContent
    const exercise = bank.find((item) => item.question === question && screen.queryByText(item.context) !== null)
    expect(exercise).toBeTruthy()
    const wanted = exercise!.choices.find((choice) => choice.correct === (index < correctCount))!
    const buttons = screen.getAllByRole('button', { name: /^[a-c]\./i })
    const button = buttons.find((item) => item.textContent?.includes(wanted.label))!
    expect(button).toBeTruthy()
    const displayed = buttons.map((item) => exercise!.choices.find((choice) => item.textContent?.includes(choice.label))!)
    fireEvent.click(button)
    expect(screen.getByRole('status')).toBeTruthy()
    const rows = screen.getByRole('list', { name: 'Interpretaciones' }).querySelectorAll('li')
    displayed.forEach((choice, i) => expect(rows[i]?.textContent).toContain(choice.rationale))
    fireEvent.click(screen.getByRole('button', { name: index === 6 ? /ver resultado/i : /^siguiente$/i }))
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

  it('permite elegir el nivel 3, practicar, fallar con 5/7 y ganar solo su estrella con 6/7', () => {
    const { unmount } = renderAt('#/lecciones/fool-basic')
    fireEvent.click(screen.getByRole('button', { name: /nivel 3: sin estrella/i }))
    expect(window.location.hash).toContain('fool-advanced')
    expect(screen.getByRole('button', { name: 'Practicar' })).toBeTruthy()
    expect((screen.getByRole('button', { name: 'Evaluación' }) as HTMLButtonElement).disabled).toBe(true)
    fireEvent.click(screen.getByRole('button', { name: 'Practicar' }))
    finishRound('fool', 'advanced', 0)
    expect(screen.getByText(/0 de 7/i)).toBeTruthy()
    expect(window.localStorage.getItem('arcania.lesson-progress.v1') ?? '').not.toContain('fool-advanced')
    fireEvent.click(screen.getByRole('button', { name: 'Evaluación' }))
    finishRound('fool', 'advanced', 5)
    expect(screen.getByText(/al menos 6 de 7/i)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Evaluación' }))
    finishRound('fool', 'advanced', 6)
    expect(screen.getByRole('heading', { name: /estrella obtenida/i })).toBeTruthy()
    expect(JSON.parse(window.localStorage.getItem('arcania.lesson-progress.v1')!)).toEqual(['fool-advanced'])
    unmount()
    renderAt('#/lecciones/fool-advanced')
    expect(screen.getByRole('button', { name: /nivel 3: estrella obtenida/i })).toBeTruthy()
    expect(screen.getByRole('button', { name: /nivel 1: sin estrella/i })).toBeTruthy()
    openLessonTab()
    fireEvent.click(screen.getByRole('button', { name: 'Evaluación' }))
    finishRound('fool', 'advanced', 0)
    expect(JSON.parse(window.localStorage.getItem('arcania.lesson-progress.v1')!)).toEqual(['fool-advanced'])
  })

  it('permite cambiar de nivel durante una ronda sin conceder una estrella', () => {
    renderAt('#/lecciones/fool-basic')
    fireEvent.click(screen.getByRole('button', { name: /nivel 1: sin estrella/i }))
    expect(screen.getByRole('button', { name: 'Practicar' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Practicar' }))
    expect(screen.getByText(/cambiar de nivel abandona la ronda/i)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /nivel 2: sin estrella/i }))
    expect(window.location.hash).toContain('fool-intermediate')
    expect(screen.getByRole('button', { name: 'Practicar' })).toBeTruthy()
    expect(window.localStorage.getItem('arcania.lesson-progress.v1')).toBeNull()
  })

  it('conserva la pregunta actual al volver a renderizar', () => {
    renderAt('#/lecciones/fool-basic')
    openLessonTab()
    fireEvent.click(screen.getByRole('button', { name: 'Practicar' }))
    const heading = screen.getByRole('heading', { level: 1 }).textContent
    const context = document.querySelector('.question-context')?.textContent
    vi.spyOn(Date, 'now').mockReturnValue(Date.now() + 1000)
    fireEvent(window, new HashChangeEvent('hashchange'))
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(heading)
    expect(document.querySelector('.question-context')?.textContent).toBe(context)
  })

  it('restores old stars and practice eligibility without requiring previous levels', () => {
    window.localStorage.setItem('arcania.lesson-progress.v1', JSON.stringify(['fool-intermediate']))
    window.localStorage.setItem('arcania.smart-practice.v1', JSON.stringify({
      version: 1, processedRoundIds: [], items: {}, scopes: {
        'fool-advanced': { practiceCompleted: true, masteredAt: null, qualifyingRounds: [{
          roundId: 'old', exerciseIds: ['a', 'b', 'c', 'd', 'e'], scenarioIds: ['a', 'b', 'c', 'd', 'e'], completedAt: 1,
        }] },
      },
    }))
    renderAt('#/lecciones/fool-advanced')
    expect(screen.getByRole('button', { name: /nivel 2: estrella obtenida/i })).toBeTruthy()
    openLessonTab()
    expect((screen.getByRole('button', { name: 'Evaluación' }) as HTMLButtonElement).disabled).toBe(false)
    fireEvent.click(screen.getByRole('button', { name: 'Evaluación' }))
    finishRound('fool', 'advanced', 6)
    expect(JSON.parse(window.localStorage.getItem('arcania.lesson-progress.v1')!)).toEqual(['fool-intermediate', 'fool-advanced'])
  })

  it('opens temporal and Celtic practice independently with artwork for every position', () => {
    renderAt('#/lecciones/fool-intermediate')
    openLessonTab()
    fireEvent.click(screen.getByRole('button', { name: 'Practicar' }))
    expect(screen.getByRole('region', { name: /tirada temporal/i })).toBeTruthy()
    cleanup()
    renderAt('#/lecciones/fool-advanced')
    openLessonTab()
    fireEvent.click(screen.getByRole('button', { name: 'Practicar' }))
    const spread = screen.getByRole('region', { name: /cruz celta/i })
    expect(within(spread).getAllByRole('button', { name: /consultar carta/i })).toHaveLength(10)
    expect(spread.querySelectorAll('img')).toHaveLength(10)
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
    for (let index = 0; index < 7; index += 1) {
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
      fireEvent.click(screen.getByRole('button', { name: index === 6 ? /ver resultado/i : /^siguiente$/i }))
    }
    expect(cardsSeen.size).toBe(2)
    expect(ids.size).toBe(7)
    expect(screen.getByText(/6 de 7/i)).toBeTruthy()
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
    for (let index = 0; index < 7; index += 1) {
      fireEvent.click(screen.getAllByRole('button', { name: /^[a-c]\./i })[0]!)
      fireEvent.click(screen.getByRole('button', { name: index === 6 ? /ver resultado/i : /^siguiente$/i }))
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
