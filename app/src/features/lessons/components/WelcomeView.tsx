import type { Card, Lesson } from '../data/types'
import { CardArtwork } from './CardArtwork'

type WelcomeViewProps = {
  lesson: Lesson
  card: Card
  onBegin: () => void
}

export function WelcomeView({ lesson, card, onBegin }: WelcomeViewProps) {
  return (
    <section className="welcome-layout" id="home" aria-labelledby="welcome-title">
      <div className="welcome-copy-block">
        <p className="eyebrow">{lesson.eyebrow}</p>
        <h1 id="welcome-title">{lesson.title}</h1>
        <p className="welcome-description">{lesson.intro}</p>
        <button className="primary-button" onClick={onBegin}>Comenzar la lección <span aria-hidden="true">→</span></button>
        <p className="lesson-length">
          {lesson.questions.length} preguntas <span aria-hidden="true">·</span> Unos {lesson.estimatedMinutes} minutos
        </p>
      </div>
      <CardArtwork card={card} variant="welcome" />
    </section>
  )
}
