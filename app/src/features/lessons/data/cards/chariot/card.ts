import type { Card } from '../../types'

export const card: Card = {
  id: 'chariot', name: 'El Carro', number: '7', numberLabel: '7', tomeId: 'major-arcana', tomeTitle: 'Arcanos mayores', edition: 'Rider-Waite-Smith · 1910',
  discover: { summary: 'El Carro representa la voluntad enfocada que conduce fuerzas distintas mediante disciplina y dirección.', keywords: ['Dirección', 'Voluntad', 'Disciplina', 'Avance'] },
  observe: [
    { id: 'upright-driver', position: { x: 48, y: 23 }, symbol: 'Conductor erguido', meaning: 'La figura dirige el movimiento con atención y propósito.' },
    { id: 'contrasting-sphinxes', position: { x: 73, y: 72 }, symbol: 'Esfinges de colores distintos', meaning: 'Fuerzas opuestas requieren coordinación para avanzar.' },
    { id: 'armor-and-canopy', position: { x: 69, y: 12 }, symbol: 'Coraza y dosel', meaning: 'La protección y los emblemas de autoridad enmarcan el trayecto.' },
    { id: 'distant-city', position: { x: 86, y: 43 }, symbol: 'Ciudad a la distancia', meaning: 'El movimiento se proyecta más allá del lugar de partida.' },
  ],
  image: { alt: 'El Carro, carta del tarot Rider-Waite-Smith ilustrada por Pamela Colman Smith', localPath: `${import.meta.env.BASE_URL}images/major-arcana/07-the-chariot.png`, creator: 'Pamela Colman Smith', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_07_The_Chariot.png', licenseName: 'Etiqueta de dominio público 1.0 Universal', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/deed.es' },
}
