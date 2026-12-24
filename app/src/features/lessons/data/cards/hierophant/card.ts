import type { Card } from '../../types'

export const card: Card = {
  id: 'hierophant', name: 'El Hierofante', number: '5', numberLabel: '5', tomeId: 'major-arcana', tomeTitle: 'Arcanos mayores', edition: 'Rider-Waite-Smith · 1910',
  discover: { summary: 'El Hierofante representa el aprendizaje compartido, las tradiciones y los marcos que organizan una comunidad.', keywords: ['Tradición', 'Aprendizaje', 'Comunidad', 'Creencias'] },
  observe: [
    { id: 'triple-crown', position: { x: 50, y: 16 }, symbol: 'Triple corona', meaning: 'La figura ocupa una posición formal de autoridad religiosa.' },
    { id: 'crossed-keys', position: { x: 50, y: 84 }, symbol: 'Llaves cruzadas', meaning: 'El conocimiento y la interpretación se presentan como acceso mediado.' },
    { id: 'teaching-gesture', position: { x: 23, y: 25 }, symbol: 'Gesto de enseñanza', meaning: 'La carta muestra una doctrina que distingue lo visible y lo reservado.' },
    { id: 'two-disciples', position: { x: 84, y: 70 }, symbol: 'Dos personas ante la figura', meaning: 'La enseñanza ocurre dentro de una relación y una comunidad.' },
  ],
  image: { alt: 'El Hierofante, carta del tarot Rider-Waite-Smith ilustrada por Pamela Colman Smith', localPath: `${import.meta.env.BASE_URL}images/major-arcana/05-the-hierophant.png`, creator: 'Pamela Colman Smith', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_05_The_Hierophant.png', licenseName: 'Etiqueta de dominio público 1.0 Universal', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/deed.es' },
}
