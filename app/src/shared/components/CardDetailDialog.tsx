import { useId, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import './card-detail-dialog.css'

export type CardDetailDialogOrientation = 'upright' | 'reversed'

export type CardDetailDialogCard = {
  name: string
  image: { localPath: string }
  discover?: { summary: string; keywords: string[] }
  reversed?: { summary: string; keywords: string[] }
}

export type CardDetailDialogPosition = {
  number?: number
  label: string
  meaning: string
  status?: string
}

type CardDetailDialogProps = {
  card: CardDetailDialogCard
  position: CardDetailDialogPosition
  orientation: CardDetailDialogOrientation
  reading?: string
  trigger: HTMLButtonElement
  onClose: () => void
}

export function CardDetailDialog({
  card,
  position,
  orientation,
  reading,
  trigger,
  onClose,
}: CardDetailDialogProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const id = useId().replace(/:/g, '')
  const titleId = `card-detail-dialog-title-${id}`
  const messageId = `card-detail-dialog-message-${id}`
  const keywords = orientation === 'reversed' ? card.reversed?.keywords : card.discover?.keywords
  const cardMessage =
    orientation === 'reversed' ? card.reversed?.summary : card.discover?.summary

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
    <div
      className="card-detail-dialog-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="card-detail-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={messageId}
      >
        <button
          ref={closeRef}
          type="button"
          className="card-detail-dialog-close"
          aria-label="Cerrar detalle de carta"
          onClick={onClose}
        >
          ×
        </button>
        <div className="card-detail-dialog-art">
          <img src={card.image.localPath} alt="" data-orientation={orientation} />
        </div>
        <div className="card-detail-dialog-copy">
          <p className="card-detail-dialog-position-line">
            {position.number ? `${position.number}. ` : ''}
            {position.label}
            {position.status ? ` · ${position.status}` : ''}
          </p>
          <h2 id={titleId}>{card.name}</h2>
          <p className="card-detail-dialog-orientation">
            {orientation === 'reversed' ? 'Invertida' : 'Al derecho'}
          </p>
          <div className="card-detail-dialog-block">
            <h3>La posición: {position.label}</h3>
            <p>{position.meaning}</p>
          </div>
          <div id={messageId} className="card-detail-dialog-block">
            <h3>Mensaje de la carta</h3>
            <p>{cardMessage}</p>
            {keywords && keywords.length > 0 && (
              <ul className="card-detail-dialog-keywords" aria-label="Palabras clave">
                {keywords.map((keyword) => (
                  <li key={keyword}>{keyword}</li>
                ))}
              </ul>
            )}
          </div>
          {reading && (
            <div className="card-detail-dialog-block card-detail-dialog-reading">
              <h3>Lectura</h3>
              <p>{reading}</p>
            </div>
          )}
        </div>
      </section>
    </div>,
    document.body,
  )
}
