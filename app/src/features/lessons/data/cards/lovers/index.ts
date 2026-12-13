import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const loversLesson = createBasicLesson('lovers', 'Los Enamorados', [
  {
    id: 'lovers-basic-1',
    prompt: '¿Qué árbol está detrás del hombre en la carta?',
    choices: [
      { label: 'El árbol de la Vida, con doce frutos', correct: true },
      { label: 'El árbol del Conocimiento del Bien y del Mal', correct: false },
      { label: 'Una palmera junto al agua', correct: false },
    ],
    explanation:
      'Detrás del hombre está el Árbol de la Vida, con doce frutos; detrás de la mujer está el Árbol del Conocimiento del Bien y del Mal.',
    source: waitePartTwo,
  },
  {
    id: 'lovers-basic-2',
    prompt: '¿Qué hay detrás de la mujer?',
    choices: [
      { label: 'Un templo con columnas', correct: false },
      { label: 'El Árbol del Conocimiento del Bien y del Mal, con la serpiente enroscada', correct: true },
      { label: 'Un campo de trigo maduro', correct: false },
    ],
    explanation:
      'El Árbol del Conocimiento del Bien y del Mal está detrás de la mujer, y la serpiente se enrosca a su alrededor.',
    source: waitePartTwo,
  },
  {
    id: 'lovers-basic-3',
    prompt: '¿Qué figura se cierne sobre la pareja?',
    choices: [
      { label: 'Un ángel con alas extendidas que derrama sus influencias', correct: true },
      { label: 'Un anciano con una linterna', correct: false },
      { label: 'Un jinete sobre un caballo blanco', correct: false },
    ],
    explanation:
      'Bajo el sol del cenit, una gran figura alada con los brazos extendidos derrama sus influencias sobre la pareja.',
    source: waitePartTwo,
  },
  {
    id: 'lovers-basic-4',
    prompt: '¿Qué significados adivinatorios tienen Los Enamorados al derecho?',
    choices: [
      { label: 'Atracción, amor, belleza y pruebas superadas', correct: true },
      { label: 'Muerte, fracaso y decepción', correct: false },
      { label: 'Guerra, presunción y venganza', correct: false },
    ],
    explanation: 'Waite enumera atracción, amor, belleza y pruebas superadas.',
    source: waitePartThree,
  },
  {
    id: 'lovers-basic-5',
    prompt: '¿Qué significados corresponden a Los Enamorados invertidos?',
    choices: [
      { label: 'Éxito asegurado y recompensa', correct: false },
      { label: 'Fracaso, proyectos insensatos y matrimonio frustrado', correct: true },
      { label: 'Prudencia, circunspección y discreción', correct: false },
    ],
    explanation:
      'Para la carta invertida, Waite indica fracaso y proyectos insensatos; otra lectura habla de matrimonio frustrado y contrariedades de todo tipo.',
    source: waitePartThree,
  },
])
