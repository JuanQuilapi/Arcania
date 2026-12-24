import type { Card } from '../../types'

export const magicianCard: Card = {
  id: 'magician',
  name: 'El Mago',
  number: '1',
  numberLabel: '1',
  tomeId: 'major-arcana',
  tomeTitle: 'Arcanos mayores',
  edition: 'Rider-Waite-Smith · 1910',
  discover: {
    summary:
      'El Mago representa la voluntad consciente y la capacidad de canalizar los recursos disponibles para manifestar un propósito.',
    keywords: ['Voluntad', 'Habilidad', 'Manifestación', 'Poder'],
  },
  observe: [
    { symbol: 'Vara alzada', meaning: 'Conecta la voluntad con lo alto y dirige la energía hacia la manifestación.' },
    { symbol: 'Símbolos de los cuatro palos', meaning: 'Los elementos de la vida natural quedan a disposición del adepto.' },
    { symbol: 'Lemniscata sobre la cabeza', meaning: 'Signo de vida y eternidad del espíritu que se renueva.' },
    { symbol: 'Rosas y lirios', meaning: 'Cultivo de la aspiración y equilibrio entre deseo y pureza.' },
  ],
  image: {
    alt: 'El Mago, carta del tarot Rider-Waite-Smith ilustrada por Pamela Colman Smith',
    localPath: `${import.meta.env.BASE_URL}images/major-arcana/01-the-magician.png`,
    creator: 'Pamela Colman Smith',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_01_The_Magician.png',
    licenseName: 'Etiqueta de dominio público 1.0 Universal',
    licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/deed.es',
  },
}
