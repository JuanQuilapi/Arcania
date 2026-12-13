import type { Card } from '../data/types'

type CardArtworkProps = {
  card: Card
  variant: 'welcome' | 'lesson' | 'completion'
}

export function CardArtwork({ card, variant }: CardArtworkProps) {
  const imageAlt = `${card.name}, carta del tarot`

  if (variant === 'welcome') {
    return (
      <figure className="welcome-artwork">
        <img src={card.image.localPath} alt={imageAlt} />
      </figure>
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
    <aside className="lesson-visual">
      <figure className="card-artwork">
        <img src={card.image.localPath} alt={imageAlt} />
      </figure>
    </aside>
  )
}
