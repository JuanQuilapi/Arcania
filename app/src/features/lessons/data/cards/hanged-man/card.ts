import { createMajorArcanaCard } from '../createMajorArcanaCard'

export const card = createMajorArcanaCard({
  id: 'hanged-man',
  name: 'El Colgado',
  number: 12,
  file: '12-the-hanged-man.png',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_12_The_Hanged_Man.png',
  summary:
    'El Colgado representa la pausa fecunda, el cambio de perspectiva y el sacrificio que abre otra mirada.',
  keywords: ['Pausa', 'Perspectiva', 'Sacrificio', 'Revelación'],
  observe: [
    { id: 'tau-cross', position: { x: 21, y: 9 }, symbol: 'Cruz Tau', meaning: 'El árbol del sacrificio que está vivo y florece.' },
    { id: 'inverted-posture', position: { x: 46, y: 56 }, symbol: 'Postura invertida', meaning: 'La mirada que se transforma al cambiar de posición.' },
    { id: 'halo', position: { x: 57, y: 74 }, symbol: 'Nimbo sobre la cabeza', meaning: 'Iluminación que llega en la suspensión.' },
    { id: 'rope-and-crossed-legs', position: { x: 55, y: 19 }, symbol: 'Cuerda y piernas cruzadas', meaning: 'Aceptación voluntaria del límite.' },
  ],
})
