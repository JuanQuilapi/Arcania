import type { Card, CardOrientation, CardSymbol } from '../data/types'
import { getSymbolId } from '../domain/observation'

type InteractiveTarotCardProps = {
  card: Card
  orientation: CardOrientation
  symbols: CardSymbol[]
  explored: string[]
  selectedId: string | null
  onSelect: (symbol: CardSymbol) => void
}

export function InteractiveTarotCard({ card, orientation, symbols, explored, selectedId, onSelect }: InteractiveTarotCardProps) {
  return (
    <div className="interactive-tarot-card" data-orientation={orientation}>
      <img src={card.image.localPath} alt={`${card.name}, carta del tarot${orientation === 'reversed' ? ', invertida' : ''}`} />
      {symbols.map((symbol) => {
        if (!symbol.position) return null
        const id = getSymbolId(symbol)
        const visited = explored.includes(id)
        const selected = selectedId === id

        return (
          <button
            key={id}
            type="button"
            className="observe-hotspot"
            style={{
              left: `${orientation === 'reversed' ? 100 - symbol.position.x : symbol.position.x}%`,
              top: `${orientation === 'reversed' ? 100 - symbol.position.y : symbol.position.y}%`,
            }}
            aria-label={`${symbol.symbol}${orientation === 'reversed' ? ', carta invertida' : ''}${visited ? ', explorado' : ''}`}
            aria-haspopup="dialog"
            aria-pressed={selected}
            data-state={selected ? 'selected' : visited ? 'explored' : 'unexplored'}
            onClick={() => onSelect(symbol)}
          >
            <span className="observe-hotspot__icon" aria-hidden="true">
              {visited ? (
                <svg viewBox="0 0 24 24" fill="none"><path d="m5 12 4 4 10-10" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none"><path d="M12 2.5 14.3 9.7 21.5 12 14.3 14.3 12 21.5 9.7 14.3 2.5 12 9.7 9.7Z" /></svg>
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}
