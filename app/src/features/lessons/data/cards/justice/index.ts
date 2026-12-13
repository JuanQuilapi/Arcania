import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const justiceLesson = createBasicLesson('justice', 'La Justicia', [
  {
    id: 'justice-basic-1',
    prompt: '¿Entre qué se sienta la figura de La Justicia?',
    choices: [
      { label: 'Entre dos columnas, como la Sacerdotisa', correct: true },
      { label: 'Entre dos esfinges', correct: false },
      { label: 'Entre dos árboles del jardín', correct: false },
    ],
    explanation:
      'Waite señala que la figura se sienta entre columnas, como la Sacerdotisa, aunque sus pilares abren hacia otro mundo.',
    source: waitePartTwo,
  },
  {
    id: 'justice-basic-2',
    prompt: '¿Qué principio moral encarna La Justicia según Waite?',
    choices: [
      { label: 'Dar a cada uno según sus obras', correct: true },
      { label: 'La elección gratuita de los elegidos', correct: false },
      { label: 'La venganza sobre los enemigos', correct: false },
    ],
    explanation:
      'El principio moral de la carta da a cada hombre según sus obras, en analogía con cosas superiores, pero distinto de la justicia espiritual de la elección.',
    source: waitePartTwo,
  },
  {
    id: 'justice-basic-3',
    prompt: '¿Qué distingue la justicia de La Justicia de la justicia espiritual?',
    choices: [
      { label: 'La justicia espiritual pertenece a un orden misterioso de la Providencia', correct: true },
      { label: 'La justicia espiritual castiga con más severidad', correct: false },
      { label: 'No hay ninguna diferencia entre ambas', correct: false },
    ],
    explanation:
      'La justicia espiritual pertenece a un orden misterioso de la Providencia, semejante al soplo del Espíritu donde quiere.',
    source: waitePartTwo,
  },
  {
    id: 'justice-basic-4',
    prompt: '¿Qué significados adivinatorios tiene La Justicia al derecho?',
    choices: [
      { label: 'Equidad, rectitud, probidad y triunfo de la parte merecedora en un pleito', correct: true },
      { label: 'Locura, manía y frenesí', correct: false },
      { label: 'Fertilidad, acción e iniciativa', correct: false },
    ],
    explanation:
      'Waite enumera equidad, rectitud, probidad y carácter ejecutivo; también el triunfo de la parte merecedora en la ley.',
    source: waitePartThree,
  },
  {
    id: 'justice-basic-5',
    prompt: '¿Qué significados corresponden a La Justicia invertida?',
    choices: [
      { label: 'Éxito asegurado y recompensa', correct: false },
      { label: 'La ley en todos sus departamentos, complicaciones legales, fanatismo y severidad excesiva', correct: true },
      { label: 'Atracción, amor y belleza', correct: false },
    ],
    explanation:
      'Para la carta invertida, Waite indica la ley en todos sus departamentos, complicaciones legales, fanatismo, sesgo y severidad excesiva.',
    source: waitePartThree,
  },
])
