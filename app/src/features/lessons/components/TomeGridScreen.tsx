import { SiteHeader } from '../../../shared/components/SiteHeader'
import type { Card, Lesson } from '../data/types'
import '../lessons.css'

export type TomeCard = {
  card: Card
  lesson: Lesson | null
  levelLabel: string
  unlocked: boolean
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
        <p className="eyebrow">Cartas del tomo</p>
        <h1 id="tome-grid-title">{tomeTitle}</h1>

        <ul className="tome-grid" aria-label={`Cartas de ${tomeTitle}`}>
          {cards.map(({ card, lesson, levelLabel, unlocked }) => (
            <li key={card.id}>
              {lesson && unlocked ? (
                <button
                  className="tome-card"
                  type="button"
                  onClick={() => onOpenCard(lesson.id)}
                  aria-label={`Abrir ${card.name} ${levelLabel.toLowerCase()}`}
                >
                  <img src={card.image.localPath} alt={card.image.alt} loading="lazy" />
                  <span>{card.name}</span>
                  <span className="tome-card-level">{levelLabel}</span>
                </button>
              ) : (
                <article className="tome-card tome-card-locked" aria-label={`${card.name} bloqueada`}>
                  <img src={card.image.localPath} alt={card.image.alt} loading="lazy" />
                  <span>{card.name}</span>
                  <span className="tome-card-level">{levelLabel}</span>
                </article>
              )}
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
