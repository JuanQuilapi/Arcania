import { createMajorArcanaCard } from '../createMajorArcanaCard'

export const card = createMajorArcanaCard({
  id: 'tower',
  name: 'La Torre',
  number: 16,
  file: '16-the-tower.png',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_16_The_Tower.png',
  summary:
    'La Torre representa la crisis que derriba lo falso y obliga a reconstruir sobre bases reales.',
  keywords: ['Crisis', 'Ruptura', 'Verdad', 'Reconstrucción'],
  observe: [
    { id: 'lightning', position: { x: 79, y: 12 }, symbol: 'Rayo', meaning: 'La sacudida súbita que revela lo que no sostenía.' },
    { id: 'falling-crown', position: { x: 27, y: 9 }, symbol: 'Corona que cae', meaning: 'El orgullo y el poder mal fundados que se derrumban.' },
    { id: 'falling-people', position: { x: 76, y: 58 }, symbol: 'Personas que caen', meaning: 'Las certezas y las identidades que se pierden.' },
    { id: 'tower-on-rock', position: { x: 46, y: 43 }, symbol: 'Torre sobre la roca', meaning: 'La estructura que se creía firme y se muestra frágil.' },
  ],
})
