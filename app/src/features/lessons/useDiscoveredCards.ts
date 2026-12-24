import { useCallback, useState } from 'react'
import type { Lesson } from './data/types'
import { persistDiscoveredCardIds, readDiscoveredCardIds } from './domain/discoveredCards'

export function useDiscoveredCards(
  validCardIds: readonly string[],
  completedLessonIds: readonly string[],
  lessons: readonly Lesson[],
) {
  const [discoveredCardIds, setDiscoveredCardIds] = useState(() =>
    readDiscoveredCardIds(validCardIds, completedLessonIds, lessons),
  )
  const discoverCard = useCallback(
    (cardId: string) => {
      if (!validCardIds.includes(cardId)) return
      setDiscoveredCardIds((current) => {
        if (current.includes(cardId)) return current
        const next = validCardIds.filter((id) => current.includes(id) || id === cardId)
        persistDiscoveredCardIds(next)
        return next
      })
    },
    [validCardIds],
  )

  return { discoveredCardIds, discoverCard }
}
