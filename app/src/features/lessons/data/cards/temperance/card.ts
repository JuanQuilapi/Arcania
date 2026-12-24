import { createMajorArcanaCard } from '../createMajorArcanaCard'

export const card = createMajorArcanaCard({
  id: 'temperance',
  name: 'La Templanza',
  number: 14,
  file: '14-temperance.png',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_14_Temperance.png',
  summary:
    'La Templanza representa la moderación, la armonía y la integración paciente de los contrarios.',
  keywords: ['Moderación', 'Armonía', 'Paciencia', 'Integración'],
  observe: [
    { symbol: 'Dos cálices', meaning: 'La mezcla medida de las esencias de la vida.' },
    { symbol: 'Pie en tierra y pie en agua', meaning: 'Equilibrio entre lo concreto y lo emocional.' },
    { symbol: 'Signo del sol en la frente', meaning: 'Claridad interior que guía la medida.' },
    { symbol: 'Sendero hacia la luz', meaning: 'El camino gradual hacia la plenitud.' },
  ],
})
