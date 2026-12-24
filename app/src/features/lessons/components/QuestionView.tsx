import type { Card, CardExercise } from '../data/types'
import { AnswerFeedback } from './AnswerFeedback'
import { AnswerList } from './AnswerList'
import { CardArtwork } from './CardArtwork'
import { ExerciseSpread } from './ExerciseSpread'
import { ProgressBar } from './ProgressBar'

type QuestionViewProps = {
  card: Card
  cardsById: Record<string, Card>
  exercise: CardExercise
  questionIndex: number
  selectedChoice: number | null
  roundLabel: string
  onAnswer: (index: number) => void
  onNext: () => void
}

export function QuestionView({
  card, cardsById, exercise, questionIndex, selectedChoice, roundLabel, onAnswer, onNext,
}: QuestionViewProps) {
  return (
    <section className="lesson-layout" aria-label="Ronda de práctica">
      <div className="lesson-top">
        {exercise.spread === 'single' && <CardArtwork card={card} variant="lesson" />}
        <div className="lesson-progress">
          <p className="eyebrow">{roundLabel}</p>
          <ProgressBar current={questionIndex + 1} total={5} percent={(questionIndex + 1) * 20} />
        </div>
      </div>
      <ExerciseSpread exercise={exercise} cardsById={cardsById} />
      <div className="question-panel">
        <div className="question-introduction">
          <p className="question-context">{exercise.context}</p>
          <h1 id="lesson-title">{exercise.question}</h1>
        </div>
        {exercise.spread === 'single' ? (
          <AnswerList choices={exercise.choices} selectedChoice={selectedChoice} onAnswer={onAnswer} />
        ) : (
          <details key={exercise.id} className="reflection-options">
            <summary>Mostrar opciones</summary>
            <AnswerList choices={exercise.choices} selectedChoice={selectedChoice} onAnswer={onAnswer} />
          </details>
        )}
        {selectedChoice !== null && <AnswerFeedback exercise={exercise} selectedChoice={selectedChoice} />}
      </div>
      {selectedChoice !== null && (
        <button className="continue-button" onClick={onNext}>
          {questionIndex === 4 ? 'Ver resultado' : 'Siguiente'}
        </button>
      )}
    </section>
  )
}
