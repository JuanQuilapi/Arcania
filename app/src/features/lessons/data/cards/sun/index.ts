import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const sunLesson = createBasicLesson('sun', 'El Sol', [
  {
    id: 'sun-basic-1',
    prompt: '¿Quién monta el caballo blanco de la carta?',
    choices: [
      { label: 'Un niño desnudo que muestra un estandarte rojo', correct: true },
      { label: 'Un jinete con armadura', correct: false },
      { label: 'Una mujer con una corona de doce estrellas', correct: false },
    ],
    explanation:
      'Un niño desnudo monta un caballo blanco y muestra un estandarte rojo, la mejor simbología para esta carta según Waite.',
    source: waitePartTwo,
  },
  {
    id: 'sun-basic-2',
    prompt: '¿Qué tránsito significa El Sol?',
    choices: [
      { label: 'El paso de la luz manifiesta de este mundo a la luz del mundo venidero', correct: true },
      { label: 'El paso de la oscuridad al sueño', correct: false },
      { label: 'El descenso del espíritu a la materia', correct: false },
    ],
    explanation:
      'La carta significa el tránsito de la luz manifiesta de este mundo, representada por el sol terrestre, a la luz del mundo venidero.',
    source: waitePartTwo,
  },
  {
    id: 'sun-basic-3',
    prompt: '¿Qué tipo de niño representa la carta?',
    choices: [
      { label: 'Un niño en el sentido de simplicidad e inocencia, y también de sabiduría', correct: true },
      { label: 'Un niño inocente que aún no conoce la ley', correct: false },
      { label: 'Un niño que simboliza la ignorancia', correct: false },
    ],
    explanation:
      'El tipo humano se ha vuelto un niño en el sentido de simplicidad e inocencia, pero también en el sentido de sabiduría.',
    source: waitePartTwo,
  },
  {
    id: 'sun-basic-4',
    prompt: '¿Qué significados adivinatorios tiene El Sol al derecho?',
    choices: [
      { label: 'Felicidad material, matrimonio afortunado y contento', correct: true },
      { label: 'Muerte, fracaso y desesperación', correct: false },
      { label: 'Enemigos ocultos y terror', correct: false },
    ],
    explanation:
      'Waite enumera felicidad material, matrimonio afortunado y contento.',
    source: waitePartThree,
  },
  {
    id: 'sun-basic-5',
    prompt: '¿Qué significados corresponden a El Sol invertido?',
    choices: [
      { label: 'Los mismos significados en menor sentido', correct: true },
      { label: 'Ruina, calamidad y desgracia', correct: false },
      { label: 'Secretos, misterio y silencio', correct: false },
    ],
    explanation: 'Para la carta invertida, Waite indica los mismos significados en un sentido menor.',
    source: waitePartThree,
  },
])
