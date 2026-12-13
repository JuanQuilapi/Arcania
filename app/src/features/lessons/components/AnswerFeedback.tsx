import type { LessonQuestion } from '../data/types'

type AnswerFeedbackProps = {
  question: LessonQuestion
  correct: boolean
}

export function AnswerFeedback({ question, correct }: AnswerFeedbackProps) {
  return (
    <div className={`answer-feedback ${correct ? 'feedback-correct' : 'feedback-incorrect'}`} role="status">
      <strong>{correct ? 'Correcto.' : 'No exactamente.'}</strong>
      <p>{question.explanation}</p>
      <a href={question.source.url} target="_blank" rel="noreferrer">
        Consultar la fuente original: {question.source.title} ↗
      </a>
    </div>
  )
}
