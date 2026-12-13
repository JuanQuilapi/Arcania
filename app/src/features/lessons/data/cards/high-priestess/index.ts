import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const highPriestessLesson = createBasicLesson('high-priestess', 'La Sacerdotisa', [
  {
    id: 'high-priestess-basic-1',
    prompt: '¿Qué palabra está inscrita en el rollo que sostiene la Sacerdotisa?',
    choices: [
      { label: 'Rota', correct: false },
      { label: 'Tora', correct: true },
      { label: 'Logos', correct: false },
    ],
    explanation:
      'El rollo lleva inscrita la palabra Tora, que significa la Ley Mayor, la Ley Secreta y el segundo sentido de la Palabra.',
    source: waitePartTwo,
  },
  {
    id: 'high-priestess-basic-2',
    prompt: '¿Dónde está sentada la Sacerdotisa?',
    choices: [
      { label: 'Entre las columnas blanca y negra del templo místico', correct: true },
      { label: 'En un carro tirado por dos esfinges', correct: false },
      { label: 'Sobre un altar entre dos velas', correct: false },
    ],
    explanation:
      'Se sienta entre las columnas blanca y negra, J. y B., del templo místico, y detrás está el velo bordado con palmas y granadas.',
    source: waitePartTwo,
  },
  {
    id: 'high-priestess-basic-3',
    prompt: '¿Qué hay a los pies de la Sacerdotisa?',
    choices: [
      { label: 'Un campo de trigo', correct: false },
      { label: 'Un perro y un lobo', correct: false },
      { label: 'Una media luna', correct: true },
    ],
    explanation: 'Waite describe la media luna lunar a sus pies.',
    source: waitePartTwo,
  },
  {
    id: 'high-priestess-basic-4',
    prompt: '¿Qué significados adivinatorios tiene la Sacerdotisa al derecho?',
    choices: [
      { label: 'Estabilidad, poder y protección', correct: false },
      { label: 'Secretos, misterio, sabiduría, ciencia, silencio y tenacidad', correct: true },
      { label: 'Destino, fortuna y éxito', correct: false },
    ],
    explanation:
      'Waite enumera secretos, misterio, el futuro aún no revelado, la mujer que interesa al consultante, silencio, tenacidad, misterio, sabiduría y ciencia.',
    source: waitePartThree,
  },
  {
    id: 'high-priestess-basic-5',
    prompt: '¿Qué significados corresponden a la Sacerdotisa invertida?',
    choices: [
      { label: 'Pasión, ardor moral o físico, presunción y conocimiento superficial', correct: true },
      { label: 'Benevolencia, compasión y crédito', correct: false },
      { label: 'Inercia, fijeza y estancamiento', correct: false },
    ],
    explanation:
      'Para la carta invertida, Waite indica pasión, ardor moral o físico, presunción y conocimiento superficial.',
    source: waitePartThree,
  },
])
