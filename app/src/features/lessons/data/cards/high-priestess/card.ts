import type { Card } from '../../types'

export const card: Card = {
  id: 'high-priestess',
  name: 'La Sacerdotisa',
  number: '2',
  numberLabel: '2',
  tomeId: 'major-arcana',
  tomeTitle: 'Arcanos mayores',
  edition: 'Rider-Waite-Smith · 1910',
  discover: {
    summary: 'La Sacerdotisa representa la escucha interior, el conocimiento intuitivo y aquello que aún no se revela.',
    keywords: ['Intuición', 'Misterio', 'Sabiduría', 'Silencio'],
  },
  observe: [
    { id: 'covered-scroll', position: { x: 49, y: 56 }, symbol: 'Rollo parcialmente cubierto', meaning: 'Parte del conocimiento se expresa y otra parte queda implícita.' },
    { id: 'contrasting-pillars', position: { x: 12, y: 41 }, symbol: 'Columnas claras y oscuras', meaning: 'El umbral sostiene fuerzas distintas sin reducirlas a una sola.' },
    { id: 'pomegranate-veil', position: { x: 69, y: 24 }, symbol: 'Velo con palmas y granadas', meaning: 'Un límite entre lo visible y aquello que todavía no se comprende.' },
    { id: 'crescent-at-feet', position: { x: 71, y: 80 }, symbol: 'Media luna', meaning: 'La imagen lunar acompaña una lectura de intuición y percepción indirecta.' },
  ],
  image: {
    alt: 'La Sacerdotisa, carta del tarot Rider-Waite-Smith ilustrada por Pamela Colman Smith',
    localPath: `${import.meta.env.BASE_URL}images/major-arcana/02-the-high-priestess.png`,
    creator: 'Pamela Colman Smith',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_02_The_High_Priestess.png',
    licenseName: 'Etiqueta de dominio público 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/deed.es',
  },
}
