import { createMajorArcanaCard } from '../createMajorArcanaCard'

export const card = createMajorArcanaCard({
  id: 'star',
  name: 'La Estrella',
  number: 17,
  file: '17-the-star.png',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_17_The_Star.png',
  summary:
    'La Estrella representa la esperanza, la sanación y la confianza que vuelve después de la tormenta.',
  keywords: ['Esperanza', 'Sanación', 'Inspiración', 'Confianza'],
  observe: [
    { symbol: 'Gran estrella de ocho rayos', meaning: 'La luz que guía y renueva la fe.' },
    { symbol: 'Dos jarras de agua', meaning: 'La energía que se reparte entre lo consciente y lo profundo.' },
    { symbol: 'Desnudez serena', meaning: 'Autenticidad y transparencia después de la crisis.' },
    { symbol: 'Siete estrellas menores', meaning: 'Los ciclos y las promesas que acompañan la esperanza.' },
  ],
})
