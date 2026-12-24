import type { Lesson } from '../data/types'

export const discoveredCardsStorageKey = 'arcania.discovered-cards.v1'

type StoragePort = Pick<Storage, 'getItem' | 'setItem'>

export function restoreDiscoveredCardIds(
  storedValue: string | null,
  validCardIds: readonly string[],
  completedLessonIds: readonly string[],
  lessons: readonly Lesson[],
): string[] {
  const validIds = new Set(validCardIds)
  let storedIds: unknown[] = []

  if (storedValue) {
    try {
      const parsed: unknown = JSON.parse(storedValue)
      if (Array.isArray(parsed)) storedIds = parsed
    } catch {
      // Ignore corrupt optional discovery data and retain lesson progress.
    }
  }

  const discovered = new Set(
    storedIds.filter((id): id is string => typeof id === 'string' && validIds.has(id)),
  )
  const completed = new Set(completedLessonIds)
  for (const lesson of lessons) {
    if (completed.has(lesson.id) && validIds.has(lesson.cardId)) discovered.add(lesson.cardId)
  }

  return validCardIds.filter((id) => discovered.has(id))
}

export function readDiscoveredCardIds(
  validCardIds: readonly string[],
  completedLessonIds: readonly string[],
  lessons: readonly Lesson[],
  storage?: StoragePort,
): string[] {
  let storedValue: string | null = null
  try {
    storedValue = (storage ?? window.localStorage).getItem(discoveredCardsStorageKey)
  } catch {
    // Discovery remains session-local when browser storage is unavailable.
  }
  return restoreDiscoveredCardIds(storedValue, validCardIds, completedLessonIds, lessons)
}

export function persistDiscoveredCardIds(cardIds: readonly string[], storage?: StoragePort): boolean {
  try {
    ;(storage ?? window.localStorage).setItem(discoveredCardsStorageKey, JSON.stringify(cardIds))
    return true
  } catch {
    return false
  }
}
