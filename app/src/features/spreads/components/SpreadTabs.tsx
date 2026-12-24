import type { KeyboardEvent } from 'react'
import type { SpreadKind, SpreadTutorial } from '../data/types'

type SpreadTabsProps = {
  tutorials: readonly SpreadTutorial[]
  activeId: SpreadKind
  onChange: (id: SpreadKind) => void
}

export function SpreadTabs({ tutorials, activeId, onChange }: SpreadTabsProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tutorials.length
    else if (event.key === 'ArrowLeft') nextIndex = (index + tutorials.length - 1) % tutorials.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = tutorials.length - 1
    else return

    event.preventDefault()
    const next = tutorials[nextIndex]
    if (!next) return
    onChange(next.id)
    event.currentTarget.parentElement
      ?.querySelector<HTMLButtonElement>(`#spread-tab-${next.id}`)
      ?.focus()
  }

  return (
    <div className="spread-tabs" role="tablist" aria-label="Tipos de tirada">
      {tutorials.map((tutorial, index) => (
        <button
          key={tutorial.id}
          type="button"
          role="tab"
          id={`spread-tab-${tutorial.id}`}
          aria-controls={`spread-panel-${tutorial.id}`}
          aria-selected={activeId === tutorial.id}
          tabIndex={activeId === tutorial.id ? 0 : -1}
          className="spread-tab"
          onClick={() => onChange(tutorial.id)}
          onKeyDown={(event) => handleKeyDown(event, index)}
        >
          <span aria-hidden="true">{tutorial.icon}</span> {tutorial.tabLabel}
        </button>
      ))}
    </div>
  )
}
