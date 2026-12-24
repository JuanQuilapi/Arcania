import { createMajorArcanaCard } from '../createMajorArcanaCard'

export const card = createMajorArcanaCard({
  id: 'judgement',
  name: 'El Juicio',
  number: 20,
  file: '20-judgement.png',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_20_Judgement.png',
  summary:
    'El Juicio representa el despertar, la llamada interior y la renovación que responde a una verdad más honda.',
  keywords: ['Despertar', 'Renovación', 'Llamado', 'Conciencia'],
  observe: [
    { id: 'trumpeting-angel', position: { x: 54, y: 27 }, symbol: 'Ángel con trompeta', meaning: 'La llamada que despierta y convoca.' },
    { id: 'banner-cross', position: { x: 40, y: 43 }, symbol: 'Cruz en el estandarte', meaning: 'El centro espiritual que orienta la transformación.' },
    { id: 'rising-figures', position: { x: 48, y: 77 }, symbol: 'Figuras que se levantan', meaning: 'La vida que responde desde lo más profundo.' },
    { id: 'mountains-and-water', position: { x: 72, y: 57 }, symbol: 'Montañas y agua', meaning: 'El paso de lo antiguo a una conciencia renovada.' },
  ],
})
