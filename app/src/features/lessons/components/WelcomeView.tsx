import type { Card, Lesson } from '../data/types'
import { CardArtwork } from './CardArtwork'

type WelcomeViewProps = {
  lesson: Lesson
  card: Card
  onBegin: () => void
}

export function WelcomeView({ lesson, card, onBegin }: WelcomeViewProps) {
  return (
    <section className="lesson-welcome" aria-labelledby="welcome-title">
      <CardArtwork card={card} variant="welcome" />

      <div className="welcome-copy-block">
        <p className="eyebrow">{lesson.eyebrow}</p>
        <h1 id="welcome-title">{lesson.title}</h1>
        <p className="lesson-length">
          {lesson.questions.length} preguntas <span aria-hidden="true">·</span> {lesson.estimatedMinutes} min
        </p>
        <button className="primary-button" onClick={onBegin}>
          Comenzar <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  )
}
