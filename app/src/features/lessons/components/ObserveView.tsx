import type { Card, CardSymbol } from '../data/types'
import { getSymbolId } from '../domain/observation'
import { InteractiveTarotCard } from './InteractiveTarotCard'
import { SymbolSheet } from './SymbolSheet'
import '../observe.css'

type ObserveViewProps = {
  card: Card
  symbols: CardSymbol[]
  explored: string[]
  selected: CardSymbol | null
  onSelect: (symbol: CardSymbol) => void
  onClose: () => void
  onContinue: () => void
}

export function ObserveView({ card, symbols, explored, selected, onSelect, onClose, onContinue }: ObserveViewProps) {
  const positioned = symbols.filter((symbol) => symbol.position)
  const unpositioned = symbols.filter((symbol) => !symbol.position)
  const exploredCount = symbols.filter((symbol) => explored.includes(getSymbolId(symbol))).length
  const allExplored = symbols.length > 0 && exploredCount === symbols.length

  return (
    <div className="observe-view">
      <h2>Explora sus símbolos</h2>
      <p className="observe-instruction">Toca los puntos luminosos para descubrir los secretos de la carta</p>
      {positioned.length === 0 && symbols.length > 0 && <p className="observe-instruction">También puedes consultar los símbolos en la lista.</p>}

      <figure className="card-detail-artwork observe-artwork">
        <InteractiveTarotCard
          card={card}
          symbols={positioned}
          explored={explored}
          selectedId={selected ? getSymbolId(selected) : null}
          onSelect={onSelect}
        />
        <figcaption>
          <a href={card.image.sourceUrl} target="_blank" rel="noreferrer">{card.image.creator}</a>
          <span aria-hidden="true"> · </span>
          <span>{card.edition}</span>
          <a href={card.image.licenseUrl} target="_blank" rel="noreferrer">{card.image.licenseName}</a>
        </figcaption>
      </figure>

      {unpositioned.length > 0 && (
        <ul className="observe-list" aria-label="Símbolos para consultar">
          {unpositioned.map((symbol) => {
            const visited = explored.includes(getSymbolId(symbol))
            return (
              <li key={getSymbolId(symbol)}>
                <button type="button" className="observe-list-button" aria-label={`Consultar ${symbol.symbol}${visited ? ', explorado' : ''}`} aria-haspopup="dialog" onClick={() => onSelect(symbol)}>
                  <strong>{symbol.symbol}</strong>
                  <span aria-hidden="true">{visited ? '✓' : '›'}</span>
                </button>
                <p>{symbol.meaning}</p>
              </li>
            )
          })}
        </ul>
      )}

      {symbols.length > 0 && (
        <div className="observe-progress">
          <div
            className="observe-progress-track"
            role="progressbar"
            aria-label="Símbolos explorados"
            aria-valuemin={0}
            aria-valuemax={symbols.length}
            aria-valuenow={exploredCount}
          >
            <span style={{ width: `${(exploredCount / symbols.length) * 100}%` }} />
          </div>
          <p aria-live="polite">{exploredCount}/{symbols.length} símbolos explorados</p>
          {allExplored && <p className="observe-congratulations" role="status">¡Has descubierto todos los símbolos!</p>}
        </div>
      )}

      <button type="button" className="primary-button card-detail-continue" onClick={onContinue}>
        Continuar <span aria-hidden="true">›</span>
      </button>

      {selected && <SymbolSheet symbol={selected} onClose={onClose} />}
    </div>
  )
}
