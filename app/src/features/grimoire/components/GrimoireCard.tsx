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
}

export function GrimoireCard({
  card,
  revealed,
  canOpenLesson,
  dealIndex,
  onActivate,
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
              {metaLabel && <small>{metaLabel}</small>}
              {card.reviewDue && <small>Por repasar</small>}
            </span>
          </span>
        </span>
        {revealed && (
          <span className="grimoire-card-stars" role="img"
            aria-label={`Progreso de ${card.name}: ${card.levels.map((level) =>
              `nivel ${level.level} ${level.earned ? 'con estrella' : 'sin estrella'}`,
            ).join(', ')}`}>
            {card.levels.map((level) => (
              <span key={level.id} aria-hidden="true" className={level.earned ? 'star star-filled' : 'star star-empty'}>
                {level.earned ? '★' : '☆'}
              </span>
            ))}
          </span>
        )}
      </button>

    </li>
  )
}
