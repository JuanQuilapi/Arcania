import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const magicianLesson = createBasicLesson('magician', 'El Mago', [
  {
    id: 'magician-basic-1',
    prompt: '¿Qué signo aparece sobre la cabeza del Mago?',
    choices: [
      { label: 'Una corona de doce estrellas', correct: false },
      { label: 'El signo del Espíritu Santo, semejante a un 8 horizontal', correct: true },
      { label: 'Una media luna creciente', correct: false },
    ],
    explanation:
      'Waite describe sobre su cabeza el misterioso signo del Espíritu Santo, el signo de la vida, semejante a un 8 horizontal.',
    source: waitePartTwo,
  },
  {
    id: 'magician-basic-2',
    prompt: '¿Qué sugiere el doble gesto de las manos del Mago?',
    choices: [
      { label: 'La vara al cielo y la mano izquierda hacia la tierra: el descenso de la gracia y la luz', correct: true },
      { label: 'El rechazo de los poderes del espíritu', correct: false },
      { label: 'La renuncia a los bienes materiales', correct: false },
    ],
    explanation:
      'La vara se alza hacia el cielo y la mano izquierda señala la tierra; el signo muestra el descenso de la gracia, la virtud y la luz desde lo alto hacia lo bajo.',
    source: waitePartTwo,
  },
  {
    id: 'magician-basic-3',
    prompt: '¿Qué hay sobre la mesa del Mago?',
    choices: [
      { label: 'Una balanza y una espada', correct: false },
      { label: 'Una copa y una llave dorada', correct: false },
      { label: 'Los símbolos de los cuatro palos del Tarot', correct: true },
    ],
    explanation:
      'Sobre la mesa están los símbolos de los cuatro palos, que significan los elementos de la vida natural.',
    source: waitePartTwo,
  },
  {
    id: 'magician-basic-4',
    prompt: 'Según Waite, ¿qué significados adivinatorios tiene el Mago al derecho?',
    choices: [
      { label: 'Locura, manía y frenesí', correct: false },
      { label: 'Habilidad, diplomacia, sutileza, confianza y voluntad', correct: true },
      { label: 'Secretos, misterio y silencio', correct: false },
    ],
    explanation:
      'Waite enumera habilidad, diplomacia, destreza, sutileza, confianza y voluntad, entre otros significados.',
    source: waitePartThree,
  },
  {
    id: 'magician-basic-5',
    prompt: '¿Qué significados corresponden al Mago invertido?',
    choices: [
      { label: 'Médico, mago, enfermedad mental, desgracia e inquietud', correct: true },
      { label: 'Fuerza, energía y coraje', correct: false },
      { label: 'Equidad, rectitud y probidad', correct: false },
    ],
    explanation:
      'Para la carta invertida, Waite indica médico, mago, enfermedad mental, desgracia e inquietud.',
    source: waitePartThree,
  },
])
