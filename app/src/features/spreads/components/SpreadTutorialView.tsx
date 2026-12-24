import type { Card } from '../../lessons'
import type { SpreadCardSelection, SpreadTutorial } from '../data/types'
import { SpreadExampleView } from './SpreadExampleView'

type SpreadTutorialViewProps = {
  tutorial: SpreadTutorial
  cardsById: Record<string, Card>
  onSelectCard: (selection: SpreadCardSelection, trigger: HTMLButtonElement) => void
  onExploreExamples: () => void
}

export function SpreadTutorialView({
  tutorial,
  cardsById,
  onSelectCard,
  onExploreExamples,
}: SpreadTutorialViewProps) {
  const featuredExample = tutorial.examples[0]
  if (!featuredExample) return null

  return (
    <article className="spread-tutorial">
      <header className="spread-title-block">
        <p className="spread-eyebrow">{tutorial.eyebrow}</p>
        <h2>{tutorial.title}</h2>
        <p className="spread-summary">{tutorial.summary}</p>
      </header>

      <section className="spread-section" aria-labelledby="spread-how-title">
        <h3 id="spread-how-title">Cómo funciona</h3>
        <ol className="spread-steps">
          {tutorial.steps.map((step, index) => (
            <li key={step.title}>
              <span className="spread-step-number" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <strong>{step.title}</strong>
                <p>{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="spread-section" aria-labelledby="spread-example-title">
        <h3 id="spread-example-title">Ejemplo</h3>
        <SpreadExampleView
          tutorial={tutorial}
          example={featuredExample}
          cardsById={cardsById}
          onSelectCard={onSelectCard}
        />
      </section>

      <details className="spread-sources">
        <summary>Fuentes y criterio de lectura</summary>
        <ul>
          {tutorial.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.title}
              </a>
            </li>
          ))}
        </ul>
        <p>
          Los ejemplos son didácticos y originales. Las fuentes orientan cómo se estructura una tirada y cómo
          formular preguntas abiertas.
        </p>
      </details>

      <button className="spread-primary-button" type="button" onClick={onExploreExamples}>
        Ver las 3 preguntas de ejemplo <span aria-hidden="true">→</span>
      </button>
    </article>
  )
}
