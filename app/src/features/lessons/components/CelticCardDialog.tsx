import { useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { Card, CardOrientation } from '../data/types'

type CelticCardDialogProps = {
  card: Card
  position: number
  label: string
  meaning: string
  orientation: CardOrientation
  status: string
  trigger: HTMLButtonElement
  onClose: () => void
}

export function CelticCardDialog({
  card, position, label, meaning, orientation, status, trigger, onClose,
}: CelticCardDialogProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    const root = document.getElementById('root')
    const previousInert = root?.inert ?? false
    const previousOverflow = document.body.style.overflow
    closeRef.current?.focus({ preventScroll: true })
    if (root) root.inert = true
    document.body.style.overflow = 'hidden'

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        onClose()
      } else if (event.key === 'Tab') {
        event.preventDefault()
        closeRef.current?.focus({ preventScroll: true })
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('keydown', handleKey)
      if (root) root.inert = previousInert
      document.body.style.overflow = previousOverflow
      if (trigger.isConnected) trigger.focus({ preventScroll: true })
    }
  }, [trigger, onClose])

  return createPortal(
    <div className="celtic-dialog-backdrop" onClick={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className="celtic-dialog" role="dialog" aria-modal="true"
        aria-labelledby="celtic-dialog-title" aria-describedby="celtic-dialog-meaning">
        <button ref={closeRef} type="button" className="celtic-dialog-close"
          aria-label="Cerrar detalle de carta" onClick={onClose}>×</button>
        <img src={card.image.localPath} alt="" data-orientation={orientation} />
        <div className="celtic-dialog-copy">
          <p className="celtic-dialog-position">{position}. {label}{status && ` · ${status}`}</p>
          <h2 id="celtic-dialog-title">{card.name}</h2>
          <p id="celtic-dialog-meaning">{meaning}</p>
        </div>
      </section>
    </div>,
    document.body,
  )
}
