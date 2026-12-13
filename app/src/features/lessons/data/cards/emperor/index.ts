import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const emperorLesson = createBasicLesson('emperor', 'El Emperador', [
  {
    id: 'emperor-basic-1',
    prompt: '¿Qué forma tiene el cetro del Emperador?',
    choices: [
      { label: 'Una cruz ansada', correct: true },
      { label: 'Una media luna', correct: false },
      { label: 'Un tridente', correct: false },
    ],
    explanation: 'Su cetro tiene la forma de la cruz ansada, y en la mano izquierda sostiene un globo.',
    source: waitePartTwo,
  },
  {
    id: 'emperor-basic-2',
    prompt: '¿Qué adorna los brazos de su trono?',
    choices: [
      { label: 'Cabezas de león', correct: false },
      { label: 'Cabezas de carnero', correct: true },
      { label: 'Águilas doradas', correct: false },
    ],
    explanation: 'El Emperador se sienta en un trono cuyos brazos están adornados con cabezas de carnero.',
    source: waitePartTwo,
  },
  {
    id: 'emperor-basic-3',
    prompt: 'Según Waite, ¿qué representa el Emperador?',
    choices: [
      { label: 'La ejecución y la realización, el poder de este mundo', correct: true },
      { label: 'El amor humano y la inocencia', correct: false },
      { label: 'La fertilidad universal de la tierra', correct: false },
    ],
    explanation:
      'Waite lo describe como ejecución y realización, el poder de este mundo revestido de sus más altas cualidades naturales.',
    source: waitePartTwo,
  },
  {
    id: 'emperor-basic-4',
    prompt: '¿Qué significados adivinatorios tiene el Emperador al derecho?',
    choices: [
      { label: 'Estabilidad, poder, protección, razón, convicción y voluntad', correct: true },
      { label: 'Amor, belleza y atracción', correct: false },
      { label: 'Cambio de posición y renovación', correct: false },
    ],
    explanation:
      'Waite enumera estabilidad, poder, protección, realización, una gran persona, ayuda, razón, convicción, autoridad y voluntad.',
    source: waitePartThree,
  },
  {
    id: 'emperor-basic-5',
    prompt: '¿Qué significados corresponden al Emperador invertido?',
    choices: [
      { label: 'Riqueza, éxito y abundancia', correct: false },
      { label: 'Benevolencia, compasión, crédito; también confusión y obstrucción', correct: true },
      { label: 'Secretos, misterio y silencio', correct: false },
    ],
    explanation:
      'Para la carta invertida, Waite indica benevolencia, compasión y crédito; también confusión para los enemigos, obstrucción e inmadurez.',
    source: waitePartThree,
  },
])
