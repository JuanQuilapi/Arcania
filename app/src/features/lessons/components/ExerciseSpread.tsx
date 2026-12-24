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

export function ExerciseSpread({ exercise, cardsById }: ExerciseSpreadProps) {
  if (exercise.spread === 'single') return null

  const isCeltic = exercise.spread === 'celtic'
  return (
    <section className="exercise-spread" aria-label={isCeltic ? 'Cruz Celta' : 'Tirada temporal'}>
      <h2>{isCeltic ? 'Cruz Celta' : 'Tirada temporal'}</h2>
      <p>La posición destacada es el foco de la pregunta.</p>
      <ol className={isCeltic ? 'spread-positions spread-positions--celtic' : 'spread-positions'}>
        {exercise.cards.map(({ position, cardId }) => {
          const target = position === exercise.targetPosition
          const linked = exercise.linkedPositions.includes(Number(position)) && !target
          const label = typeof position === 'number' ? celticPositionLabels[position - 1] : temporalLabels[position]
          return (
            <li key={position} data-target={target || undefined} data-linked={linked || undefined}>
              <span>{typeof position === 'number' ? `${position}. ` : ''}{label}</span>
              {!isCeltic && cardsById[cardId] && (
                <img className="spread-card-art" data-orientation={exercise.cards.find((card) => card.position === position)?.orientation ?? 'upright'}
                  src={cardsById[cardId]!.image.localPath} alt="" loading="lazy" />
              )}
              <strong>{cardsById[cardId]?.name ?? cardId}</strong>
              {!isCeltic && <span className="orientation-caption">{exercise.cards.find((card) => card.position === position)?.orientation === 'reversed' ? 'Invertida' : 'Al derecho'}</span>}
              {target ? <small>Foco</small> : linked ? <small>Vinculada</small> : null}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
