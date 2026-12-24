import { useCallback, useState } from 'react'
import { CardDetailDialog, type CardDetailDialogPosition } from '../../../shared/components/CardDetailDialog'
import type { Card, CardExercise, CardOrientation, TemporalPosition } from '../data/types'
import { celticPositionMeta, temporalPositionMeta } from '../data/spreadPositions'

type ExerciseSpreadProps = {
  exercise: CardExercise
  cardsById: Record<string, Card>
}

type SelectedCardState = {
  exerciseId: string
  trigger: HTMLButtonElement
  card: Card
  position: CardDetailDialogPosition
  orientation: CardOrientation
}

type OpenCard = (
  card: Card,
  position: CardDetailDialogPosition,
  orientation: CardOrientation,
  trigger: HTMLButtonElement,
) => void

type CelticSpreadProps = {
  exercise: CardExercise
  cardsById: Record<string, Card>
  onOpenCard: OpenCard
}

function CelticSpread({ exercise, cardsById, onOpenCard }: CelticSpreadProps) {
  const positions = celticPositionMeta.flatMap(({ label, meaning }, index) => {
    const position = index + 1
    const entry = exercise.cards.find((card) => card.position === position)
    if (!entry) return []
    const target = position === exercise.targetPosition
    return [{
      position, label, meaning, card: cardsById[entry.cardId], cardId: entry.cardId,
      orientation: entry.orientation ?? 'upright', target,
      linked: exercise.linkedPositions.includes(position) && !target,
    }]
  })
  const linked = positions.filter((item) => item.linked).map((item) => item.position)

  return (
    <>
      <p className="celtic-hint">Toca una carta para verla en grande y entender su posición. Foco: {exercise.targetPosition}
        {linked.length > 0 && ` · ${linked.length === 1 ? 'Vinculada' : 'Vinculadas'}: ${linked.join(', ')}`}.</p>
      <div className="celtic-diagram">
        {positions.map(({ position, label, meaning, card, cardId, orientation, target, linked: isLinked }) => (
          <button key={position} type="button" className="celtic-diagram-card" data-position={position}
            data-target={target || undefined} data-linked={isLinked || undefined} aria-haspopup="dialog"
            aria-label={`Consultar carta ${position}: ${label}, ${card?.name ?? cardId}${target ? ', foco' : isLinked ? ', vinculada' : ''}`}
            onClick={(event) => {
              if (!card) return
              onOpenCard(card, {
                number: position,
                label,
                meaning,
                status: target ? 'Foco' : isLinked ? 'Vinculada' : undefined,
              }, orientation, event.currentTarget)
            }}>
            {card && <img src={card.image.localPath} alt="" loading="lazy" data-orientation={orientation} />}
            <span className="celtic-diagram-number" aria-hidden="true">{position}</span>
          </button>
        ))}
      </div>
    </>
  )
}

export function ExerciseSpread({ exercise, cardsById }: ExerciseSpreadProps) {
  const [selected, setSelected] = useState<SelectedCardState | null>(null)
  const close = useCallback(() => setSelected(null), [])
  const isCeltic = exercise.spread === 'celtic'
  const active = selected?.exerciseId === exercise.id ? selected : null

  if (exercise.spread === 'single') return null

  const openCard: OpenCard = (card, position, orientation, trigger) => {
    setSelected({ exerciseId: exercise.id, trigger, card, position, orientation })
  }

  return (
    <>
      <section className="exercise-spread" aria-label={isCeltic ? 'Cruz Celta' : 'Tirada temporal'}>
        <h2>{isCeltic ? 'Cruz Celta' : 'Tirada temporal'}</h2>
        {!isCeltic && <p>La posición destacada es el foco de la pregunta.</p>}
        {isCeltic ? <CelticSpread key={exercise.id} exercise={exercise} cardsById={cardsById} onOpenCard={openCard} /> : (
          <ol className="spread-positions">
            {exercise.cards.map(({ position, cardId, orientation }) => {
              const card = cardsById[cardId]
              const target = position === exercise.targetPosition
              const linked = exercise.linkedPositions.includes(Number(position)) && !target
              const meta = typeof position === 'string' ? temporalPositionMeta[position as TemporalPosition] : undefined
              const label = meta?.label ?? (typeof position === 'number' ? celticPositionMeta[position - 1]?.label : undefined)
              const normalizedOrientation = orientation ?? 'upright'
              return (
                <li key={position} data-target={target || undefined} data-linked={linked || undefined}>
                  <span>{typeof position === 'number' ? `${position}. ` : ''}{label}</span>
                  {card && (
                    <button type="button" className="spread-card-trigger" aria-haspopup="dialog"
                      aria-label={`Consultar carta ${label ?? position}: ${card.name}${normalizedOrientation === 'reversed' ? ', invertida' : ''}`}
                      onClick={(event) => {
                        if (!meta) return
                        openCard(card, { label: meta.label, meaning: meta.meaning }, normalizedOrientation, event.currentTarget)
                      }}>
                      <img className="spread-card-art" data-orientation={normalizedOrientation}
                        src={card.image.localPath} alt="" loading="lazy" />
                    </button>
                  )}
                  <strong>{card?.name ?? cardId}</strong>
                  <span className="orientation-caption">{normalizedOrientation === 'reversed' ? 'Invertida' : 'Al derecho'}</span>
                  {target ? <small>Foco</small> : linked ? <small>Vinculada</small> : null}
                </li>
              )
            })}
          </ol>
        )}
      </section>
      {active && (
        <CardDetailDialog card={active.card} position={active.position} orientation={active.orientation}
          trigger={active.trigger} onClose={close} />
      )}
    </>
  )
}
