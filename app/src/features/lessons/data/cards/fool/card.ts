import type { Card } from '../../types'

export const foolCard: Card = {
  id: 'fool',
  name: 'El Loco',
  number: '0',
  numberLabel: 'Cero',
  tomeId: 'major-arcana',
  tomeTitle: 'Arcanos mayores',
  edition: 'Rider–Waite–Smith · 1910',
  image: {
    alt: 'El Loco, carta del tarot Rider–Waite–Smith ilustrada por Pamela Colman Smith',
    localPath: `${import.meta.env.BASE_URL}images/the-fool-rws.png`,
    creator: 'Pamela Colman Smith',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_Fool_(Rider-Waite_Smith_tarot_deck).png',
    licenseName: 'Etiqueta de dominio público 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/deed.es',
  },
}
