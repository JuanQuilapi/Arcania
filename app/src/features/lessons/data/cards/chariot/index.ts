import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const chariotLesson = createBasicLesson('chariot', 'El Carro', [
  {
    id: 'chariot-basic-1',
    prompt: '¿Qué lleva el conductor del Carro en la mano?',
    choices: [
      { label: 'Una espada desenvainada', correct: true },
      { label: 'Un cetro con un globo', correct: false },
      { label: 'Una antorcha invertida', correct: false },
    ],
    explanation: 'Waite describe una figura erguida y principesca que lleva una espada desenvainada.',
    source: waitePartTwo,
  },
  {
    id: 'chariot-basic-2',
    prompt: '¿Qué animales tiran de su carro?',
    choices: [
      { label: 'Dos caballos blancos', correct: false },
      { label: 'Dos esfinges', correct: true },
      { label: 'Dos leones', correct: false },
    ],
    explanation:
      'Waite acepta la variación de Éliphas Lévi: dos esfinges son las que tiran de su carro.',
    source: waitePartTwo,
  },
  {
    id: 'chariot-basic-3',
    prompt: '¿Qué representa el Carro por encima de todo?',
    choices: [
      { label: 'El triunfo en la mente', correct: true },
      { label: 'La fertilidad de la tierra', correct: false },
      { label: 'El silencio del templo', correct: false },
    ],
    explanation: 'Waite afirma que el Carro es, por encima de todo, el triunfo en la mente.',
    source: waitePartTwo,
  },
  {
    id: 'chariot-basic-4',
    prompt: '¿Qué significados adivinatorios tiene el Carro al derecho?',
    choices: [
      { label: 'Auxilio, providencia, guerra, triunfo, presunción y venganza', correct: true },
      { label: 'Amor, belleza y atracción', correct: false },
      { label: 'Economía, moderación y frugalidad', correct: false },
    ],
    explanation:
      'Waite enumera auxilio y providencia; también guerra, triunfo, presunción, venganza y problemas.',
    source: waitePartThree,
  },
  {
    id: 'chariot-basic-5',
    prompt: '¿Qué significados corresponden al Carro invertido?',
    choices: [
      { label: 'Éxito, recompensa y viaje', correct: false },
      { label: 'Disturbios, disputas, litigios y derrota', correct: true },
      { label: 'Estabilidad, poder y protección', correct: false },
    ],
    explanation: 'Para la carta invertida, Waite indica disturbios, disputas, litigios y derrota.',
    source: waitePartThree,
  },
])
