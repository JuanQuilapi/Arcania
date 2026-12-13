import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const wheelOfFortuneLesson = createBasicLesson('wheel-of-fortune', 'La Rueda de la Fortuna', [
  {
    id: 'wheel-of-fortune-basic-1',
    prompt: '¿Qué criaturas ocupan los ángulos de la carta?',
    choices: [
      { label: 'Las cuatro criaturas vivientes de Ezequiel', correct: true },
      { label: 'Cuatro esfinges', correct: false },
      { label: 'Cuatro leones alados', correct: false },
    ],
    explanation:
      'Las cuatro criaturas vivientes de Ezequiel ocupan los ángulos de la carta, siguiendo la visión del profeta.',
    source: waitePartTwo,
  },
  {
    id: 'wheel-of-fortune-basic-2',
    prompt: '¿Qué figura representa el equilibrio dentro de la rueda?',
    choices: [
      { label: 'La esfinge', correct: true },
      { label: 'El ángel', correct: false },
      { label: 'El emperador', correct: false },
    ],
    explanation:
      'La esfinge es el equilibrio en medio del movimiento perpetuo de un universo fluido y del flujo de la vida humana.',
    source: waitePartTwo,
  },
  {
    id: 'wheel-of-fortune-basic-3',
    prompt: '¿Qué palabra se inscribe en la rueda, contracambiada con las letras del Nombre Divino?',
    choices: [
      { label: 'Tora, transliterada como Rota', correct: true },
      { label: 'Agape', correct: false },
      { label: 'Shekinah', correct: false },
    ],
    explanation:
      'La transliteración de Taro como Rota está inscrita en la rueda, contracambiada con las letras del Nombre Divino.',
    source: waitePartTwo,
  },
  {
    id: 'wheel-of-fortune-basic-4',
    prompt: '¿Qué significados adivinatorios tiene La Rueda al derecho?',
    choices: [
      { label: 'Destino, fortuna, éxito, elevación, suerte y felicidad', correct: true },
      { label: 'Muerte, fracaso y desesperación', correct: false },
      { label: 'Matrimonio, alianza y cautiverio', correct: false },
    ],
    explanation:
      'Waite enumera destino, fortuna, éxito, elevación, suerte y felicidad.',
    source: waitePartThree,
  },
  {
    id: 'wheel-of-fortune-basic-5',
    prompt: '¿Qué significados corresponden a La Rueda invertida?',
    choices: [
      { label: 'Ruina, calamidad y desgracia', correct: false },
      { label: 'Aumento, abundancia y superfluidad', correct: true },
      { label: 'Secretos, misterio y silencio', correct: false },
    ],
    explanation: 'Para la carta invertida, Waite indica aumento, abundancia y superfluidad.',
    source: waitePartThree,
  },
])
