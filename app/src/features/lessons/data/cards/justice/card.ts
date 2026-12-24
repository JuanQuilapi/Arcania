import { createMajorArcanaCard } from '../createMajorArcanaCard'

export const card = createMajorArcanaCard({
  id: 'justice',
  name: 'La Justicia',
  number: 11,
  file: '11-justice.png',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_11_Justice.png',
  summary:
    'La Justicia representa el equilibrio, la verdad y la responsabilidad de cada acto.',
  keywords: ['Equilibrio', 'Verdad', 'Responsabilidad', 'Claridad'],
  observe: [
    { id: 'scales', position: { x: 89, y: 56 }, symbol: 'Balanza', meaning: 'Pesar los actos y sus consecuencias.' },
    { id: 'sword', position: { x: 16, y: 24 }, symbol: 'Espada', meaning: 'Decisión firme y corte con lo que no es justo.' },
    { id: 'justice-columns', position: { x: 86, y: 21 }, symbol: 'Columnas', meaning: 'El umbral entre dos mundos que la figura custodia.' },
    { id: 'crown-and-mantle', position: { x: 49, y: 29 }, symbol: 'Corona y manto', meaning: 'Autoridad moral que no se impone por la fuerza.' },
  ],
})
