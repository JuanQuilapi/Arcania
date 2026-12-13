import { SiteHeader } from '../../../shared/components/SiteHeader'
import type { Card } from '../data/types'
import '../lessons.css'

type TomeCard = {
  card: Card
  lessonId: string
}

type TomeGridScreenProps = {
  tomeTitle: string
  cards: TomeCard[]
  onHome: () => void
  onOpenCard: (lessonId: string) => void
}

export function TomeGridScreen({ tomeTitle, cards, onHome, onOpenCard }: TomeGridScreenProps) {
  return (
    <main className="app-shell">
      <SiteHeader onHome={onHome} />

      <section className="tome-grid-layout" aria-labelledby="tome-grid-title">
        <p className="eyebrow">Cartas desbloqueadas</p>
        <h1 id="tome-grid-title">{tomeTitle}</h1>

        <ul className="tome-grid" aria-label={`Cartas desbloqueadas de ${tomeTitle}`}>
          {cards.map(({ card, lessonId }) => (
            <li key={card.id}>
              <button
                className="tome-card"
                type="button"
                onClick={() => onOpenCard(lessonId)}
                aria-label={`Abrir ${card.name}`}
              >
                <img src={card.image.localPath} alt={card.image.alt} loading="lazy" />
                <span>{card.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
