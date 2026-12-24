import type { Card } from '../../types'

export const card: Card = {
  id: 'emperor', name: 'El Emperador', number: '4', numberLabel: '4', tomeId: 'major-arcana', tomeTitle: 'Arcanos mayores', edition: 'Rider-Waite-Smith · 1910',
  discover: { summary: 'El Emperador representa estructura, autoridad y la responsabilidad de sostener un orden.', keywords: ['Estructura', 'Autoridad', 'Estabilidad', 'Responsabilidad'] },
  observe: [
    { id: 'stone-throne', position: { x: 26, y: 67 }, symbol: 'Trono de piedra', meaning: 'La firmeza puede ofrecer soporte y también límites.' },
    { id: 'scepter-and-orb', position: { x: 17, y: 36 }, symbol: 'Cetro y globo', meaning: 'La autoridad se vincula con gobierno y responsabilidad concreta.' },
    { id: 'rams', position: { x: 80, y: 13 }, symbol: 'Carneros en el trono', meaning: 'El mando aparece asociado con iniciativa y determinación.' },
    { id: 'barren-mountains', position: { x: 89, y: 36 }, symbol: 'Montañas áridas', meaning: 'El paisaje contrasta con la fertilidad de la Emperatriz.' },
  ],
  image: { alt: 'El Emperador, carta del tarot Rider-Waite-Smith ilustrada por Pamela Colman Smith', localPath: `${import.meta.env.BASE_URL}images/major-arcana/04-the-emperor.png`, creator: 'Pamela Colman Smith', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_04_The_Emperor.png', licenseName: 'Etiqueta de dominio público 1.0 Universal', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/deed.es' },
}
