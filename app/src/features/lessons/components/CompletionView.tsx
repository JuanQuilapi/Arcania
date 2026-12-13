import type { Lesson } from '../data/types'

type CompletionViewProps = {
  lesson: Lesson
  score: number
  onRestart: () => void
}

export function CompletionView({ lesson, score, onRestart }: CompletionViewProps) {
  return (
    <section className="completion-card" aria-labelledby="completion-title">
      <span className="completion-symbol" aria-hidden="true">✳</span>
      <p className="eyebrow">Lección completada</p>
      <h1 id="completion-title">{lesson.completionTitle}</h1>
      <p className="completion-score">
        Respondiste correctamente <strong>{score} de {lesson.questions.length}</strong>.
      </p>
      <p className="completion-copy">{lesson.completionCopy}</p>
      <button className="primary-button" onClick={onRestart}>
        Volver a empezar <span aria-hidden="true">↻</span>
      </button>
    </section>
  )
}
