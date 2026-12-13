import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const towerLesson = createBasicLesson('tower', 'La Torre', [
  {
    id: 'tower-basic-1',
    prompt: '¿Qué representa La Torre, según Waite?',
    choices: [
      { label: 'La ruina de la Casa de la Vida cuando el mal ha prevalecido', correct: true },
      { label: 'La construcción de un templo nuevo', correct: false },
      { label: 'La caída de una ciudad amurallada', correct: false },
    ],
    explanation:
      'Waite coincide con Grand Orient en que es la ruina de la Casa de la Vida cuando el mal ha prevalecido en ella.',
    source: waitePartTwo,
  },
  {
    id: 'tower-basic-2',
    prompt: '¿A qué Casa se refiere más concretamente la carta?',
    choices: [
      { label: 'A una Casa de Doctrina verdadera', correct: false },
      { label: 'A una Casa de Falsedad', correct: true },
      { label: 'A la Casa del Emperador', correct: false },
    ],
    explanation:
      'Waite entiende que la referencia principal es a una Casa de Falsedad, y que la carta ilustra el desgarramiento de una Casa de Doctrina.',
    source: waitePartTwo,
  },
  {
    id: 'tower-basic-3',
    prompt: '¿Qué dos personas sufren la catástrofe de La Torre?',
    choices: [
      { label: 'El rey y la reina', correct: false },
      { label: 'El hijo y la hija', correct: false },
      { label: 'La palabra literal anulada y su falsa interpretación', correct: true },
    ],
    explanation:
      'Para Waite, las dos personas son la palabra literal hecha vana y su falsa interpretación.',
    source: waitePartTwo,
  },
  {
    id: 'tower-basic-4',
    prompt: '¿Qué significados adivinatorios tiene La Torre al derecho?',
    choices: [
      { label: 'Miseria, angustia, indigencia, adversidad, calamidad, desgracia y ruina', correct: true },
      { label: 'Amor, belleza y atracción', correct: false },
      { label: 'Poder, energía y coraje', correct: false },
    ],
    explanation:
      'Waite enumera miseria, angustia, indigencia, adversidad, calamidad, desgracia, engaño y ruina; es una carta de catástrofe imprevista.',
    source: waitePartThree,
  },
  {
    id: 'tower-basic-5',
    prompt: '¿Qué significados corresponden a La Torre invertida?',
    choices: [
      { label: 'Fertilidad, acción e iniciativa', correct: false },
      { label: 'Lo mismo en menor grado; también opresión, prisión y tiranía', correct: true },
      { label: 'Éxito asegurado y recompensa', correct: false },
    ],
    explanation:
      'Para la carta invertida, Waite indica, según una lectura, lo mismo en menor grado; también opresión, prisión y tiranía.',
    source: waitePartThree,
  },
])
