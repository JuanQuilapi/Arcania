import type { Lesson } from '../../types'
import { waitePartTwo } from './sources'

export const foolIntermediateLesson: Lesson = {
  id: 'fool-intermediate',
  cardId: 'fool',
  level: 2,
  difficulty: 'intermediate',
  eyebrow: 'Nivel 2 · Intermedio',
  title: 'Descifra sus símbolos.',
  intro: 'Observa la postura, el rostro y los objetos del Loco para comprender lo que sugieren.',
  estimatedMinutes: 3,
  completionTitle: 'Los símbolos empiezan a hablar.',
  completionCopy: 'Ahora puedes leer los detalles de la imagen. El último nivel trabaja la interpretación y la adivinación.',
  questions: [
    {
      id: 'fool-intermediate-1',
      prompt: '¿Qué indica el movimiento del Loco?',
      choices: [
        { label: 'Su andar decidido se sugiere aunque esté detenido en ese instante', correct: true },
        { label: 'Ya ha saltado desde la altura', correct: false },
        { label: 'No hay indicios de que pueda caminar', correct: false },
      ],
      explanation: 'Waite aclara que su acto de caminar con entusiasmo sigue indicado, aunque en el momento representado está inmóvil.',
      source: waitePartTwo,
    },
    {
      id: 'fool-intermediate-2',
      prompt: '¿Qué expresa el rostro del Loco?',
      choices: [
        { label: 'Miedo ante la profundidad', correct: false },
        { label: 'Cansancio y desapego', correct: false },
        { label: 'Inteligencia y un sueño expectante', correct: true },
      ],
      explanation: 'Waite describe su rostro lleno de inteligencia y de un sueño expectante.',
      source: waitePartTwo,
    },
    {
      id: 'fool-intermediate-3',
      prompt: '¿Qué representan los signos tenues de su bolsa?',
      choices: [
        { label: 'Un mapa de los lugares que visitará', correct: false },
        { label: 'Muchos recuerdos subconscientes guardados en el alma', correct: true },
        { label: 'Una lista de riquezas que debe recuperar', correct: false },
      ],
      explanation: 'Según Waite, la bolsa está inscrita con signos tenues que muestran los numerosos recuerdos subconscientes guardados en el alma.',
      source: waitePartTwo,
    },
    {
      id: 'fool-intermediate-4',
      prompt: '¿Qué sabe el sol que brilla detrás del Loco?',
      choices: [
        { label: 'El número de cartas que quedan en la baraja', correct: false },
        { label: 'El nombre de su familia', correct: false },
        { label: 'De dónde viene, a dónde va y cómo volverá', correct: true },
      ],
      explanation: 'Waite escribe que el sol sabe de dónde viene, a dónde va y cómo regresará por otro camino después de muchos días.',
      source: waitePartTwo,
    },
    {
      id: 'fool-intermediate-5',
      prompt: '¿Cómo describe Waite al Loco en su viaje?',
      choices: [
        { label: 'Un príncipe del otro mundo que viaja por este', correct: true },
        { label: 'Un mendigo que ha perdido su camino', correct: false },
        { label: 'Un comerciante que busca fortuna', correct: false },
      ],
      explanation: 'Waite lo llama «un príncipe del otro mundo en sus viajes por este» y lo sitúa entre la gloria de la mañana.',
      source: waitePartTwo,
    },
  ],
}
