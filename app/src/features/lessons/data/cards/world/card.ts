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
    { id: 'laurel-wreath', position: { x: 13, y: 55 }, symbol: 'Corona de laurel', meaning: 'El ciclo completo que se abraza y se celebra.' },
    { id: 'central-dancer', position: { x: 54, y: 56 }, symbol: 'Figura central', meaning: 'La danza del yo reconciliado consigo mismo.' },
    { id: 'four-corner-creatures', position: { x: 81, y: 78 }, symbol: 'Cuatro criaturas en las esquinas', meaning: 'Los elementos que sostienen la totalidad.' },
    { id: 'wands-and-garland', position: { x: 74, y: 45 }, symbol: 'Varas y guirnalda', meaning: 'La continuidad del viaje que vuelve a empezar.' },
  ],
})
