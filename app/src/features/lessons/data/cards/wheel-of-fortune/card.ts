import { createMajorArcanaCard } from '../createMajorArcanaCard'

export const card = createMajorArcanaCard({
  id: 'wheel-of-fortune',
  name: 'La Rueda de la Fortuna',
  number: 10,
  file: '10-wheel-of-fortune.png',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_10_Wheel_of_Fortune.png',
  summary:
    'La Rueda de la Fortuna representa los ciclos, el cambio y la oportunidad que llega con el movimiento.',
  keywords: ['Ciclos', 'Cambio', 'Destino', 'Oportunidad'],
  observe: [
    { id: 'rota-wheel', position: { x: 49, y: 49 }, symbol: 'Rueda con Rota', meaning: 'El giro constante de la vida y la fortuna.' },
    { id: 'sphinx', position: { x: 54, y: 24 }, symbol: 'Esfinge', meaning: 'Equilibrio y enigma en medio del movimiento.' },
    { id: 'ezekiel-creatures', position: { x: 17, y: 77 }, symbol: 'Cuatro criaturas de Ezequiel', meaning: 'Los elementos y las estaciones que sostienen el ciclo.' },
    { id: 'typhon-serpent', position: { x: 14, y: 51 }, symbol: 'Typhon en forma de serpiente', meaning: 'La fuerza descendente que arrastra y transforma.' },
  ],
})
