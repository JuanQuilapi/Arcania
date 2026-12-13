import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const worldLesson = createBasicLesson('world', 'El Mundo', [
  {
    id: 'world-basic-1',
    prompt: '¿Qué representa El Mundo en el plano de la vida material?',
    choices: [
      { label: 'La perfección y el fin del Cosmos', correct: true },
      { label: 'El comienzo de la creación', correct: false },
      { label: 'El castigo de los inicuos', correct: false },
    ],
    explanation:
      'El Mundo representa la perfección y el fin del Cosmos, el secreto que hay en él y el arrebato del universo cuando se comprende en Dios.',
    source: waitePartTwo,
  },
  {
    id: 'world-basic-2',
    prompt: '¿Qué estado del alma expresa la carta?',
    choices: [
      { label: 'El estado del alma en la conciencia de la Visión Divina', correct: true },
      { label: 'El estado del alma extraviada en la materia', correct: false },
      { label: 'El estado del alma que aún busca la verdad', correct: false },
    ],
    explanation:
      'Waite la describe como el estado del alma en la conciencia de la Visión Divina, reflejada desde el espíritu que se conoce a sí mismo.',
    source: waitePartTwo,
  },
  {
    id: 'world-basic-3',
    prompt: '¿Qué nombre se le ha dado a El Mundo según Waite?',
    choices: [
      { label: 'La Corona de los Magos', correct: true },
      { label: 'La Puerta del Santuario', correct: false },
      { label: 'El Trono del Emperador', correct: false },
    ],
    explanation:
      'Waite menciona que se la ha llamado la Corona de los Magos, aunque rechaza otras identificaciones como el absoluto.',
    source: waitePartTwo,
  },
  {
    id: 'world-basic-4',
    prompt: '¿Qué significados adivinatorios tiene El Mundo al derecho?',
    choices: [
      { label: 'Éxito asegurado, recompensa, viaje, ruta, emigración y cambio de lugar', correct: true },
      { label: 'Ruina, calamidad y desgracia', correct: false },
      { label: 'Secretos, misterio y silencio', correct: false },
    ],
    explanation:
      'Waite enumera éxito asegurado, recompensa, viaje, ruta, emigración, huida y cambio de lugar.',
    source: waitePartThree,
  },
  {
    id: 'world-basic-5',
    prompt: '¿Qué significados corresponden a El Mundo invertido?',
    choices: [
      { label: 'Poder, energía y coraje', correct: false },
      { label: 'Inercia, fijeza, estancamiento y permanencia', correct: true },
      { label: 'Amor, belleza y atracción', correct: false },
    ],
    explanation: 'Para la carta invertida, Waite indica inercia, fijeza, estancamiento y permanencia.',
    source: waitePartThree,
  },
])
