import type { CSSProperties } from 'react'
import { cardBackImage } from '../data/assets'
import type { GrimoireCard as GrimoireCardModel, GrimoireCardStatus } from '../data/types'

const statusLabels: Record<GrimoireCardStatus, string> = {
  available: 'Disponible',
  completed: 'Completada',
  locked: 'Bloqueada',
  upcoming: 'Próximamente',
}

type GrimoireCardProps = {
  card: GrimoireCardModel
  revealed: boolean
  canOpenLesson: boolean
  dealIndex: number
  onActivate: () => void
  onSelectLevels?: () => void
  levelsSelected?: boolean
}

export function GrimoireCard({
  card,
  revealed,
  canOpenLesson,
  dealIndex,
  onActivate,
  onSelectLevels,
  levelsSelected = false,
}: GrimoireCardProps) {
  const statusLabel = statusLabels[card.status].toLowerCase()
  const actionLabel = revealed
    ? canOpenLesson
      ? `Abrir lección de ${card.name}`
      : `${card.name}, revelada, ${statusLabel}`
    : `Revelar ${card.name}${card.status === 'available' ? '' : `, ${statusLabel}`}`

  const metaParts: string[] = []
  if (card.levelLabel) {
    metaParts.push(`${card.status === 'completed' ? '✓ ' : ''}${card.levelLabel}`)
  }
  if (card.totalLessons > 0) {
    metaParts.push(`${card.completedLessons}/${card.totalLessons}`)
  }
  const metaLabel = metaParts.length > 0 ? metaParts.join(' · ') : null

  return (
    <li className="grimoire-card-slot" style={{ '--deal-index': dealIndex } as CSSProperties}>
      <button
        className="grimoire-card"
        type="button"
        data-status={card.status}
        data-revealed={revealed}
        data-actionable={revealed ? canOpenLesson : true}
        aria-disabled={revealed && !canOpenLesson}
        aria-label={`${actionLabel}${revealed && card.reviewDue ? ', repaso pendiente' : ''}`}
        onClick={onActivate}
      >
        <span className="grimoire-card-inner">
          <span className="grimoire-card-face grimoire-card-back" aria-hidden="true">
            <img src={cardBackImage} alt="" loading="lazy" draggable={false} />
          </span>
          <span className="grimoire-card-face grimoire-card-front" aria-hidden="true">
            <img src={card.imageSrc} alt={card.imageAlt} loading="lazy" draggable={false} />
            {card.status !== 'available' && (
              <span className="grimoire-card-badge">
                {card.status === 'locked' ? 'Bloqueada' : statusLabels[card.status]}
              </span>
            )}
            <span className="grimoire-card-caption">
              <strong>{card.name}</strong>
              {!card.levels && metaLabel && <small>{metaLabel}</small>}
              {!card.levels && card.reviewDue && <small>Por repasar</small>}
            </span>
          </span>
        </span>

      </button>
      {revealed && card.levels && onSelectLevels ? (
        <button type="button" className="grimoire-level-trigger" aria-controls="grimoire-level-panel"
          aria-pressed={levelsSelected} aria-label={`Niveles de ${card.name}: ${card.stars} de ${card.maxStars} estrellas`}
          onClick={onSelectLevels}>
          <span aria-hidden="true">★</span> {card.stars}/{card.maxStars} <span aria-hidden="true">▾</span>
        </button>
      ) : revealed ? (
        <span className="grimoire-card-stars" role="img" aria-label={`Progreso de ${card.name}: ${card.stars} de ${card.maxStars} estrellas`}>
          {Array.from({ length: card.maxStars }, (_, index) => (
            <span key={index} aria-hidden="true" className={index < card.stars ? 'star star-filled' : 'star star-empty'}>
              {index < card.stars ? '★' : '☆'}
            </span>
          ))}
        </span>
      ) : null}
    </li>
  )
}
