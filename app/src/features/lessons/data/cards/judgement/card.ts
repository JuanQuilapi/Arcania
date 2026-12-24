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
    { symbol: 'Ángel con trompeta', meaning: 'La llamada que despierta y convoca.' },
    { symbol: 'Cruz en el estandarte', meaning: 'El centro espiritual que orienta la transformación.' },
    { symbol: 'Figuras que se levantan', meaning: 'La vida que responde desde lo más profundo.' },
    { symbol: 'Montañas y agua', meaning: 'El paso de lo antiguo a una conciencia renovada.' },
  ],
})
