import type { Card } from '../../lessons'
import type { SpreadCardSelection, SpreadExample, SpreadTutorial } from '../data/types'
import { SpreadLayout } from './SpreadLayout'

type SpreadExampleViewProps = {
  tutorial: SpreadTutorial
  example: SpreadExample
  cardsById: Record<string, Card>
  onSelectCard: (selection: SpreadCardSelection, trigger: HTMLButtonElement) => void
  questionLabel?: string
}

export function SpreadExampleView({
  tutorial,
  example,
  cardsById,
  onSelectCard,
  questionLabel = 'Pregunta de ejemplo',
}: SpreadExampleViewProps) {
  const cardByPosition = new Map(example.cards.map((exampleCard) => [exampleCard.position, exampleCard]))

  const handleSelectCard = (positionNumber: number, trigger: HTMLButtonElement) => {
    const position = tutorial.positions.find((item) => item.number === positionNumber)
    const entry = cardByPosition.get(positionNumber)
    if (!position || !entry) return
    onSelectCard(
      {
        position,
        cardId: entry.cardId,
        orientation: entry.orientation ?? 'upright',
        reading: entry.reading,
      },
      trigger,
    )
  }

  return (
    <div className="spread-example">
      <div className="spread-question-card">
        <p className="spread-question-label">{questionLabel}</p>
        <p className="spread-question">«{example.question}»</p>
        <p className="spread-context">{example.context}</p>
      </div>

      <SpreadLayout
        kind={tutorial.id}
        positions={tutorial.positions}
        cards={example.cards}
        cardsById={cardsById}
        onSelectCard={handleSelectCard}
      />
      <p className="spread-hint">
        Toca una carta para ver su posición, el mensaje de la carta y la lectura de este ejemplo.
      </p>

      <ol className="spread-reading-list" aria-label="Lectura del ejemplo por posición">
        {tutorial.positions.map((position) => {
          const entry = cardByPosition.get(position.number)
          const card = entry ? cardsById[entry.cardId] : undefined
          if (!entry || !card) return null
          return (
            <li key={position.number}>
              <div className="spread-reading-heading">
                <span className="spread-reading-number" aria-hidden="true">
                  {position.number}
                </span>
                <div>
                  <strong>{position.label}</strong>
                  <span>
                    {card.name}
                    {entry.orientation === 'reversed' ? ' · Invertida' : ''}
                  </span>
                </div>
              </div>
              <p className="spread-reading-position">{position.meaning}</p>
              <p className="spread-reading-text">{entry.reading}</p>
            </li>
          )
        })}
      </ol>

      <div className="spread-synthesis">
        <h4>Lectura de conjunto</h4>
        <p>{example.synthesis}</p>
      </div>
    </div>
  )
}
