import { useMemo, useState, type KeyboardEvent } from 'react'
import type { Card, CardSymbol, Lesson } from '../data/types'
import { exploreSymbol, getSymbolId } from '../domain/observation'
import { CardArtwork } from './CardArtwork'
import { ObserveView } from './ObserveView'

type WelcomeViewProps = {
  lesson: Lesson
  card: Card
  activeTab: WelcomeTab
  onTabChange: (tab: WelcomeTab) => void
  onBegin: () => void
}

export type WelcomeTab = 'discover' | 'observe' | 'lesson'

const tabs = [
  { id: 'discover', label: 'Descubrir', icon: '✷' },
  { id: 'observe', label: 'Observar', icon: '◎' },
  { id: 'lesson', label: 'Lección', icon: '▤' },
] as const

export function WelcomeView({ lesson, card, activeTab, onTabChange, onBegin }: WelcomeViewProps) {
  const [exploration, setExploration] = useState<Record<string, string[]>>({})
  const [selection, setSelection] = useState<{ cardId: string; symbol: CardSymbol } | null>(null)
  const explored = exploration[card.id] ?? []
  const selected = selection?.cardId === card.id ? selection.symbol : null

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
        id: 'attention-point',
        symbol: 'Punto de atención',
        meaning: firstQuestion.explanation,
      },
    ]
  }, [card.observe, lesson.questions])

  const keywords = card.discover?.keywords ?? []

  const selectSymbol = (symbol: CardSymbol) => {
    const symbolId = getSymbolId(symbol)
    setExploration((previous) => ({ ...previous, [card.id]: exploreSymbol(previous[card.id] ?? [], symbolId) }))
    setSelection({ cardId: card.id, symbol })
  }

  const handleTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length
    else if (event.key === 'ArrowLeft') nextIndex = (index + tabs.length - 1) % tabs.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = tabs.length - 1
    else return

    event.preventDefault()
    const nextTab = tabs[nextIndex].id
    onTabChange(nextTab)
    event.currentTarget.parentElement?.querySelector<HTMLButtonElement>(`#card-tab-${nextTab}`)?.focus()
  }

  return (
    <section className="lesson-welcome" aria-labelledby="welcome-title">
      <header className="welcome-header">
        <p className="card-detail-number" aria-label={`Carta ${card.numberLabel}`}>{card.number.padStart(2, '0')}</p>
        <h1 id="welcome-title">{card.name}</h1>
      </header>

      {activeTab !== 'observe' && (
        <figure className="card-detail-artwork">
          <CardArtwork card={card} variant="welcome" />
          <figcaption>
            <a href={card.image.sourceUrl} target="_blank" rel="noreferrer">{card.image.creator}</a>
            <span aria-hidden="true"> · </span>
            <span>{card.edition}</span>
            <a href={card.image.licenseUrl} target="_blank" rel="noreferrer">{card.image.licenseName}</a>
          </figcaption>
        </figure>
      )}

      <div className="welcome-copy-block card-preview-content">
        <div className="card-preview-tabs" role="tablist" aria-label="Secciones de la carta">
          {tabs.map((tab, index) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`card-tab-${tab.id}`}
            aria-controls={`card-panel-${tab.id}`}
            aria-selected={activeTab === tab.id}
            tabIndex={activeTab === tab.id ? 0 : -1}
            className="card-preview-tab"
            onClick={() => onTabChange(tab.id)}
            onKeyDown={(event) => handleTabKey(event, index)}
          >
            <span aria-hidden="true">{tab.icon}</span> {tab.label}
          </button>
          ))}
        </div>

          <article id="card-panel-discover" className="card-preview-panel" role="tabpanel" aria-labelledby="card-tab-discover" hidden={activeTab !== 'discover'}>
            <h2 className="card-detail-section-title">{lesson.title}</h2>
            <p className="card-detail-summary">{card.discover?.summary ?? lesson.intro}</p>

            {keywords.length > 0 && (
              <section className="card-detail-keywords" aria-labelledby="card-keywords-title">
                <h3 id="card-keywords-title">Palabras clave</h3>
                <ul className="keyword-list" aria-label="Palabras clave">
                  {keywords.map((keyword) => <li key={keyword}>{keyword}</li>)}
                </ul>
              </section>
            )}
            <button className="primary-button card-detail-continue" onClick={() => onTabChange('observe')}>
              Continuar <span aria-hidden="true">›</span>
            </button>
          </article>

          <article id="card-panel-observe" className="card-preview-panel" role="tabpanel" aria-labelledby="card-tab-observe" hidden={activeTab !== 'observe'}>
            {activeTab === 'observe' && (
              <ObserveView
                card={card}
                symbols={observeItems}
                explored={explored}
                selected={selected}
                onSelect={selectSymbol}
                onClose={() => setSelection(null)}
                onContinue={() => onTabChange('lesson')}
              />
            )}
          </article>

          <article id="card-panel-lesson" className="card-preview-panel" role="tabpanel" aria-labelledby="card-tab-lesson" hidden={activeTab !== 'lesson'}>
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
      </div>
    </section>
  )
}
