import { useCallback, useState } from 'react'
import type { Card } from '../../lessons'
import '../../../shared/components/arcane.css'
import { CardDetailDialog } from '../../../shared/components/CardDetailDialog'
import { GrimoirePage } from '../../../shared/components/GrimoirePage'
import { SiteHeader } from '../../../shared/components/SiteHeader'
import type { SpreadCardSelection, SpreadKind, SpreadTutorial } from '../data/types'
import { SpreadExamplesView } from './SpreadExamplesView'
import { SpreadTabs } from './SpreadTabs'
import { SpreadTutorialView } from './SpreadTutorialView'
import '../spreads.css'

type SpreadsScreenProps = {
  tutorials: readonly SpreadTutorial[]
  cardsById: Record<string, Card>
  onHome: () => void
}

type DetailState = {
  selection: SpreadCardSelection
  trigger: HTMLButtonElement
}

export function SpreadsScreen({ tutorials, cardsById, onHome }: SpreadsScreenProps) {
  const [activeId, setActiveId] = useState<SpreadKind>(() => tutorials[0]?.id ?? 'single')
  const [mode, setMode] = useState<'tutorial' | 'examples'>('tutorial')
  const [selectedExampleIndex, setSelectedExampleIndex] = useState(0)
  const [detail, setDetail] = useState<DetailState | null>(null)
  const tutorial = tutorials.find((item) => item.id === activeId) ?? tutorials[0]

  const closeDetail = useCallback(() => setDetail(null), [])

  if (!tutorial) return null

  const changeTab = (nextId: SpreadKind) => {
    setActiveId(nextId)
    setMode('tutorial')
    setSelectedExampleIndex(0)
    setDetail(null)
  }

  const openExamples = () => {
    setDetail(null)
    setSelectedExampleIndex(0)
    setMode('examples')
  }

  const exitExamples = () => {
    setDetail(null)
    setSelectedExampleIndex(0)
    setMode('tutorial')
  }

  const handleSelectCard = (selection: SpreadCardSelection, trigger: HTMLButtonElement) => {
    setDetail({ selection, trigger })
  }

  const detailCard = detail ? cardsById[detail.selection.cardId] : undefined

  return (
    <main className="app-shell arcane-shell spreads-shell">
      <SiteHeader backLabel="Volver al menú" onBack={onHome} />

      <section className="spreads-layout" aria-labelledby="spreads-title">
        <header className="spreads-heading">
          <p className="eyebrow">Guía de tiradas</p>
          <h1 id="spreads-title">Tiradas</h1>
          <p className="spreads-subtitle">
            Elige una tirada, descubre cómo funciona y explora tres preguntas de ejemplo con su lectura.
          </p>
        </header>

        <SpreadTabs tutorials={tutorials} activeId={tutorial.id} onChange={changeTab} />

        <GrimoirePage className="spreads-book">
          <div
            className="spread-page"
            id={`spread-panel-${tutorial.id}`}
            role="tabpanel"
            aria-labelledby={`spread-tab-${tutorial.id}`}
          >
            {mode === 'tutorial' ? (
              <SpreadTutorialView
                tutorial={tutorial}
                cardsById={cardsById}
                onSelectCard={handleSelectCard}
                onExploreExamples={openExamples}
              />
            ) : (
              <SpreadExamplesView
                tutorial={tutorial}
                cardsById={cardsById}
                selectedIndex={selectedExampleIndex}
                onSelectExample={setSelectedExampleIndex}
                onSelectCard={handleSelectCard}
                onExit={exitExamples}
              />
            )}
          </div>
        </GrimoirePage>
      </section>

      {detail && detailCard && (
        <CardDetailDialog
          card={detailCard}
          position={detail.selection.position}
          orientation={detail.selection.orientation}
          reading={detail.selection.reading}
          trigger={detail.trigger}
          onClose={closeDetail}
        />
      )}
    </main>
  )
}
