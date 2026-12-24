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
    { id: 'naked-child', position: { x: 38, y: 60 }, symbol: 'Niño desnudo', meaning: 'Inocencia y sabiduría que no necesitan defensas.' },
    { id: 'white-horse', position: { x: 61, y: 72 }, symbol: 'Caballo blanco', meaning: 'Impulso vital limpio y disponible.' },
    { id: 'red-banner', position: { x: 83, y: 39 }, symbol: 'Estandarte rojo', meaning: 'Valor y deseo de vivir con plenitud.' },
    { id: 'sunflowers', position: { x: 25, y: 45 }, symbol: 'Girasoles', meaning: 'La orientación natural hacia la luz.' },
  ],
})
