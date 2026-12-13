import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const starLesson = createBasicLesson('star', 'La Estrella', [
  {
    id: 'star-basic-1',
    prompt: '¿Cómo es la gran estrella de la carta?',
    choices: [
      { label: 'Radiante, de ocho rayos, rodeada de siete estrellas menores', correct: true },
      { label: 'De cinco puntas, sin estrellas alrededor', correct: false },
      { label: 'De doce rayos, con una media luna debajo', correct: false },
    ],
    explanation:
      'Una gran estrella radiante de ocho rayos está rodeada por siete estrellas menores, también de ocho rayos.',
    source: waitePartTwo,
  },
  {
    id: 'star-basic-2',
    prompt: '¿Qué hace la figura femenina de la carta?',
    choices: [
      { label: 'Vierte el Agua de la Vida de dos jarras sobre mar y tierra', correct: true },
      { label: 'Sostiene una balanza y una espada', correct: false },
      { label: 'Cierra las fauces de un león', correct: false },
    ],
    explanation:
      'Desnuda, con la rodilla izquierda en tierra y el pie derecho sobre el agua, vierte el Agua de la Vida de dos grandes jarras.',
    source: waitePartTwo,
  },
  {
    id: 'star-basic-3',
    prompt: '¿Qué figuras aparecen en el paisaje detrás de ella?',
    choices: [
      { label: 'Un perro y un lobo', correct: false },
      { label: 'Un terreno que asciende y un arbusto o árbol donde se posa un pájaro', correct: true },
      { label: 'Dos torres y un sendero', correct: false },
    ],
    explanation:
      'Detrás de ella se eleva el terreno y, a la derecha, un arbusto o árbol sobre el que se posa un pájaro.',
    source: waitePartTwo,
  },
  {
    id: 'star-basic-4',
    prompt: '¿Qué significados adivinatorios tiene La Estrella al derecho?',
    choices: [
      { label: 'Pérdida, robo, privación y abandono; otra lectura dice esperanza y perspectivas brillantes', correct: true },
      { label: 'Guerra, triunfo y venganza', correct: false },
      { label: 'Fin, mortalidad y corrupción', correct: false },
    ],
    explanation:
      'Waite enumera pérdida, robo, privación y abandono; otra lectura añade esperanza y perspectivas brillantes.',
    source: waitePartThree,
  },
  {
    id: 'star-basic-5',
    prompt: '¿Qué significados corresponden a La Estrella invertida?',
    choices: [
      { label: 'Auxilio, providencia y triunfo', correct: false },
      { label: 'Arrogancia, soberbia e impotencia', correct: true },
      { label: 'Fertilidad, acción e iniciativa', correct: false },
    ],
    explanation: 'Para la carta invertida, Waite indica arrogancia, soberbia e impotencia.',
    source: waitePartThree,
  },
])
