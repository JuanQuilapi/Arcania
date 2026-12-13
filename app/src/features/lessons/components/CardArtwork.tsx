import type { Card } from '../data/types'

type CardArtworkProps = {
  card: Card
  variant: 'welcome' | 'lesson'
}

export function CardArtwork({ card, variant }: CardArtworkProps) {
  if (variant === 'welcome') {
    return (
      <figure className="welcome-artwork">
        <img src={card.image.localPath} alt={card.image.alt} />
        <figcaption>
          <span>{card.name.toUpperCase()} · {card.number} · Ilustración: {card.image.creator}</span>
          <a href={card.image.sourceUrl} target="_blank" rel="noreferrer">Ficha de imagen y derechos ↗</a>
          <a href={card.image.licenseUrl} target="_blank" rel="noreferrer">{card.image.licenseName} ↗</a>
        </figcaption>
      </figure>
    )
  }

  return (
    <aside className="lesson-visual">
      <p className="eyebrow">{card.edition}</p>
      <figure className="card-artwork">
        <img src={card.image.localPath} alt={card.image.alt} />
        <figcaption>
          <span>{card.name.toUpperCase()}</span>
          <span>{card.numberLabel.toUpperCase()}</span>
        </figcaption>
      </figure>
      <div className="image-credit">
        <span>Ilustración: {card.image.creator}</span>
        <a href={card.image.sourceUrl} target="_blank" rel="noreferrer">Wikimedia Commons · ficha y derechos ↗</a>
        <span>Commons identifica este archivo como de dominio público. Consulta su ficha para conocer las notas sobre derechos.</span>
        <a href={card.image.licenseUrl} target="_blank" rel="noreferrer">{card.image.licenseName} ↗</a>
      </div>
    </aside>
  )
}
