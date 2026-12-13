import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const empressLesson = createBasicLesson('empress', 'La Emperatriz', [
  {
    id: 'empress-basic-1',
    prompt: '¿De qué está hecha la diadema de la Emperatriz?',
    choices: [
      { label: 'De doce estrellas reunidas en un racimo', correct: true },
      { label: 'De espigas de trigo', correct: false },
      { label: 'De una corona triple de oro', correct: false },
    ],
    explanation: 'Su diadema es de doce estrellas reunidas en un racimo.',
    source: waitePartTwo,
  },
  {
    id: 'empress-basic-2',
    prompt: '¿Qué símbolo aparece en el escudo cercano a la Emperatriz?',
    choices: [
      { label: 'El símbolo de Marte', correct: false },
      { label: 'El símbolo de Venus', correct: true },
      { label: 'Una cruz ansada', correct: false },
    ],
    explanation: 'El símbolo de Venus aparece en el escudo que descansa cerca de ella.',
    source: waitePartTwo,
  },
  {
    id: 'empress-basic-3',
    prompt: '¿Qué crece en el campo frente a la Emperatriz?',
    choices: [
      { label: 'Un jardín de rosas y lirios', correct: false },
      { label: 'Una ciudad amurallada', correct: false },
      { label: 'Un campo de trigo que madura, junto a una caída de agua', correct: true },
    ],
    explanation:
      'Frente a ella madura un campo de trigo y, más allá, hay una caída de agua.',
    source: waitePartTwo,
  },
  {
    id: 'empress-basic-4',
    prompt: '¿Qué significados adivinatorios tiene la Emperatriz al derecho?',
    choices: [
      { label: 'Fertilidad, acción, iniciativa, larga vida y lo desconocido y clandestino', correct: true },
      { label: 'Guerra, triunfo y presunción', correct: false },
      { label: 'Muerte, fracaso y desesperación', correct: false },
    ],
    explanation:
      'Waite enumera fecundidad, acción, iniciativa, larga vida, lo desconocido y clandestino; también dificultad, duda e ignorancia.',
    source: waitePartThree,
  },
  {
    id: 'empress-basic-5',
    prompt: '¿Qué significados corresponden a la Emperatriz invertida?',
    choices: [
      { label: 'Destierro, violencia y ruina', correct: false },
      { label: 'Luz, verdad, solución de asuntos enredados y vacilación según otra lectura', correct: true },
      { label: 'Riqueza, lujo y exuberancia', correct: false },
    ],
    explanation:
      'Para la carta invertida, Waite indica luz, verdad, el desenredo de asuntos complicados y alegrías públicas; otra lectura añade vacilación.',
    source: waitePartThree,
  },
])
