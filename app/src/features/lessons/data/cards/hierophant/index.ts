import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const hierophantLesson = createBasicLesson('hierophant', 'El Hierofante', [
  {
    id: 'hierophant-basic-1',
    prompt: '¿Qué tipo de corona lleva el Hierofante?',
    choices: [
      { label: 'Una corona de doce estrellas', correct: false },
      { label: 'Una corona triple', correct: true },
      { label: 'Una diadema con cuernos', correct: false },
    ],
    explanation: 'Waite describe al Hierofante con la corona triple, sentado entre dos columnas.',
    source: waitePartTwo,
  },
  {
    id: 'hierophant-basic-2',
    prompt: '¿Qué hay a los pies del Hierofante?',
    choices: [
      { label: 'Una media luna y un rollo', correct: false },
      { label: 'Un león encadenado', correct: false },
      { label: 'Las llaves cruzadas', correct: true },
    ],
    explanation:
      'A sus pies están las llaves cruzadas, y dos ministros sacerdotales con alba se arrodillan ante él.',
    source: waitePartTwo,
  },
  {
    id: 'hierophant-basic-3',
    prompt: '¿Qué distingue el signo que hace el Hierofante con la mano derecha?',
    choices: [
      { label: 'Lo manifiesto y lo oculto de la doctrina', correct: true },
      { label: 'El pasado y el futuro', correct: false },
      { label: 'El cielo y la tierra', correct: false },
    ],
    explanation:
      'El signo se llama de esoterismo y distingue entre la parte manifiesta y la parte oculta de la doctrina.',
    source: waitePartTwo,
  },
  {
    id: 'hierophant-basic-4',
    prompt: '¿Qué significados adivinatorios tiene el Hierofante al derecho?',
    choices: [
      { label: 'Matrimonio, alianza, cautiverio, servidumbre, misericordia e inspiración', correct: true },
      { label: 'Poder, energía y coraje', correct: false },
      { label: 'Pérdida, robo y abandono', correct: false },
    ],
    explanation:
      'Waite enumera matrimonio, alianza, cautiverio y servidumbre; según otra lectura, misericordia y bondad, inspiración y el hombre a quien recurre el consultante.',
    source: waitePartThree,
  },
  {
    id: 'hierophant-basic-5',
    prompt: '¿Qué significados corresponden al Hierofante invertido?',
    choices: [
      { label: 'Ruina, calamidad y desgracia', correct: false },
      { label: 'Sociedad, buen entendimiento, concordia, exceso de bondad y debilidad', correct: true },
      { label: 'Locura, manía y delirio', correct: false },
    ],
    explanation:
      'Para la carta invertida, Waite indica sociedad, buen entendimiento, concordia, exceso de bondad y debilidad.',
    source: waitePartThree,
  },
])
