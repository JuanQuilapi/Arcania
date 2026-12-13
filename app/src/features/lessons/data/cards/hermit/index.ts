import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const hermitLesson = createBasicLesson('hermit', 'El Ermitaño', [
  {
    id: 'hermit-basic-1',
    prompt: '¿Qué brilla dentro de la linterna del Ermitaño?',
    choices: [
      { label: 'Una vela encendida', correct: false },
      { label: 'Una estrella', correct: true },
      { label: 'Un cristal rojo', correct: false },
    ],
    explanation: 'Es una estrella la que brilla en la linterna que el Ermitaño sostiene.',
    source: waitePartTwo,
  },
  {
    id: 'hermit-basic-2',
    prompt: '¿Cómo presenta Waite el faro del Ermitaño?',
    choices: [
      { label: 'Como un faro alzado sobre una eminencia', correct: true },
      { label: 'Como una lámpara oculta bajo el manto', correct: false },
      { label: 'Como un bastón apoyado en el suelo', correct: false },
    ],
    explanation:
      'La figura alza su faro sobre una eminencia; su mensaje es «donde yo estoy, también puedes estar tú».',
    source: waitePartTwo,
  },
  {
    id: 'hermit-basic-3',
    prompt: '¿Qué idea rechaza Waite sobre el Ermitaño?',
    choices: [
      { label: 'Que sea una carta de logro y attainment', correct: false },
      { label: 'Que represente el aislamiento oculto y la protección del magnetismo personal', correct: true },
      { label: 'Que su linterna contenga una estrella', correct: false },
    ],
    explanation:
      'Waite considera incorrecto vincular la carta con el aislamiento oculto, una interpretación frívola que atribuye a Éliphas Lévi.',
    source: waitePartTwo,
  },
  {
    id: 'hermit-basic-4',
    prompt: '¿Qué significados adivinatorios tiene el Ermitaño al derecho?',
    choices: [
      { label: 'Prudencia, circunspección y, muy especialmente, traición y disimulo', correct: true },
      { label: 'Amor, belleza y atracción', correct: false },
      { label: 'Poder, energía y coraje', correct: false },
    ],
    explanation:
      'Waite enumera prudencia y circunspección; también, de modo especial, traición, disimulo, bellaquería y corrupción.',
    source: waitePartThree,
  },
  {
    id: 'hermit-basic-5',
    prompt: '¿Qué significados corresponden al Ermitaño invertido?',
    choices: [
      { label: 'Luz, verdad y solución de enredos', correct: false },
      { label: 'Ocultación, disfraz, política, miedo y cautela irrazonada', correct: true },
      { label: 'Destino, fortuna y éxito', correct: false },
    ],
    explanation:
      'Para la carta invertida, Waite indica ocultación, disfraz, política, miedo y cautela irrazonada.',
    source: waitePartThree,
  },
])
