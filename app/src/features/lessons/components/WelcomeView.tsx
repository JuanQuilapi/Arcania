import { useMemo, useState } from 'react'
import type { Card, Lesson } from '../data/types'
import { CardArtwork } from './CardArtwork'

type WelcomeViewProps = {
  lesson: Lesson
  card: Card
  onBegin: () => void
}

type WelcomeTab = 'discover' | 'observe' | 'lesson'

export function WelcomeView({ lesson, card, onBegin }: WelcomeViewProps) {
  const [activeTab, setActiveTab] = useState<WelcomeTab>('discover')

  const observeItems = useMemo(() => {
    if (card.observe && card.observe.length > 0) {
      return card.observe
    }

    const firstQuestion = lesson.questions[0]
    if (!firstQuestion) {
      return []
    }

    return [
      {
        symbol: 'Punto de atención',
        meaning: firstQuestion.explanation,
      },
    ]
  }, [card.observe, lesson.questions])

  const keywords = card.discover?.keywords ?? []

  return (
    <section className="lesson-welcome" aria-labelledby="welcome-title">
      <header className="welcome-header">
        <CardArtwork card={card} variant="welcome" />
        <div className="welcome-heading">
          <p className="eyebrow">{lesson.eyebrow}</p>
          <h1 id="welcome-title">{card.name}</h1>
        </div>
      </header>

      <div className="welcome-copy-block card-preview-content">
        <div className="card-preview-tabs" role="tablist" aria-label="Secciones de la carta">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'discover'}
            className="card-preview-tab"
            onClick={() => setActiveTab('discover')}
          >
            Descubrir
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'observe'}
            className="card-preview-tab"
            onClick={() => setActiveTab('observe')}
          >
            Observar
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'lesson'}
            className="card-preview-tab"
            onClick={() => setActiveTab('lesson')}
          >
            Lección
          </button>
        </div>

        {activeTab === 'discover' ? (
          <article className="card-preview-panel" role="tabpanel" aria-label="Descubrir">
            <h2>{lesson.title}</h2>
            <p>{card.discover?.summary ?? lesson.intro}</p>

            <h3>Palabras clave</h3>
            <ul className="keyword-list" aria-label="Palabras clave">
              {keywords.length > 0 ? (
                keywords.map((keyword) => <li key={keyword}>{keyword}</li>)
              ) : (
                <li>Significados iniciales</li>
              )}
            </ul>
          </article>
        ) : null}

        {activeTab === 'observe' ? (
          <article className="card-preview-panel" role="tabpanel" aria-label="Observar">
            <h2>Símbolos observables</h2>
            <ul className="observe-list">
              {observeItems.map((item) => (
                <li key={item.symbol}>
                  <strong>{item.symbol}</strong>
                  <p>{item.meaning}</p>
                </li>
              ))}
            </ul>
          </article>
        ) : null}

        {activeTab === 'lesson' ? (
          <article className="card-preview-panel" role="tabpanel" aria-label="Lección">
            <h2>{lesson.title}</h2>
            <p>{lesson.intro}</p>
            <p className="lesson-length">
              {lesson.questions.length} preguntas <span aria-hidden="true">·</span>{' '}
              {lesson.estimatedMinutes} min
            </p>
            <button className="primary-button" onClick={onBegin}>
              Continuar <span aria-hidden="true">→</span>
            </button>
          </article>
        ) : null}
      </div>
    </section>
  )
}
