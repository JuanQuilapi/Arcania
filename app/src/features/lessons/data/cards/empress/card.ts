import type { Card } from '../../types'

export const card: Card = {
  id: 'empress', name: 'La Emperatriz', number: '3', numberLabel: '3', tomeId: 'major-arcana',
  tomeTitle: 'Arcanos mayores', edition: 'Rider-Waite-Smith · 1910',
  discover: { summary: 'La Emperatriz representa el cuidado creativo, la fertilidad y la abundancia que se sostiene al nutrir la vida.', keywords: ['Creatividad', 'Cuidado', 'Abundancia', 'Naturaleza'] },
  observe: [
    { id: 'star-crown', position: { x: 44, y: 16 }, symbol: 'Corona de doce estrellas', meaning: 'Una imagen de ciclos y amplitud dentro del paisaje natural.' },
    { id: 'wheat-field', position: { x: 55, y: 84 }, symbol: 'Campo de trigo', meaning: 'La cosecha sugiere crecimiento y sustento.' },
    { id: 'venus-shield', position: { x: 26, y: 65 }, symbol: 'Escudo de Venus', meaning: 'Asocia la escena con belleza, vínculo y placer.' },
    { id: 'flowing-water', position: { x: 91, y: 61 }, symbol: 'Agua que fluye', meaning: 'Evoca continuidad y una relación viva con el entorno.' },
  ],
  image: { alt: 'La Emperatriz, carta del tarot Rider-Waite-Smith ilustrada por Pamela Colman Smith', localPath: `${import.meta.env.BASE_URL}images/major-arcana/03-the-empress.png`, creator: 'Pamela Colman Smith', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_03_The_Empress.png', licenseName: 'Etiqueta de dominio público 1.0 Universal', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/deed.es' },
}
