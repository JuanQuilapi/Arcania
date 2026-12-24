import { createMajorArcanaCard } from '../createMajorArcanaCard'

export const card = createMajorArcanaCard({
  id: 'hermit',
  name: 'El Ermitaño',
  number: 9,
  file: '09-the-hermit.png',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_09_The_Hermit.png',
  summary:
    'El Ermitaño representa la búsqueda interior, la prudencia y la luz que se comparte desde la experiencia.',
  keywords: ['Introspección', 'Prudencia', 'Soledad', 'Guía'],
  observe: [
    { id: 'star-lantern', position: { x: 14, y: 23 }, symbol: 'Linterna con estrella', meaning: 'La luz interior que orienta en la oscuridad.' },
    { id: 'beacon-on-the-height', symbol: 'Faro en la eminencia', meaning: 'La experiencia que sirve de referencia a otros.' },
    { id: 'cloak-and-staff', position: { x: 41, y: 55 }, symbol: 'Manto y bastón', meaning: 'Retiro, protección y apoyo para el camino.' },
    { id: 'snowy-summit', position: { x: 66, y: 86 }, symbol: 'Cumbre nevada', meaning: 'La altura que se alcanza tras la renuncia.' },
  ],
})
