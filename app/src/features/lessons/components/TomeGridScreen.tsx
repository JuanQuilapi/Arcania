import { SiteHeader } from '../../../shared/components/SiteHeader'
import type { Card, Lesson } from '../data/types'
import { maxCardStars } from '../domain/cardProgress'
import '../lessons.css'

export type TomeCard = {
  card: Card
  lesson: Lesson | null
  levelLabel: string
  unlocked: boolean
  stars: number
  completedLessons: number
  totalLessons: number
}

type TomeGridScreenProps = {
  tomeTitle: string
  cards: TomeCard[]
  onHome: () => void
  onOpenCard: (lessonId: string) => void
}

function CardStars({ cardName, stars }: { cardName: string; stars: number }) {
  return (
    <span
      className="tome-card-stars"
      role="img"
      aria-label={`Progreso de ${cardName}: ${stars} de ${maxCardStars} estrellas`}
    >
      {Array.from({ length: maxCardStars }, (_, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={index < stars ? 'star star-filled' : 'star star-empty'}
        >
          {index < stars ? '★' : '☆'}
        </span>
      ))}
    </span>
  )
}

export function TomeGridScreen({ tomeTitle, cards, onHome, onOpenCard }: TomeGridScreenProps) {
  return (
    <main className="app-shell">
      <SiteHeader onHome={onHome} />

      <section className="tome-grid-layout" aria-labelledby="tome-grid-title">
        <p className="eyebrow">Cartas del tomo</p>
        <h1 id="tome-grid-title">{tomeTitle}</h1>

        <ul className="tome-grid" aria-label={`Cartas de ${tomeTitle}`}>
          {cards.map(({ card, lesson, levelLabel, unlocked, stars, completedLessons, totalLessons }) => (
            <li key={card.id}>
              {lesson && unlocked ? (
                <button
                  className="tome-card"
                  type="button"
                  onClick={() => onOpenCard(lesson.id)}
                  aria-label={`Abrir ${card.name} ${levelLabel.toLowerCase()}`}
                >
                  <img src={card.image.localPath} alt={card.image.alt} loading="lazy" />
                  <span className="tome-card-number">Arcano {card.number}</span>
                  <span className="tome-card-name">{card.name}</span>
                  <CardStars cardName={card.name} stars={stars} />
                  <span className="tome-card-level">
                    {levelLabel} · {completedLessons}/{totalLessons}
                  </span>
                </button>
              ) : (
                <article
                  className="tome-card tome-card-locked"
                  aria-label={`${card.name} bloqueada`}
                >
                  <img src={card.image.localPath} alt={card.image.alt} loading="lazy" />
                  <span className="tome-card-number">Arcano {card.number}</span>
                  <span className="tome-card-name">{card.name}</span>
                  <CardStars cardName={card.name} stars={stars} />
                  <span className="tome-card-level">
                    {levelLabel} · {completedLessons}/{totalLessons}
                  </span>
                </article>
              )}
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
