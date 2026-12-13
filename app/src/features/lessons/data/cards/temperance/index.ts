import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const temperanceLesson = createBasicLesson('temperance', 'La Templanza', [
  {
    id: 'temperance-basic-1',
    prompt: '¿Qué hace el ángel de La Templanza?',
    choices: [
      { label: 'Vierte las esencias de la vida de un cáliz a otro', correct: true },
      { label: 'Sostiene una balanza y una espada', correct: false },
      { label: 'Cierra las fauces de un león', correct: false },
    ],
    explanation:
      'El ángel vierte las esencias de la vida de cáliz a cáliz, con un pie en la tierra y otro sobre las aguas.',
    source: waitePartTwo,
  },
  {
    id: 'temperance-basic-2',
    prompt: '¿Qué signo lleva el ángel en la frente?',
    choices: [
      { label: 'El signo del sol', correct: true },
      { label: 'Un pentagrama invertido', correct: false },
      { label: 'Una media luna', correct: false },
    ],
    explanation:
      'El ángel lleva el signo del sol en la frente y, en el pecho, el cuadrado y el triángulo del septenario.',
    source: waitePartTwo,
  },
  {
    id: 'temperance-basic-3',
    prompt: '¿Por qué se llama Templanza a esta carta?',
    choices: [
      { label: 'Porque tempera, combina y armoniza las naturalezas psíquica y material', correct: true },
      { label: 'Porque representa los cambios de estación', correct: false },
      { label: 'Porque simboliza el genio del sol', correct: false },
    ],
    explanation:
      'Se llama Templanza porque, cuando su regla gobierna la conciencia, tempera, combina y armoniza las naturalezas psíquica y material.',
    source: waitePartTwo,
  },
  {
    id: 'temperance-basic-4',
    prompt: '¿Qué significados adivinatorios tiene La Templanza al derecho?',
    choices: [
      { label: 'Economía, moderación, frugalidad, gestión y acomodación', correct: true },
      { label: 'Ruina, calamidad y desgracia', correct: false },
      { label: 'Locura, manía y frenesí', correct: false },
    ],
    explanation:
      'Waite enumera economía, moderación, frugalidad, gestión y acomodación.',
    source: waitePartThree,
  },
  {
    id: 'temperance-basic-5',
    prompt: '¿Qué significados corresponden a La Templanza invertida?',
    choices: [
      { label: 'Auxilio, providencia y triunfo', correct: false },
      { label: 'Cosas de iglesias, religiones y sacerdocio; desunión e intereses en competencia', correct: true },
      { label: 'Fertilidad, acción e iniciativa', correct: false },
    ],
    explanation:
      'Para la carta invertida, Waite indica cosas conectadas con iglesias, religiones, sectas y el sacerdocio; también desunión, combinaciones desafortunadas e intereses en competencia.',
    source: waitePartThree,
  },
])
