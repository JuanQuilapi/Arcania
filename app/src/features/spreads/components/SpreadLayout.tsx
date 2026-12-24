import type { Card, CardOrientation } from '../../lessons'
import type { SpreadKind, SpreadPosition } from '../data/types'

type SpreadCard = {
  position: number
  cardId: string
  orientation?: CardOrientation
}

type SpreadLayoutProps = {
  kind: SpreadKind
  positions: readonly SpreadPosition[]
  cards: readonly SpreadCard[]
  cardsById: Record<string, Card>
  onSelectCard: (position: number, trigger: HTMLButtonElement) => void
}

export function SpreadLayout({
  kind,
  positions,
  cards,
  cardsById,
  onSelectCard,
}: SpreadLayoutProps) {
  const cardByPosition = new Map(cards.map((card) => [card.position, card]))

  const renderCard = (position: SpreadPosition, className: string) => {
    const entry = cardByPosition.get(position.number)
    const card = entry ? cardsById[entry.cardId] : undefined
    if (!entry || !card) return null
    const orientation = entry.orientation ?? 'upright'
    return (
      <button
        key={position.number}
        type="button"
        className={className}
        data-position={position.number}
        aria-haspopup="dialog"
        aria-label={`Consultar carta ${position.number}: ${position.label}, ${card.name}${orientation === 'reversed' ? ', invertida' : ''}`}
        onClick={(event) => onSelectCard(position.number, event.currentTarget)}
      >
        <img
          src={card.image.localPath}
          alt=""
          loading="lazy"
          draggable={false}
          data-orientation={orientation}
        />
        <span className="spread-card-number" aria-hidden="true">
          {position.number}
        </span>
      </button>
    )
  }

  if (kind === 'single') {
    const position = positions[0]
    if (!position) return null
    return (
      <div
        className="spread-layout spread-layout--single"
        role="group"
        aria-label="Representación de la tirada de una carta"
      >
        {renderCard(position, 'spread-diagram-card spread-diagram-card--single')}
        <span className="spread-position-label">{position.label}</span>
      </div>
    )
  }

  if (kind === 'temporal') {
    return (
      <ol
        className="spread-layout spread-temporal"
        aria-label="Representación de la tirada temporal"
      >
        {positions.map((position) => (
          <li key={position.number}>
            {renderCard(position, 'spread-diagram-card spread-diagram-card--temporal')}
            <span className="spread-position-label">{position.label}</span>
          </li>
        ))}
      </ol>
    )
  }

  return (
    <div
      className="spread-layout spread-celtic"
      role="group"
      aria-label="Representación de la Cruz Celta"
    >
      {positions.map((position) => renderCard(position, 'spread-diagram-card spread-diagram-card--celtic'))}
    </div>
  )
}
