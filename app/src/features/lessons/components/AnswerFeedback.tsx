import type { RefObject } from 'react'
import type { CardExercise } from '../data/types'

type AnswerFeedbackProps = {
  exercise: CardExercise
  selectedChoice: number
  verdictRef: RefObject<HTMLParagraphElement | null>
}

export function AnswerFeedback({ exercise, selectedChoice, verdictRef }: AnswerFeedbackProps) {
  const correct = exercise.choices[selectedChoice]?.correct === true
  return (
    <section aria-label="Revisión de respuestas" className={`answer-feedback ${correct ? 'feedback-correct' : 'feedback-incorrect'}`}>
      <p ref={verdictRef} tabIndex={-1} className="feedback-verdict" role="status">{correct ? 'Correcto.' : 'No exactamente.'}</p>
      <ul className="feedback-interpretations" aria-label="Interpretaciones">
        {exercise.choices.map((choice, index) => (
          <li key={choice.label} data-correct={choice.correct} data-selected={index === selectedChoice}>
            <span className="feedback-letter">{String.fromCharCode(65 + index)}</span>
            <div>
              <strong>
                {choice.correct ? 'Respuesta correcta' : 'No corresponde'}
                {index === selectedChoice ? ' · Tu respuesta' : ''}
              </strong>
              <p>{choice.rationale}</p>
            </div>
          </li>
        ))}
      </ul>
      <ul className="feedback-sources" aria-label="Fuentes de la interpretación">
        {exercise.sources.map((source) => (
          <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.title} ↗</a></li>
        ))}
      </ul>
    </section>
  )
}
