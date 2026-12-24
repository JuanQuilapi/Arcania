import { createMajorArcanaCard } from '../createMajorArcanaCard'

export const card = createMajorArcanaCard({
  id: 'moon',
  name: 'La Luna',
  number: 18,
  file: '18-the-moon.png',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_18_The_Moon.png',
  summary:
    'La Luna representa la intuición, los temores y el camino incierto que se recorre con luz reflejada.',
  keywords: ['Intuición', 'Temor', 'Incertidumbre', 'Sueño'],
  observe: [
    { symbol: 'Luna creciente', meaning: 'La luz indirecta que ilumina solo una parte.' },
    { symbol: 'Perro y lobo', meaning: 'Los miedos de la mente natural ante lo desconocido.' },
    { symbol: 'Camino entre torres', meaning: 'El umbral hacia lo que aún no se comprende.' },
    { symbol: 'Cangrejo que emerge', meaning: 'Lo profundo que asoma desde el inconsciente.' },
  ],
})
