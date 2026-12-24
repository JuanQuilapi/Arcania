import { createMajorArcanaCard } from '../createMajorArcanaCard'

export const card = createMajorArcanaCard({
  id: 'devil',
  name: 'El Diablo',
  number: 15,
  file: '15-the-devil.png',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_15_The_Devil.png',
  summary:
    'El Diablo representa los apegos, los miedos y las ataduras que se sostienen por decisión propia.',
  keywords: ['Apego', 'Tentación', 'Sombra', 'Libertad'],
  observe: [
    { id: 'winged-goat', position: { x: 74, y: 32 }, symbol: 'Macho cabrío con alas de murciélago', meaning: 'La energía instintiva que se impone sobre el altar.' },
    { id: 'loose-chains', position: { x: 49, y: 73 }, symbol: 'Cadenas flojas', meaning: 'Ataduras que pueden soltarse si se reconoce el poder propio.' },
    { id: 'inverted-torch', position: { x: 88, y: 63 }, symbol: 'Antorcha invertida', meaning: 'El deseo que se dirige hacia la materia.' },
    { id: 'inverted-pentagram', position: { x: 49, y: 9 }, symbol: 'Pentagrama invertido', meaning: 'El orden espiritual trastocado por el apego.' },
  ],
})
