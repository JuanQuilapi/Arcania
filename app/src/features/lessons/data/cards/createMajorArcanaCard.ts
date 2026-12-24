import type { Card, ReversedCardContent } from '../types'

type MajorArcanaCardSeed = {
  id: string
  name: string
  number: number
  file: string
  sourceUrl: string
  summary: string
  keywords: string[]
  observe: Array<{ symbol: string; meaning: string }>
}

export function createMajorArcanaCard(seed: MajorArcanaCardSeed): Card {
  return {
    id: seed.id,
    name: seed.name,
    number: String(seed.number),
    numberLabel: String(seed.number),
    tomeId: 'major-arcana',
    tomeTitle: 'Arcanos mayores',
    edition: 'Rider-Waite-Smith · 1910',
    discover: { summary: seed.summary, keywords: seed.keywords },
    observe: seed.observe,
    image: {
      alt: `${seed.name}, carta del tarot Rider-Waite-Smith ilustrada por Pamela Colman Smith`,
      localPath: `${import.meta.env.BASE_URL}images/major-arcana/${seed.file}`,
      creator: 'Pamela Colman Smith',
      sourceUrl: seed.sourceUrl,
      licenseName: 'Etiqueta de dominio público 1.0 Universal',
      licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/deed.es',
    },
  }
}

export function withReversedContent(card: Card, content: ReversedCardContent): Card {
  const observe = card.observe?.map((symbol) => {
    const reversedMeaning = content.symbols[symbol.symbol]
    if (!reversedMeaning) throw new Error(`Missing reversed interpretation: ${card.id} / ${symbol.symbol}`)
    return { ...symbol, reversedMeaning }
  })
  return { ...card, reversed: { summary: content.summary, keywords: content.keywords }, observe }
}
