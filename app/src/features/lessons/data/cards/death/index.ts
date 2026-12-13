import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const deathLesson = createBasicLesson('death', 'La Muerte', [
  {
    id: 'death-basic-1',
    prompt: '¿Qué imagen reemplaza en el Tarot rectificado a la idea del esqueleto segador?',
    choices: [
      { label: 'Un jinete misterioso que avanza lentamente', correct: true },
      { label: 'Un ángel con una trompeta', correct: false },
      { label: 'Un anciano con una guadaña de oro', correct: false },
    ],
    explanation:
      'El Tarot rectificado prefiere una de las visiones apocalípticas: un jinete misterioso que avanza lentamente.',
    source: waitePartTwo,
  },
  {
    id: 'death-basic-2',
    prompt: '¿Qué emblema lleva el estandarte negro del jinete?',
    choices: [
      { label: 'Una calavera', correct: false },
      { label: 'La Rosa Mística, que significa vida', correct: true },
      { label: 'Una espada cruzada', correct: false },
    ],
    explanation:
      'El estandarte negro está blasonado con la Rosa Mística, que significa la vida.',
    source: waitePartTwo,
  },
  {
    id: 'death-basic-3',
    prompt: '¿Qué brilla entre las dos columnas del horizonte?',
    choices: [
      { label: 'La luna creciente', correct: false },
      { label: 'Una estrella de ocho puntas', correct: false },
      { label: 'El sol de la inmortalidad', correct: true },
    ],
    explanation:
      'Entre dos columnas, en el borde del horizonte, brilla el sol de la inmortalidad.',
    source: waitePartTwo,
  },
  {
    id: 'death-basic-4',
    prompt: '¿Qué significados adivinatorios tiene La Muerte al derecho?',
    choices: [
      { label: 'Fin, mortalidad, destrucción, corrupción y contrariedades', correct: true },
      { label: 'Amor, belleza y atracción', correct: false },
      { label: 'Destino, fortuna y éxito', correct: false },
    ],
    explanation:
      'Waite enumera fin, mortalidad, destrucción y corrupción; también la pérdida de un benefactor para un hombre y muchas contrariedades para una mujer.',
    source: waitePartThree,
  },
  {
    id: 'death-basic-5',
    prompt: '¿Qué significados corresponden a La Muerte invertida?',
    choices: [
      { label: 'Éxito completo y honores', correct: false },
      { label: 'Inercia, sueño, letargo, petrificación, sonambulismo y esperanza destruida', correct: true },
      { label: 'Matrimonio, alianza y servidumbre', correct: false },
    ],
    explanation:
      'Para la carta invertida, Waite indica inercia, sueño, letargo, petrificación, sonambulismo y esperanza destruida.',
    source: waitePartThree,
  },
])
