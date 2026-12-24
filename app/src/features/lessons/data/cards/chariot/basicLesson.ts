import type { Lesson } from '../../types'
import { bunningChariot, waitePartTwo } from './sources'

export const chariotBasicLesson: Lesson = {
  id: 'chariot-basic', cardId: 'chariot', level: 1, difficulty: 'basic', eyebrow: 'Nivel 1 · Básico', title: 'Observa qué dirige el avance.', intro: 'Relaciona el conductor y las esfinges con voluntad, disciplina y coordinación.', estimatedMinutes: 3,
  completionTitle: 'El avance requiere dirección.', completionCopy: 'El Carro puede hablar de enfoque sin asegurar que una meta se alcanzará.',
  questions: [
    { id: 'chariot-basic-1', prompt: 'El conductor mantiene una postura erguida mientras guía el carro. ¿Qué lectura se apoya mejor en ese gesto?', choices: [
      { label: 'Sostener la dirección con voluntad y atención', correct: true },
      { label: 'Dejar que el rumbo se defina por las circunstancias externas', correct: false },
      { label: 'Tomar distancia de cualquier meta para evitar tensión', correct: false },
    ], explanation: 'Waite describe al conductor como figura de conquista mental; Bunning relaciona la carta con voluntad y concentración.', source: waitePartTwo },
    { id: 'chariot-basic-2', prompt: 'Dos esfinges de distinto color tiran del carro. ¿Qué problema práctico sugiere esa imagen?', choices: [
      { label: 'Las fuerzas opuestas pueden avanzar si se coordinan', correct: true },
      { label: 'Las diferencias del equipo deben desaparecer antes de empezar', correct: false },
      { label: 'Una sola parte debe decidir el rumbo sin consultar a las demás', correct: false },
    ], explanation: 'Las esfinges representan fuerzas distintas que el conductor necesita dirigir; avanzar implica coordinación, no borrar diferencias.', source: waitePartTwo },
    { id: 'chariot-basic-3', prompt: 'La coraza protege al conductor. ¿Qué aspecto puede añadir a una lectura?', choices: [
      { label: 'La necesidad de recibir aprobación antes de continuar', correct: false },
      { label: 'El control y la disciplina para sostener un esfuerzo', correct: true },
      { label: 'La posibilidad de evitar cualquier obstáculo del camino', correct: false },
    ], explanation: 'Bunning asocia el Carro con autodominio y control firme; la armadura acompaña esa determinación.', source: bunningChariot },
    { id: 'chariot-basic-4', prompt: '¿Qué sentido contemporáneo resume mejor al Carro?', choices: [
      { label: 'Un logro que depende sobre todo de la suerte', correct: false },
      { label: 'Una etapa de pausa que pide observar antes de actuar', correct: false },
      { label: 'Enfocar el esfuerzo y conducir el avance hacia una meta', correct: true },
    ], explanation: 'Bunning vincula la carta con intención, perseverancia y concentración de energía.', source: bunningChariot },
    { id: 'chariot-basic-5', prompt: 'La ciudad queda detrás del carro. ¿Qué lectura visual puede derivarse sin asegurar un desenlace?', choices: [
      { label: 'La figura se orienta hacia un trayecto que va más allá de su punto de partida', correct: true },
      { label: 'La persona ya superó todas las dificultades de su recorrido', correct: false },
      { label: 'La meta está definida por completo y no puede modificarse', correct: false },
    ], explanation: 'La composición muestra movimiento y orientación; no aporta certeza sobre el destino ni sobre las condiciones del camino.', source: waitePartTwo },
  ],
}
