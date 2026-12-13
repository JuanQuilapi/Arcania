import type { Card } from '../data/types'

type CardArtworkProps = {
  card: Card
  variant: 'welcome' | 'lesson' | 'completion'
}

export function CardArtwork({ card, variant }: CardArtworkProps) {
  if (variant === 'welcome') {
    return (
      <figure className="welcome-artwork">
        <img src={card.image.localPath} alt={card.image.alt} />
        <figcaption>
          <span>{card.name} · {card.numberLabel}</span>
          <span>Ilustración: {card.image.creator}</span>
          <a
            href={card.image.licenseUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={card.image.licenseName}
          >
            Licencia ↗
          </a>
        </figcaption>
      </figure>
    )
  }

  if (variant === 'completion') {
    return (
      <figure className="completion-artwork">
        <img src={card.image.localPath} alt={card.image.alt} />
        <figcaption>{card.name} · {card.numberLabel}</figcaption>
      </figure>
    )
  }

  return (
    <aside className="lesson-visual">
      <figure className="card-artwork">
        <img src={card.image.localPath} alt={card.image.alt} />
      </figure>
      <div className="image-credit">
        <span>{card.name} · {card.numberLabel}</span>
        <span>{card.image.creator}</span>
        <span>
          <a
            href={card.image.sourceUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Ficha de imagen y derechos en Wikimedia Commons"
          >
            Commons
          </a>
          {' · '}
          <a
            href={card.image.licenseUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={card.image.licenseName}
          >
            Licencia
          </a>
        </span>
      </div>
    </aside>
  )
}
