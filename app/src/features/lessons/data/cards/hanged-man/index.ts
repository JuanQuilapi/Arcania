import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const hangedManLesson = createBasicLesson('hanged-man', 'El Colgado', [
  {
    id: 'hanged-man-basic-1',
    prompt: '¿Qué forma tiene la horca de la que cuelga el Colgado?',
    choices: [
      { label: 'Una cruz Tau', correct: true },
      { label: 'Una cruz latina', correct: false },
      { label: 'Una media luna', correct: false },
    ],
    explanation: 'La horca forma una cruz Tau, mientras la figura, por la posición de las piernas, forma una cruz fylfot.',
    source: waitePartTwo,
  },
  {
    id: 'hanged-man-basic-2',
    prompt: '¿Qué expresa el rostro del Colgado?',
    choices: [
      { label: 'Sufrimiento intenso', correct: false },
      { label: 'Profundo arrobamiento, no sufrimiento', correct: true },
      { label: 'Ira contenida', correct: false },
    ],
    explanation: 'Waite destaca que el rostro expresa un profundo arrobamiento, no sufrimiento.',
    source: waitePartTwo,
  },
  {
    id: 'hanged-man-basic-3',
    prompt: '¿Qué sugiere la figura en conjunto?',
    choices: [
      { label: 'Vida en suspenso, pero vida y no muerte', correct: true },
      { label: 'La muerte definitiva del mártir', correct: false },
      { label: 'El castigo de un traidor', correct: false },
    ],
    explanation:
      'La figura sugiere la vida en suspensión, pero la vida y no la muerte; el árbol del sacrificio es madera viva con hojas.',
    source: waitePartTwo,
  },
  {
    id: 'hanged-man-basic-4',
    prompt: '¿Qué significados adivinatorios tiene El Colgado al derecho?',
    choices: [
      { label: 'Sabiduría, circunspección, discernimiento, pruebas, sacrificio y profecía', correct: true },
      { label: 'Riqueza, éxito y abundancia', correct: false },
      { label: 'Guerra, triunfo y venganza', correct: false },
    ],
    explanation:
      'Waite enumera sabiduría, circunspección, discernimiento, pruebas, sacrificio, intuición, adivinación y profecía.',
    source: waitePartThree,
  },
  {
    id: 'hanged-man-basic-5',
    prompt: '¿Qué significados corresponden a El Colgado invertido?',
    choices: [
      { label: 'Prudencia, circunspección y discreción', correct: false },
      { label: 'Egoísmo, la multitud y el cuerpo político', correct: true },
      { label: 'Enfermedad mental y desgracia', correct: false },
    ],
    explanation: 'Para la carta invertida, Waite indica egoísmo, la multitud y el cuerpo político.',
    source: waitePartThree,
  },
])
