import { createMajorArcanaCard } from '../createMajorArcanaCard'

export const card = createMajorArcanaCard({
  id: 'sun',
  name: 'El Sol',
  number: 19,
  file: '19-the-sun.png',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_19_The_Sun.png',
  summary:
    'El Sol representa la claridad, la alegría y la confianza que brota de la sencillez.',
  keywords: ['Claridad', 'Alegría', 'Vitalidad', 'Sencillez'],
  observe: [
    { symbol: 'Niño desnudo', meaning: 'Inocencia y sabiduría que no necesitan defensas.' },
    { symbol: 'Caballo blanco', meaning: 'Impulso vital limpio y disponible.' },
    { symbol: 'Estandarte rojo', meaning: 'Valor y deseo de vivir con plenitud.' },
    { symbol: 'Girasoles', meaning: 'La orientación natural hacia la luz.' },
  ],
})
