import { useCallback, useState } from 'react'

export type PageDirection = 'next' | 'prev'

export function useGrimoirePager(totalPages: number) {
  const safeTotal = Math.max(1, totalPages)
  const [rawPageIndex, setPageIndex] = useState(0)
  const [direction, setDirection] = useState<PageDirection>('next')
  const pageIndex = Math.min(rawPageIndex, safeTotal - 1)

  const goTo = useCallback(
    (index: number) => {
      const target = Math.min(Math.max(index, 0), safeTotal - 1)
      if (target === pageIndex) return

      setDirection(target > pageIndex ? 'next' : 'prev')
      setPageIndex(target)
    },
    [pageIndex, safeTotal],
  )

  const next = useCallback(() => {
    setDirection('next')
    setPageIndex((current) => Math.min(current + 1, safeTotal - 1))
  }, [safeTotal])

  const prev = useCallback(() => {
    setDirection('prev')
    setPageIndex((current) => Math.max(current - 1, 0))
  }, [])

  return {
    pageIndex,
    direction,
    goTo,
    next,
    prev,
    isFirstPage: pageIndex === 0,
    isLastPage: pageIndex >= safeTotal - 1,
  }
}
