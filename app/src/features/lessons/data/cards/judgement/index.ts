import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const judgementLesson = createBasicLesson('judgement', 'El Juicio', [
  {
    id: 'judgement-basic-1',
    prompt: '¿Qué hace el gran ángel de la carta?',
    choices: [
      { label: 'Toca su trompeta con estandarte, en cuya bandera está la cruz', correct: true },
      { label: 'Sostiene una balanza y una espada', correct: false },
      { label: 'Vierte agua de dos jarras', correct: false },
    ],
    explanation:
      'El gran ángel, rodeado de nubes, toca su trompeta con estandarte, y la cruz está en la bandera como de costumbre.',
    source: waitePartTwo,
  },
  {
    id: 'judgement-basic-2',
    prompt: '¿Quiénes se levantan de sus tumbas?',
    choices: [
      { label: 'Un rey y una reina', correct: false },
      { label: 'Una mujer a la derecha, un hombre a la izquierda y su hijo entre ellos', correct: true },
      { label: 'Tres ángeles', correct: false },
    ],
    explanation:
      'Los muertos se levantan de sus tumbas: una mujer a la derecha, un hombre a la izquierda y, entre ellos, su hijo de espaldas.',
    source: waitePartTwo,
  },
  {
    id: 'judgement-basic-3',
    prompt: '¿Qué registra la carta según Waite?',
    choices: [
      { label: 'El cumplimiento de la gran obra de transformación', correct: true },
      { label: 'El castigo de los malvados', correct: false },
      { label: 'La creación del mundo material', correct: false },
    ],
    explanation:
      'La carta registra el cumplimiento de la gran obra de transformación en respuesta al llamado de lo Supernal.',
    source: waitePartTwo,
  },
  {
    id: 'judgement-basic-4',
    prompt: '¿Qué significados adivinatorios tiene El Juicio al derecho?',
    choices: [
      { label: 'Cambio de posición, renovación y resultado', correct: true },
      { label: 'Fertilidad, acción e iniciativa', correct: false },
      { label: 'Prudencia, circunspección y traición', correct: false },
    ],
    explanation:
      'Waite enumera cambio de posición, renovación y resultado; otra lectura especifica pérdida total a través de un pleito.',
    source: waitePartThree,
  },
  {
    id: 'judgement-basic-5',
    prompt: '¿Qué significados corresponden a El Juicio invertido?',
    choices: [
      { label: 'Éxito asegurado y recompensa', correct: false },
      { label: 'Debilidad, pusilanimidad, simpleza; también deliberación, decisión y sentencia', correct: true },
      { label: 'Amor, belleza y atracción', correct: false },
    ],
    explanation:
      'Para la carta invertida, Waite indica debilidad, pusilanimidad y simpleza; también deliberación, decisión y sentencia.',
    source: waitePartThree,
  },
])
