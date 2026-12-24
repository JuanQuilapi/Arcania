import type { Card } from '../../types'

export const foolCard: Card = {
  id: 'fool',
  name: 'El Loco',
  number: '0',
  numberLabel: 'Cero',
  tomeId: 'major-arcana',
  tomeTitle: 'Arcanos mayores',
  edition: 'Rider–Waite–Smith · 1910',
  discover: {
    summary:
      'El Loco representa nuevos comienzos, libertad y confianza para dar un paso hacia lo desconocido.',
    keywords: ['Libertad', 'Aventura', 'Inocencia', 'Potencial'],
  },
  observe: [
    {
      id: 'white-dog',
      symbol: 'Perro blanco',
      meaning: 'Instinto protector que acompaña y advierte durante el camino.',
      position: { x: 80, y: 71.5 },
    },
    {
      id: 'precipice',
      symbol: 'Precipicio',
      meaning: 'Umbral entre lo conocido y el salto de fe hacia una nueva etapa.',
      position: { x: 53, y: 82 },
    },
    {
      id: 'white-rose',
      symbol: 'Rosa blanca',
      meaning: 'Pureza de intención y apertura para vivir una experiencia sin prejuicios.',
      position: { x: 87, y: 28 },
    },
    {
      id: 'sun',
      symbol: 'Sol',
      meaning: 'Claridad y energía vital que iluminan el inicio del viaje.',
      position: { x: 48.5, y: 6.8 },
    },
  ],
  image: {
    alt: 'El Loco, carta del tarot Rider–Waite–Smith ilustrada por Pamela Colman Smith',
    localPath: `${import.meta.env.BASE_URL}images/the-fool-rws.png`,
    creator: 'Pamela Colman Smith',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_Fool_(Rider-Waite_Smith_tarot_deck).png',
    licenseName: 'Etiqueta de dominio público 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/deed.es',
  },
}
