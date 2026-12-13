import { useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import '../../../shared/components/arcane.css'
import { ArcaneBook } from '../../../shared/components/ArcaneBook'
import { SiteHeader } from '../../../shared/components/SiteHeader'
import type { GrimoireCard as GrimoireCardModel } from '../data/types'
import { paginate } from '../domain/pagination'
import { useGrimoirePager } from '../useGrimoirePager'
import { GrimoireCard } from './GrimoireCard'
import '../grimoire.css'

const cardsPerPage = 4
const swipeThreshold = 42

type GrimoireScreenProps = {
  cards: GrimoireCardModel[]
  onHome: () => void
  onOpenLesson?: (lessonId: string) => void
}

export function GrimoireScreen({ cards, onHome, onOpenLesson }: GrimoireScreenProps) {
  const pages = useMemo(() => paginate(cards, cardsPerPage), [cards])
  const { pageIndex, direction, goTo, next, prev, isFirstPage, isLastPage } =
    useGrimoirePager(pages.length)
  const [revealedIds, setRevealedIds] = useState<ReadonlySet<string>>(() => new Set())
  const swipeStart = useRef<{ x: number; y: number } | null>(null)
  const suppressClickUntil = useRef(0)

  const currentPage = pages[pageIndex] ?? []

  const activateCard = (card: GrimoireCardModel) => {
    if (Date.now() < suppressClickUntil.current) return

    if (!revealedIds.has(card.id)) {
      setRevealedIds((current) => {
        const updated = new Set(current)
        updated.add(card.id)
        return updated
      })
      return
    }

    if (card.lessonId) {
      onOpenLesson?.(card.lessonId)
    }
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    suppressClickUntil.current = 0
    swipeStart.current = { x: event.clientX, y: event.clientY }
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = swipeStart.current
    swipeStart.current = null
    if (!start) return

    const deltaX = event.clientX - start.x
    const deltaY = event.clientY - start.y
    if (Math.abs(deltaX) < swipeThreshold || Math.abs(deltaX) <= Math.abs(deltaY) * 1.2) {
      return
    }

    suppressClickUntil.current = Date.now() + 400
    if (deltaX < 0) {
      next()
    } else {
      prev()
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      next()
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      prev()
    }
  }

  return (
    <main className="app-shell arcane-shell grimoire-shell">
      <SiteHeader backLabel="Volver al menú" onBack={onHome} />

      <section className="grimoire-layout" aria-labelledby="grimoire-title">
        <div className="grimoire-heading">
          <p className="eyebrow">Tu colección</p>
          <h1 id="grimoire-title">Mi Grimorio</h1>
        </div>

        {pages.length > 0 ? (
          <>
            <div className="grimoire-stage">
              <ArcaneBook
                className="grimoire-book"
                role="group"
                aria-roledescription="carrusel"
                aria-label="Cartas del grimorio"
                tabIndex={0}
                onKeyDown={handleKeyDown}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={() => {
                  swipeStart.current = null
                }}
              >
                <ol
                  key={pageIndex}
                  className={`grimoire-page grimoire-page--${direction}`}
                  aria-label={`Página ${pageIndex + 1}`}
                >
                  {currentPage.map((card, index) => (
                    <GrimoireCard
                      key={card.id}
                      card={card}
                      revealed={revealedIds.has(card.id)}
                      canOpenLesson={Boolean(card.lessonId && onOpenLesson)}
                      dealIndex={index}
                      onActivate={() => activateCard(card)}
                    />
                  ))}
                </ol>
              </ArcaneBook>
            </div>

            <div className="grimoire-controls">
              <button
                className="grimoire-nav"
                type="button"
                onClick={prev}
                disabled={isFirstPage}
                aria-label="Página anterior"
              >
                <span aria-hidden="true">‹</span>
              </button>
              <p className="grimoire-page-label" aria-live="polite">
                Página {pageIndex + 1} de {pages.length}
              </p>
              <button
                className="grimoire-nav"
                type="button"
                onClick={next}
                disabled={isLastPage}
                aria-label="Página siguiente"
              >
                <span aria-hidden="true">›</span>
              </button>
            </div>

            <div className="grimoire-dots" role="group" aria-label="Páginas del grimorio">
              {pages.map((_, index) => (
                <button
                  key={index}
                  className="grimoire-dot"
                  type="button"
                  data-active={index === pageIndex}
                  aria-label={`Ir a la página ${index + 1}`}
                  aria-current={index === pageIndex ? 'page' : undefined}
                  onClick={() => goTo(index)}
                />
              ))}
            </div>
          </>
        ) : (
          <p className="grimoire-empty">Aún no hay cartas en tu grimorio.</p>
        )}
      </section>
    </main>
  )
}
