import type { Card, Lesson } from '../data/types'
import { CardArtwork } from './CardArtwork'

type CompletionViewProps = {
  lesson: Lesson
  card: Card
  score: number
  nextLessonTitle?: string
  onRestart: () => void
  onNextLesson?: () => void
  onBackToLessons?: () => void
}

export function CompletionView({
  lesson,
  card,
  score,
  nextLessonTitle,
  onRestart,
  onNextLesson,
  onBackToLessons,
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
        ) : onBackToLessons ? (
          <button className="primary-button" onClick={onBackToLessons}>
            Volver a lecciones
          </button>
        ) : null}

        <button className="text-button" onClick={onRestart}>
          Repetir lección <span aria-hidden="true">↻</span>
        </button>

        {nextLessonTitle && onBackToLessons && (
          <button className="text-button" onClick={onBackToLessons}>
            Volver a lecciones
          </button>
        )}
      </div>
    </section>
  )
}
