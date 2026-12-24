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
    { id: 'two-cups', position: { x: 55, y: 40 }, symbol: 'Dos cálices', meaning: 'La mezcla medida de las esencias de la vida.' },
    { id: 'land-and-water', position: { x: 52, y: 77 }, symbol: 'Pie en tierra y pie en agua', meaning: 'Equilibrio entre lo concreto y lo emocional.' },
    { id: 'solar-sign', position: { x: 46, y: 13 }, symbol: 'Signo del sol en la frente', meaning: 'Claridad interior que guía la medida.' },
    { id: 'path-to-light', position: { x: 25, y: 64 }, symbol: 'Sendero hacia la luz', meaning: 'El camino gradual hacia la plenitud.' },
  ],
})
