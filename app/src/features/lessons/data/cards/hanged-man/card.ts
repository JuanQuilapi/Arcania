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
    { symbol: 'Cruz Tau', meaning: 'El árbol del sacrificio que está vivo y florece.' },
    { symbol: 'Postura invertida', meaning: 'La mirada que se transforma al cambiar de posición.' },
    { symbol: 'Nimbo sobre la cabeza', meaning: 'Iluminación que llega en la suspensión.' },
    { symbol: 'Cuerda y piernas cruzadas', meaning: 'Aceptación voluntaria del límite.' },
  ],
})
