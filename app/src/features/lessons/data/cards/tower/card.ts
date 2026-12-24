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
    { symbol: 'Rayo', meaning: 'La sacudida súbita que revela lo que no sostenía.' },
    { symbol: 'Corona que cae', meaning: 'El orgullo y el poder mal fundados que se derrumban.' },
    { symbol: 'Personas que caen', meaning: 'Las certezas y las identidades que se pierden.' },
    { symbol: 'Torre sobre la roca', meaning: 'La estructura que se creía firme y se muestra frágil.' },
  ],
})
