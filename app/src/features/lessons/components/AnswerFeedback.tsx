import type { CardExercise } from '../data/types'

type AnswerFeedbackProps = {
  exercise: CardExercise
  correct: boolean
}

export function AnswerFeedback({ exercise, correct }: AnswerFeedbackProps) {
  return (
    <div className={`answer-feedback ${correct ? 'feedback-correct' : 'feedback-incorrect'}`} role="status">
      <strong>{correct ? 'Correcto.' : 'No exactamente.'}</strong>
      <p>{exercise.explanation}</p>
      <ul aria-label="Fuentes de la interpretación">
        {exercise.sources.map((source) => (
          <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.title} ↗</a></li>
        ))}
      </ul>
    </div>
  )
}
