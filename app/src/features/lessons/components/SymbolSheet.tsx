import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { CardSymbol } from '../data/types'

type SymbolSheetProps = {
  symbol: CardSymbol
  onClose: () => void
}

export function SymbolSheet({ symbol, onClose }: SymbolSheetProps) {
  const [closing, setClosing] = useState(false)
  const sheetRef = useRef<HTMLElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const close = () => {
    if (closing) return
    setClosing(true)
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    timerRef.current = setTimeout(onClose, reducedMotion ? 0 : 180)
  }

  useLayoutEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const root = document.getElementById('root')
    const previousInert = root?.inert
    const previousHidden = root?.getAttribute('aria-hidden')
    const previousOverflow = document.body.style.overflow
    closeRef.current?.focus()
    if (root) {
      root.inert = true
      root.setAttribute('aria-hidden', 'true')
    }
    document.body.style.overflow = 'hidden'

    const frame = window.requestAnimationFrame?.(() => {
      const sheet = sheetRef.current
      if (!sheet || !previousFocus || !window.matchMedia?.('(max-width: 47.999rem)').matches) return
      const trigger = previousFocus.getBoundingClientRect()
      const sheetTop = window.innerHeight - sheet.offsetHeight
      if (trigger.bottom > sheetTop - 12) window.scrollBy({ top: trigger.bottom - sheetTop + 12, behavior: 'auto' })
    })

    return () => {
      if (frame !== undefined) window.cancelAnimationFrame?.(frame)
      if (timerRef.current !== null) clearTimeout(timerRef.current)
      if (root) {
        root.inert = previousInert ?? false
        if (previousHidden == null) root.removeAttribute('aria-hidden')
        else root.setAttribute('aria-hidden', previousHidden)
      }
      document.body.style.overflow = previousOverflow
      if (previousFocus?.isConnected) previousFocus.focus()
    }
  }, [])

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
      } else if (event.key === 'Tab') {
        const buttons = sheetRef.current?.querySelectorAll<HTMLButtonElement>('button')
        if (!buttons?.length) return
        const first = buttons[0]
        const last = buttons[buttons.length - 1]
        if (event.shiftKey && (document.activeElement === first || !sheetRef.current?.contains(document.activeElement))) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && (document.activeElement === last || !sheetRef.current?.contains(document.activeElement))) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  })

  return createPortal(
    <div className="observe-sheet-backdrop" data-closing={closing} onClick={(event) => {
      if (event.target === event.currentTarget) close()
    }}>
      <section
        ref={sheetRef}
        className="observe-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="observe-sheet-title"
        aria-describedby="observe-sheet-meaning"
        data-closing={closing}
      >
        <div className="observe-sheet-handle" aria-hidden="true" />
        <button ref={closeRef} type="button" className="observe-sheet-close" aria-label="Cerrar significado" onClick={close}>
          <span aria-hidden="true">×</span>
        </button>
        <div className="observe-sheet-content" role="region" aria-label="Significado del símbolo" tabIndex={0}>
          <h2 id="observe-sheet-title">{symbol.symbol}</h2>
          <p id="observe-sheet-meaning">{symbol.meaning}</p>
          {symbol.additionalInfo && <p className="observe-sheet-additional">{symbol.additionalInfo}</p>}
        </div>
        <button type="button" className="primary-button observe-sheet-done" onClick={close}>Entendido</button>
      </section>
    </div>,
    document.body,
  )
}
