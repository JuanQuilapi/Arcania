import type { Card, CardExercise, TemporalPosition } from '../data/types'

const temporalLabels: Record<TemporalPosition, string> = {
  past: 'Pasado', present: 'Presente', 'possible-future': 'Futuro posible',
}

const celticPositionLabels = [
  'Situación central', 'Desafío', 'Raíz', 'Pasado', 'Objetivo consciente',
  'Próximo desarrollo', 'Postura personal', 'Entorno', 'Esperanzas o temores', 'Resultado posible',
]

type ExerciseSpreadProps = {
  exercise: CardExercise
  cardsById: Record<string, Card>
}

function CelticSpread({ exercise, cardsById }: ExerciseSpreadProps) {
  const positions = celticPositionLabels.flatMap((label, index) => {
    const position = index + 1
    const entry = exercise.cards.find((card) => card.position === position)
    if (!entry) return []
    const target = position === exercise.targetPosition
    return [{
      position, label, card: cardsById[entry.cardId], cardId: entry.cardId,
      orientation: entry.orientation ?? 'upright', target,
      linked: exercise.linkedPositions.includes(position) && !target,
    }]
  })

  return (
    <>
      <div className="celtic-diagram" aria-hidden="true">
        {positions.map(({ position, card, orientation, target, linked }) => (
          <div key={position} className="celtic-diagram-card" data-position={position}
            data-target={target || undefined} data-linked={linked || undefined}>
            {card && <img src={card.image.localPath} alt="" loading="lazy" data-orientation={orientation} />}
            <span className="celtic-diagram-number">{position}</span>
          </div>
        ))}
      </div>
      <ol className="celtic-key" role="list" aria-label="Posiciones de la Cruz Celta">
        {positions.map(({ position, label, card, cardId, target, linked }) => (
          <li key={position} data-target={target || undefined} data-linked={linked || undefined}>
            <span className="celtic-key-number">{position}</span>
            <span>
              <span>{label}</span>
              <strong>{card?.name ?? cardId}</strong>
              {target ? <small>Foco</small> : linked ? <small>Vinculada</small> : null}
            </span>
          </li>
        ))}
      </ol>
    </>
  )
}

export function ExerciseSpread({ exercise, cardsById }: ExerciseSpreadProps) {
  if (exercise.spread === 'single') return null

  const isCeltic = exercise.spread === 'celtic'
  return (
    <section className="exercise-spread" aria-label={isCeltic ? 'Cruz Celta' : 'Tirada temporal'}>
      <h2>{isCeltic ? 'Cruz Celta' : 'Tirada temporal'}</h2>
      <p>La posición destacada es el foco de la pregunta.</p>
      {isCeltic ? <CelticSpread exercise={exercise} cardsById={cardsById} /> : (
        <ol className="spread-positions">
          {exercise.cards.map(({ position, cardId, orientation }) => {
            const card = cardsById[cardId]
            const target = position === exercise.targetPosition
            const linked = exercise.linkedPositions.includes(Number(position)) && !target
            const label = typeof position === 'number' ? celticPositionLabels[position - 1] : temporalLabels[position]
            return (
              <li key={position} data-target={target || undefined} data-linked={linked || undefined}>
                <span>{typeof position === 'number' ? `${position}. ` : ''}{label}</span>
                {card && (
                  <img className="spread-card-art" data-orientation={orientation ?? 'upright'}
                    src={card.image.localPath} alt="" loading="lazy" />
                )}
                <strong>{card?.name ?? cardId}</strong>
                <span className="orientation-caption">{orientation === 'reversed' ? 'Invertida' : 'Al derecho'}</span>
                {target ? <small>Foco</small> : linked ? <small>Vinculada</small> : null}
              </li>
            )
          })}
        </ol>
      )}
    </section>
  )
}
