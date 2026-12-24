import type { Card } from '../../types'

export const loversCard: Card = {
  id: 'lovers', name: 'Los Enamorados', number: '6', numberLabel: '6', tomeId: 'major-arcana', tomeTitle: 'Arcanos mayores', edition: 'Rider-Waite-Smith · 1910',
  discover: { summary: 'Los Enamorados representan vínculos y elecciones que ponen en juego atracción, valores y responsabilidad.', keywords: ['Vínculo', 'Elección', 'Valores', 'Atracción'] },
  observe: [
    { symbol: 'Dos figuras frente a frente', meaning: 'La relación se construye entre personas que pueden reconocerse.' },
    { symbol: 'Ángel sobre la pareja', meaning: 'El vínculo aparece acompañado por una influencia o bendición simbólica.' },
    { symbol: 'Árboles distintos', meaning: 'La escena reúne deseo, experiencia y posibilidades diferentes.' },
    { symbol: 'Paisaje abierto', meaning: 'La elección ocurre en un contexto amplio y no aislado.' },
  ],
  image: { alt: 'Los Enamorados, carta del tarot Rider-Waite-Smith ilustrada por Pamela Colman Smith', localPath: `${import.meta.env.BASE_URL}images/major-arcana/06-the-lovers.png`, creator: 'Pamela Colman Smith', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_06_The_Lovers.png', licenseName: 'Etiqueta de dominio público 1.0 Universal', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/deed.es' },
}
