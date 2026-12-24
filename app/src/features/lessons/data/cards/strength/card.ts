import { createMajorArcanaCard } from '../createMajorArcanaCard'

export const card = createMajorArcanaCard({
  id: 'strength',
  name: 'La Fuerza',
  number: 8,
  file: '08-strength.png',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_08_Strength.png',
  summary:
    'La Fuerza representa el coraje sereno que doma los impulsos sin violencia.',
  keywords: ['Coraje', 'Paciencia', 'Dominio', 'Compasión'],
  observe: [
    { symbol: 'Mujer que cierra las fauces del león', meaning: 'El dominio amable de la pasión por la naturaleza superior.' },
    { symbol: 'Cadena de flores', meaning: 'La ley divina como yugo suave que libera.' },
    { symbol: 'Lemniscata sobre la cabeza', meaning: 'Energía vital que se renueva en calma.' },
    { symbol: 'León', meaning: 'Impulso instintivo que se integra, no se destruye.' },
  ],
})
