import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import '../../../shared/components/arcane.css'
import { ArcaneBook } from '../../../shared/components/ArcaneBook'
import { lessonBookPageImage } from '../../../shared/components/bookAssets'
import { SiteHeader } from '../../../shared/components/SiteHeader'
import type { GrimoireCard as GrimoireCardModel } from '../data/types'
import { paginate } from '../domain/pagination'
import { useGrimoirePager } from '../useGrimoirePager'
import { GrimoireCard } from './GrimoireCard'
import '../grimoire.css'

const swipeThreshold = 42
const cardsPerPage = 9

type GrimoireScreenProps = {
  cards: GrimoireCardModel[]
  discoveredCardIds: readonly string[]
  onDiscoverCard: (cardId: string) => void
  onHome: () => void
  onOpenLesson?: (lessonId: string) => void
  onOpenLevel?: (lessonId: string) => void
  onMixedPractice?: () => void
  hasDueReview?: boolean
}

export function GrimoireScreen({ cards, discoveredCardIds, onDiscoverCard, onHome, onOpenLesson, onOpenLevel, onMixedPractice, hasDueReview }: GrimoireScreenProps) {
  const pages = useMemo(() => paginate(cards, cardsPerPage), [cards])
  const { pageIndex, direction, goTo, next, prev, isFirstPage, isLastPage } =
    useGrimoirePager(pages.length)
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null)
  const levelPanelRef = useRef<HTMLElement>(null)
  const focusLevels = useRef(false)
  const [revealedIds, setRevealedIds] = useState<ReadonlySet<string>>(() => new Set(discoveredCardIds))
  const swipeStart = useRef<{ x: number; y: number } | null>(null)
  const suppressClickUntil = useRef(0)


  const discoveredCount = useMemo(
    () => cards.filter((card) => revealedIds.has(card.id)).length,
    [cards, revealedIds],
  )
  const progressPercent = cards.length > 0 ? Math.round((discoveredCount / cards.length) * 100) : 0

  const currentPage = pages[pageIndex] ?? []
  const selectedCard = currentPage.find((card) => card.id === selectedCardId && revealedIds.has(card.id))
    ?? currentPage.find((card) => revealedIds.has(card.id) && card.levels)

  useEffect(() => {
    if (!focusLevels.current) return
    focusLevels.current = false
    levelPanelRef.current?.focus()
  }, [selectedCard?.id])

  const selectLevels = (cardId: string) => {
    if (selectedCard?.id === cardId) {
      levelPanelRef.current?.focus()
      return
    }
    focusLevels.current = true
    setSelectedCardId(cardId)
  }

  const activateCard = (card: GrimoireCardModel) => {
    if (Date.now() < suppressClickUntil.current) return

    if (!revealedIds.has(card.id)) {
      setSelectedCardId(card.id)
      setRevealedIds((current) => {
        const updated = new Set(current)
        updated.add(card.id)
        return updated
      })
      onDiscoverCard(card.id)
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
          <h1 id="grimoire-title">Mi Grimorio</h1>
          {hasDueReview && <p className="grimoire-review-notice">Repaso pendiente</p>}
          {onMixedPractice && <button type="button" className="grimoire-practice-button" onClick={onMixedPractice}>Práctica libre</button>}
        </div>

        {pages.length > 0 ? (
          <div className="grimoire-stage">
            <ArcaneBook
              className="grimoire-book"
              backgroundSrc={lessonBookPageImage}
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
              <header className="grimoire-book-header" aria-label="Resumen del tomo">
                <p className="grimoire-book-subtitle">Tomo del Aprendiz</p>
                <h2 className="grimoire-book-title">Arcanos Mayores</h2>
                <div className="grimoire-progress" aria-label="Progreso del tomo">
                  <div className="grimoire-progress-track" aria-hidden="true">
                    <span
                      className="grimoire-progress-fill"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <p className="grimoire-progress-text" aria-live="polite">
                    {discoveredCount}/{cards.length} descubiertas
                  </p>
                </div>
              </header>

              <ol key={pageIndex} className={`grimoire-page grimoire-page--${direction}`} aria-label={`Página ${pageIndex + 1}`}>
                {currentPage.map((card, index) => (
                  <GrimoireCard
                    key={card.id}
                    card={card}
                    revealed={revealedIds.has(card.id)}
                    canOpenLesson={Boolean(card.lessonId && onOpenLesson)}
                    dealIndex={index}
                    onActivate={() => activateCard(card)}
                    onSelectLevels={card.levels && (onOpenLevel ?? onOpenLesson) ? () => selectLevels(card.id) : undefined}
                    levelsSelected={selectedCard?.id === card.id}
                  />
                ))}
              </ol>

              <footer className="grimoire-book-footer">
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
              </footer>
            </ArcaneBook>
          </div>
        ) : (
          <p className="grimoire-empty">Aún no hay cartas en tu grimorio.</p>
        )}
        {selectedCard?.levels && (onOpenLevel ?? onOpenLesson) && (
          <section ref={levelPanelRef} tabIndex={-1} id="grimoire-level-panel" className="grimoire-level-panel"
            aria-label={`Niveles de ${selectedCard.name}`}>
            <h2>Niveles de {selectedCard.name}</h2>
            <div className="grimoire-level-choices" role="group" aria-label={`Elegir nivel de ${selectedCard.name}`}>
              {selectedCard.levels.map((level) => (
                <button key={level.id} type="button"
                  aria-label={`Nivel ${level.level} de ${selectedCard.name}: ${level.earned ? 'estrella obtenida' : 'sin estrella'}`}
                  onClick={() => (onOpenLevel ?? onOpenLesson)?.(level.id)}>
                  <span aria-hidden="true">{level.earned ? '★' : '☆'}</span> Nivel {level.level}
                </button>
              ))}
            </div>
          </section>
        )}
      </section>
    </main>
  )
}


