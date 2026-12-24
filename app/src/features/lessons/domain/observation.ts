import type { CardSymbol } from '../data/types'

export function getSymbolId(symbol: CardSymbol): string {
  return symbol.id ?? symbol.symbol
}

export function exploreSymbol(explored: string[], symbolId: string): string[] {
  return explored.includes(symbolId) ? explored : [...explored, symbolId]
}
