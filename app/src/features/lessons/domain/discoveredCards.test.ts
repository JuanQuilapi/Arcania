import { describe, expect, it } from 'vitest'
import type { Lesson } from '../data/types'
import {
  persistDiscoveredCardIds,
  readDiscoveredCardIds,
  restoreDiscoveredCardIds,
} from './discoveredCards'

const lessons = [
  { id: 'fool-basic', cardId: 'fool' },
  { id: 'magician-basic', cardId: 'magician' },
] as Lesson[]

describe('restoreDiscoveredCardIds', () => {
  it('restores known discoveries and drops unknown or malformed values', () => {
    expect(
      restoreDiscoveredCardIds(
        JSON.stringify(['fool', 'missing', 4]),
        ['fool', 'magician'],
        [],
        lessons,
      ),
    ).toEqual(['fool'])
    expect(restoreDiscoveredCardIds('{broken', ['fool'], [], lessons)).toEqual([])
  })

  it('includes cards with saved v1 lesson completions', () => {
    expect(restoreDiscoveredCardIds(null, ['fool', 'magician'], ['magician-basic'], lessons)).toEqual([
      'magician',
    ])
  })

  it('does not duplicate a card found in both discovery and lesson progress', () => {
    expect(
      restoreDiscoveredCardIds('[["fool"]]', ['fool'], ['fool-basic'], lessons),
    ).toEqual(['fool'])
  })

  it('keeps completed cards available when storage reads or writes throw', () => {
    const blockedStorage = {
      getItem: () => {
        throw new Error('storage blocked')
      },
      setItem: () => {
        throw new Error('storage blocked')
      },
    }

    expect(readDiscoveredCardIds(['fool', 'magician'], ['fool-basic'], lessons, blockedStorage)).toEqual([
      'fool',
    ])
    expect(persistDiscoveredCardIds(['fool'], blockedStorage)).toBe(false)
  })
})
