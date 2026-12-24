import { useCallback, useState } from 'react'
import type { Card, CardExercise, TemporalPosition } from '../data/types'
import { CelticCardDialog } from './CelticCardDialog'

const temporalLabels: Record<TemporalPosition, string> = {
  past: 'Pasado', present: 'Presente', 'possible-future': 'Futuro posible',
}

const celticPositions = [
  { label: 'Situación central', meaning: 'Muestra qué está pasando ahora. Es el punto de partida para interpretar las demás cartas.' },
  { label: 'Desafío', meaning: 'Muestra qué dificulta avanzar o qué tensión hay que resolver. Se lee junto con la carta central.' },
  { label: 'Raíz', meaning: 'Revela qué sostiene la situación, aunque la persona todavía no sea consciente de ello.' },
  { label: 'Pasado', meaning: 'Indica qué experiencia anterior sigue influyendo en el presente.' },
  { label: 'Objetivo consciente', meaning: 'Muestra qué quiere conseguir la persona, aunque el resultado pueda ser distinto.' },
  { label: 'Próximo desarrollo', meaning: 'Señala qué podría ocurrir a continuación. Es un paso cercano, no el desenlace.' },
  { label: 'Postura personal', meaning: 'Muestra cómo afronta la persona lo que ocurre y qué actitud adopta.' },
  { label: 'Entorno', meaning: 'Señala cómo influyen otras personas o las circunstancias externas.' },
  { label: 'Esperanzas o temores', meaning: 'Muestra lo que la persona desea o teme que ocurra y cómo eso puede afectar su mirada.' },
  { label: 'Resultado posible', meaning: 'Indica hacia dónde podría ir la situación si se mantiene el rumbo actual. No es un destino fijo.' },
]

type ExerciseSpreadProps = {
  exercise: CardExercise
  cardsById: Record<string, Card>
}

function CelticSpread({ exercise, cardsById }: ExerciseSpreadProps) {
  const [selected, setSelected] = useState<{ position: number; trigger: HTMLButtonElement } | null>(null)
  const close = useCallback(() => setSelected(null), [])
  const positions = celticPositions.flatMap(({ label, meaning }, index) => {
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
  const active = positions.find((item) => item.position === selected?.position)
  const linked = positions.filter((item) => item.linked).map((item) => item.position)

  return (
    <>
      <p className="celtic-hint">Toca una carta para verla en grande y entender su posición. Foco: {exercise.targetPosition}
        {linked.length > 0 && ` · ${linked.length === 1 ? 'Vinculada' : 'Vinculadas'}: ${linked.join(', ')}`}.</p>
      <div className="celtic-diagram">
        {positions.map(({ position, label, card, cardId, orientation, target, linked: isLinked }) => (
          <button key={position} type="button" className="celtic-diagram-card" data-position={position}
            data-target={target || undefined} data-linked={isLinked || undefined} aria-haspopup="dialog"
            aria-label={`Consultar carta ${position}: ${label}, ${card?.name ?? cardId}${target ? ', foco' : isLinked ? ', vinculada' : ''}`}
            onClick={(event) => {
              setSelected({ position, trigger: event.currentTarget })
            }}>
            {card && <img src={card.image.localPath} alt="" loading="lazy" data-orientation={orientation} />}
            <span className="celtic-diagram-number" aria-hidden="true">{position}</span>
          </button>
        ))}
      </div>
      {active?.card && selected && (
        <CelticCardDialog card={active.card} position={active.position} label={active.label}
          meaning={active.meaning} orientation={active.orientation}
          status={active.target ? 'Foco' : active.linked ? 'Vinculada' : ''}
          trigger={selected.trigger} onClose={close} />
      )}
    </>
  )
}

export function ExerciseSpread({ exercise, cardsById }: ExerciseSpreadProps) {
  if (exercise.spread === 'single') return null

  const isCeltic = exercise.spread === 'celtic'
  return (
    <section className="exercise-spread" aria-label={isCeltic ? 'Cruz Celta' : 'Tirada temporal'}>
      <h2>{isCeltic ? 'Cruz Celta' : 'Tirada temporal'}</h2>
      {!isCeltic && <p>La posición destacada es el foco de la pregunta.</p>}
      {isCeltic ? <CelticSpread key={exercise.id} exercise={exercise} cardsById={cardsById} /> : (
        <ol className="spread-positions">
          {exercise.cards.map(({ position, cardId, orientation }) => {
            const card = cardsById[cardId]
            const target = position === exercise.targetPosition
            const linked = exercise.linkedPositions.includes(Number(position)) && !target
            const label = typeof position === 'number' ? celticPositions[position - 1]?.label : temporalLabels[position]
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
