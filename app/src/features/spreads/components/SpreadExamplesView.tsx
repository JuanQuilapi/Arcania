import type { Card } from '../../lessons'
import type { SpreadCardSelection, SpreadTutorial } from '../data/types'
import { SpreadExampleView } from './SpreadExampleView'

type SpreadExamplesViewProps = {
  tutorial: SpreadTutorial
  cardsById: Record<string, Card>
  selectedIndex: number
  onSelectExample: (index: number) => void
  onSelectCard: (selection: SpreadCardSelection, trigger: HTMLButtonElement) => void
  onExit: () => void
}

export function SpreadExamplesView({
  tutorial,
  cardsById,
  selectedIndex,
  onSelectExample,
  onSelectCard,
  onExit,
}: SpreadExamplesViewProps) {
  const selectedExample = tutorial.examples[selectedIndex] ?? tutorial.examples[0]
  if (!selectedExample) return null

  return (
    <article className="spread-examples">
      <header className="spread-title-block">
        <p className="spread-eyebrow">Ejemplos · {tutorial.tabLabel}</p>
        <h2>Tres preguntas de ejemplo</h2>
        <p className="spread-summary">
          Elige una pregunta para ver la tirada completa. Cada carta reúne la posición, el mensaje de la carta y
          la lectura comentada del ejemplo; puedes cambiar de pregunta cuando quieras.
        </p>
      </header>

      <fieldset className="spread-question-picker">
        <legend>Elige una pregunta</legend>
        {tutorial.examples.map((example, index) => (
          <label
            key={example.id}
            className="spread-question-option"
            data-selected={selectedIndex === index || undefined}
          >
            <input
              type="radio"
              name={`spread-example-${tutorial.id}`}
              value={index}
              checked={selectedIndex === index}
              onChange={() => onSelectExample(index)}
            />
            <span>{example.question}</span>
          </label>
        ))}
      </fieldset>

      <div className="spread-example-stage">
        <SpreadExampleView
          key={selectedExample.id}
          tutorial={tutorial}
          example={selectedExample}
          cardsById={cardsById}
          onSelectCard={onSelectCard}
          questionLabel="Pregunta seleccionada"
        />
      </div>

      <button className="spread-secondary-button" type="button" onClick={onExit}>
        Volver al tutorial
      </button>
    </article>
  )
}
