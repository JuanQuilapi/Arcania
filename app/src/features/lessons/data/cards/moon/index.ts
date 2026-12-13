import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const moonLesson = createBasicLesson('moon', 'La Luna', [
  {
    id: 'moon-basic-1',
    prompt: '¿Hacia qué lado crece la luna de la carta?',
    choices: [
      { label: 'Hacia la derecha del observador, el lado de la misericordia', correct: true },
      { label: 'Hacia la izquierda del observador, el lado de la severidad', correct: false },
      { label: 'La luna está llena, sin distinción de lados', correct: false },
    ],
    explanation:
      'La luna crece en el llamado lado de la misericordia, a la derecha del observador, y tiene dieciséis rayos principales.',
    source: waitePartTwo,
  },
  {
    id: 'moon-basic-2',
    prompt: '¿Qué representan el perro y el lobo?',
    choices: [
      { label: 'Los miedos de la mente natural ante el lugar de salida', correct: true },
      { label: 'El guardián y el guía del camino', correct: false },
      { label: 'Las pasiones domesticadas por la razón', correct: false },
    ],
    explanation:
      'El perro y el lobo son los miedos de la mente natural ante aquel lugar de salida, cuando solo hay luz reflejada para guiarla.',
    source: waitePartTwo,
  },
  {
    id: 'moon-basic-3',
    prompt: '¿Qué tipo de vida representa esta carta?',
    choices: [
      { label: 'La vida de la imaginación, aparte de la vida del espíritu', correct: true },
      { label: 'La vida del espíritu en plena luz', correct: false },
      { label: 'La vida material de la abundancia', correct: false },
    ],
    explanation:
      'La carta representa la vida de la imaginación aparte de la vida del espíritu; la luz intelectual es solo un reflejo.',
    source: waitePartTwo,
  },
  {
    id: 'moon-basic-4',
    prompt: '¿Qué significados adivinatorios tiene La Luna al derecho?',
    choices: [
      { label: 'Enemigos ocultos, peligro, calumnia, oscuridad, terror, engaño y error', correct: true },
      { label: 'Amor, belleza y atracción', correct: false },
      { label: 'Éxito, recompensa y viaje', correct: false },
    ],
    explanation:
      'Waite enumera enemigos ocultos, peligro, calumnia, oscuridad, terror, engaño, fuerzas ocultas y error.',
    source: waitePartThree,
  },
  {
    id: 'moon-basic-5',
    prompt: '¿Qué significados corresponden a La Luna invertida?',
    choices: [
      { label: 'Poder, energía y coraje', correct: false },
      { label: 'Inestabilidad, inconstancia, silencio y engaños de menor grado', correct: true },
      { label: 'Matrimonio, alianza y cautiverio', correct: false },
    ],
    explanation:
      'Para la carta invertida, Waite indica inestabilidad, inconstancia, silencio y grados menores de engaño y error.',
    source: waitePartThree,
  },
])
