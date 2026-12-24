import type { Card, CardOrientation } from '../data/types'

type CardArtworkProps = {
  card: Card
  variant: 'welcome' | 'lesson' | 'completion'
  orientation?: CardOrientation
}

export function CardArtwork({ card, variant, orientation = 'upright' }: CardArtworkProps) {
  const imageAlt = `${card.name}, carta del tarot${orientation === 'reversed' ? ', invertida' : ''}`

  if (variant === 'welcome') {
    return (
      <div className="welcome-artwork" data-orientation={orientation}>
        <img src={card.image.localPath} alt={imageAlt} />
      </div>
    )
  }

  if (variant === 'completion') {
    return (
      <figure className="completion-artwork">
        <img src={card.image.localPath} alt={imageAlt} />
      </figure>
    )
  }

  return (
    <aside className="lesson-visual" data-orientation={orientation}>
      <figure className="card-artwork">
        <img src={card.image.localPath} alt={imageAlt} />
      </figure>
    </aside>
  )
}
