import { passingAnswers, questionsPerRound } from '../domain/practiceRules'
import { useState, type KeyboardEvent } from 'react'
import type { Card, CardOrientation, CardSymbol, Lesson } from '../data/types'
import { exploreSymbol, getSymbolId } from '../domain/observation'
import { CardArtwork } from './CardArtwork'
import { ObserveView } from './ObserveView'

type WelcomeViewProps = {
  lesson: Lesson
  card: Card
  activeTab: WelcomeTab
  onTabChange: (tab: WelcomeTab) => void
  onPractice: () => void
  onEvaluate: () => void
  evaluationUnlocked: boolean
  mastered: boolean
  due: boolean
}

export type WelcomeTab = 'discover' | 'observe' | 'lesson'

const tabs = [
  { id: 'discover', label: 'Descubrir', icon: '✷' },
  { id: 'observe', label: 'Observar', icon: '◎' },
  { id: 'lesson', label: 'Lección', icon: '▤' },
] as const

export function WelcomeView({ lesson, card, activeTab, onTabChange, onPractice, onEvaluate, evaluationUnlocked, mastered, due }: WelcomeViewProps) {

  const [orientations, setOrientations] = useState<Record<string, CardOrientation>>({})
  const orientation = orientations[card.id] ?? 'upright'
  const [exploration, setExploration] = useState<Record<string, string[]>>({})
  const [selection, setSelection] = useState<{ cardId: string; symbol: CardSymbol } | null>(null)
  const explored = exploration[card.id] ?? []
  const selected = selection?.cardId === card.id ? selection.symbol : null
  const observeItems = card.observe?.length
    ? card.observe
    : [{ id: 'attention-point', symbol: 'Punto de atención', meaning: lesson.intro }]

  const selectSymbol = (symbol: CardSymbol) => {
    const symbolId = getSymbolId(symbol)
    setExploration((previous) => ({ ...previous, [card.id]: exploreSymbol(previous[card.id] ?? [], symbolId) }))
    setSelection({ cardId: card.id, symbol })
  }

  const discovery = orientation === 'reversed' ? card.reversed ?? card.discover : card.discover
  const keywords = discovery?.keywords ?? []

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
          <CardArtwork card={card} variant="welcome"
            orientation={activeTab === 'discover' ? orientation : 'upright'} />
          <figcaption>
            <a href={card.image.sourceUrl} target="_blank" rel="noreferrer">{card.image.creator}</a>
            <span aria-hidden="true"> · </span>
            <span>{card.edition}</span>
            <a href={card.image.licenseUrl} target="_blank" rel="noreferrer">{card.image.licenseName}</a>
          </figcaption>
        </figure>
      )}

      {activeTab !== 'lesson' && card.reversed && (
        <div className="card-orientation" data-orientation={orientation} role="group" aria-label="Orientación de la carta">
          {(['upright', 'reversed'] as const).map((value) => (
            <button key={value} type="button" aria-pressed={orientation === value}
              onClick={() => setOrientations((previous) => ({ ...previous, [card.id]: value }))}>
              <span className="orientation-chip">
                <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false">
                  <rect x="3.5" y="1.5" width="9" height="13" rx="1.5" />
                  <path d="M8 11V5m-2 2 2-2 2 2" transform={value === 'reversed' ? 'rotate(180 8 8)' : undefined} />
                </svg>
                {value === 'upright' ? 'Al derecho' : 'Invertida'}
              </span>
            </button>
          ))}
        </div>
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
            <p className="card-detail-summary">{discovery?.summary ?? lesson.intro}</p>

            {keywords.length > 0 && (
              <section className="card-detail-keywords" aria-labelledby="card-keywords-title">
                <h3 id="card-keywords-title">Palabras clave</h3>
                <ul className="keyword-list" aria-label="Palabras clave">
                  {keywords.map((keyword) => <li key={keyword}>{keyword}</li>)}
                </ul>
              </section>
            )}
            {orientation === 'reversed' && card.reversed && (
              <details className="reversal-note">
                <summary>Sobre esta lectura</summary>
                <p>Una inversión puede expresar bloqueo, exceso o un proceso interno. Es una lectura posible, no un significado único.</p>
                <ul>
                  <li><a href="https://www.learntarot.com/howcard.htm" target="_blank" rel="noreferrer">Joan Bunning · Lectura de cartas</a></li>
                  <li><a href="https://labyrinthos.co/blogs/learn-tarot-with-labyrinthos-academy/how-to-interpret-reversed-tarot-cards" target="_blank" rel="noreferrer">Labyrinthos · Cartas invertidas</a></li>
                </ul>
              </details>
            )}

            <button className="primary-button card-detail-continue" onClick={() => onTabChange('observe')}>
              Continuar <span aria-hidden="true">›</span>
            </button>
          </article>

          <article id="card-panel-observe" className="card-preview-panel" role="tabpanel" aria-labelledby="card-tab-observe" hidden={activeTab !== 'observe'}>
            {activeTab === 'observe' && (
              <ObserveView card={card} orientation={orientation} symbols={observeItems} explored={explored} selected={selected}
                onSelect={selectSymbol} onClose={() => setSelection(null)} onContinue={() => onTabChange('lesson')} />
            )}
          </article>

          <article id="card-panel-lesson" className="card-preview-panel" role="tabpanel" aria-labelledby="card-tab-lesson" hidden={activeTab !== 'lesson'}>
            <h2>{lesson.title}</h2>
            <p>{lesson.intro}</p>
            <p className="lesson-length">
              {questionsPerRound} preguntas <span aria-hidden="true">·</span>{' '}
              {lesson.estimatedMinutes} min
            </p>
            <p>{mastered ? 'Estrella obtenida. Puedes volver a practicar o evaluarte.' :
              evaluationUnlocked ? 'Evaluación disponible.' : 'Completa una sesión de práctica para desbloquear la evaluación de este nivel.'}</p>
            <p>Obtén la estrella con al menos {passingAnswers} de {questionsPerRound} respuestas correctas.</p>
            {due && <p>Hay respuestas pendientes de repaso en la práctica.</p>}
            <div className="lesson-actions">
              <button className="primary-button" onClick={onPractice}>Practicar</button>
              <button className="text-button" disabled={!evaluationUnlocked} onClick={onEvaluate}>Evaluación</button>
            </div>
          </article>
      </div>
    </section>
  )
}
