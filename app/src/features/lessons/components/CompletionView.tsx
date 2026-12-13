import type { Card, Lesson } from '../data/types'
import { CardArtwork } from './CardArtwork'

type CompletionViewProps = {
  lesson: Lesson
  card: Card
  score: number
  onRestart: () => void
}

export function CompletionView({ lesson, card, score, onRestart }: CompletionViewProps) {
  return (
    <section className="completion-card" aria-labelledby="completion-title">
      <CardArtwork card={card} variant="completion" />
      <p className="eyebrow">Lección completada</p>
      <h1 id="completion-title">{lesson.completionTitle}</h1>
      <p className="completion-score">
        <strong>{score} de {lesson.questions.length}</strong> correctas
      </p>
      <button className="primary-button" onClick={onRestart}>
        Volver a empezar <span aria-hidden="true">↻</span>
      </button>
    </section>
  )
}
