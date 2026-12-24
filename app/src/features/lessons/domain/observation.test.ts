import { describe, expect, it } from 'vitest'
import { exploreSymbol, getSymbolId } from './observation'

describe('observation', () => {
  it('uses explicit IDs and falls back to the existing symbol name', () => {
    expect(getSymbolId({ id: 'white-dog', symbol: 'Perro blanco', meaning: '' })).toBe('white-dog')
    expect(getSymbolId({ symbol: 'Vara alzada', meaning: '' })).toBe('Vara alzada')
  })

  it('counts a symbol only once without mutating previous state', () => {
    const original = ['white-dog']
    expect(exploreSymbol(original, 'white-dog')).toBe(original)
    expect(exploreSymbol(original, 'sun')).toEqual(['white-dog', 'sun'])
    expect(original).toEqual(['white-dog'])
  })
})
