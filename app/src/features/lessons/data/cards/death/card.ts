import { createMajorArcanaCard } from '../createMajorArcanaCard'

export const card = createMajorArcanaCard({
  id: 'death',
  name: 'La Muerte',
  number: 13,
  file: '13-death.png',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_13_Death.png',
  summary:
    'La Muerte representa el cierre de una etapa y la transformación que abre paso a lo que sigue.',
  keywords: ['Cierre', 'Transformación', 'Renacimiento', 'Desapego'],
  observe: [
    { id: 'black-standard-rider', position: { x: 21, y: 28 }, symbol: 'Jinete con estandarte negro', meaning: 'El cambio que avanza sin detenerse.' },
    { id: 'mystic-rose', position: { x: 62, y: 16 }, symbol: 'Rosa mística', meaning: 'La vida que persiste dentro de la transformación.' },
    { id: 'sun-between-pillars', position: { x: 85, y: 41 }, symbol: 'Sol entre las columnas', meaning: 'La inmortalidad que se asoma al final del ciclo.' },
    { id: 'fallen-figures', position: { x: 19, y: 81 }, symbol: 'Figuras que caen', meaning: 'Todo lo que debe dejar su lugar para que lo nuevo nazca.' },
  ],
})
