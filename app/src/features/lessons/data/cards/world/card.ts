import { createMajorArcanaCard } from '../createMajorArcanaCard'

export const card = createMajorArcanaCard({
  id: 'world',
  name: 'El Mundo',
  number: 21,
  file: '21-the-world.png',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_21_The_World.png',
  summary:
    'El Mundo representa la plenitud, el cierre de un ciclo y la integración de todo lo aprendido.',
  keywords: ['Plenitud', 'Cierre', 'Integración', 'Logro'],
  observe: [
    { symbol: 'Corona de laurel', meaning: 'El ciclo completo que se abraza y se celebra.' },
    { symbol: 'Figura central', meaning: 'La danza del yo reconciliado consigo mismo.' },
    { symbol: 'Cuatro criaturas en las esquinas', meaning: 'Los elementos que sostienen la totalidad.' },
    { symbol: 'Varas y guirnalda', meaning: 'La continuidad del viaje que vuelve a empezar.' },
  ],
})
