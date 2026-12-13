import type { Card, Lesson } from '../data/types'
import { CardArtwork } from './CardArtwork'

type CompletionViewProps = {
  lesson: Lesson
  card: Card
  score: number
  nextLessonTitle?: string
  onRestart: () => void
  onNextLesson?: () => void
  onBackToGrimoire?: () => void
}

export function CompletionView({
  lesson,
  card,
  score,
  nextLessonTitle,
  onRestart,
  onNextLesson,
  onBackToGrimoire,
}: CompletionViewProps) {
  return (
    <section className="completion-card" aria-labelledby="completion-title">
      <CardArtwork card={card} variant="completion" />
      <p className="eyebrow">Lección completada</p>
      <h1 id="completion-title">{lesson.completionTitle}</h1>
      <p className="completion-score">
        <strong>{score} de {lesson.questions.length}</strong> correctas
      </p>

      <div className="completion-actions">
        {nextLessonTitle && onNextLesson ? (
          <button className="primary-button" onClick={onNextLesson}>
            Siguiente nivel <span aria-hidden="true">→</span>
          </button>
        ) : onBackToGrimoire ? (
          <button className="primary-button" onClick={onBackToGrimoire}>
            Volver al grimorio
          </button>
        ) : null}

        <button className="text-button" onClick={onRestart}>
          Repetir lección <span aria-hidden="true">↻</span>
        </button>

        {nextLessonTitle && onBackToGrimoire && (
          <button className="text-button" onClick={onBackToGrimoire}>
            Volver al grimorio
          </button>
        )}
      </div>
    </section>
  )
}
