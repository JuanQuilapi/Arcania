import type { Lesson } from '../../types'
import { waitePartTwo } from './sources'

export const foolBasicLesson: Lesson = {
  id: 'fool-basic',
  cardId: 'fool',
  level: 1,
  difficulty: 'basic',
  eyebrow: 'Nivel 1 · Básico',
  title: 'Conoce al Loco.',
  intro: 'Comienza en cero con cinco preguntas sobre la imagen y los significados básicos de la carta.',
  estimatedMinutes: 2,
  completionTitle: 'Un comienzo bien considerado.',
  completionCopy: 'Ya reconoces los elementos esenciales del Loco. El siguiente nivel profundiza en sus símbolos.',
  questions: [
    {
      id: 'fool-basic-1',
      prompt: '¿Qué número asigna Waite al Loco?',
      choices: [
        { label: 'Veintiuno', correct: false },
        { label: 'Cero', correct: true },
        { label: 'Veintidós', correct: false },
      ],
      explanation: 'Waite titula esta carta «Cero» y la presenta como una carta sin número dentro de la secuencia.',
      source: waitePartTwo,
    },
    {
      id: 'fool-basic-2',
      prompt: '¿Dónde se detiene el joven de la carta?',
      choices: [
        { label: 'Al borde de un precipicio entre las grandes alturas', correct: true },
        { label: 'En el centro de una ciudad amurallada', correct: false },
        { label: 'Al pie de una montaña, junto a un río', correct: false },
      ],
      explanation: 'Waite describe a un joven que hace una pausa al borde de un precipicio entre las grandes alturas del mundo.',
      source: waitePartTwo,
    },
    {
      id: 'fool-basic-3',
      prompt: '¿Qué lleva el Loco en una de sus manos?',
      choices: [
        { label: 'Una espada', correct: false },
        { label: 'Una moneda de oro', correct: false },
        { label: 'Una rosa', correct: true },
      ],
      explanation: 'En la descripción de Waite, lleva una rosa en una mano y una vara costosa en la otra.',
      source: waitePartTwo,
    },
    {
      id: 'fool-basic-4',
      prompt: '¿Qué animal acompaña al Loco?',
      choices: [
        { label: 'Un caballo blanco', correct: false },
        { label: 'Un perro que salta', correct: true },
        { label: 'Un cuervo posado en su hombro', correct: false },
      ],
      explanation: 'Waite señala que el perro sigue saltando mientras el joven permanece detenido.',
      source: waitePartTwo,
    },
    {
      id: 'fool-basic-5',
      prompt: 'Según Waite, ¿qué representa el Loco?',
      choices: [
        { label: 'El espíritu en busca de experiencia', correct: true },
        { label: 'El guardián de los misterios', correct: false },
        { label: 'El juez del mundo material', correct: false },
      ],
      explanation: 'Waite lo describe como «el espíritu en busca de experiencia» y como «el viaje hacia afuera».',
      source: waitePartTwo,
    },
  ],
}
