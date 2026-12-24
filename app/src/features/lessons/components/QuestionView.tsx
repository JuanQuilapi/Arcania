import { useEffect, useRef } from 'react'
import type { Card, CardExercise } from '../data/types'
import { questionsPerRound } from '../domain/practiceRules'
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
  const layoutRef = useRef<HTMLElement>(null)
  const verdictRef = useRef<HTMLParagraphElement>(null)
  const previousId = useRef(exercise.id)

  useEffect(() => {
    const advanced = previousId.current !== exercise.id
    previousId.current = exercise.id
    const behavior = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

    if (selectedChoice !== null) {
      const verdict = verdictRef.current
      if (!verdict) return
      verdict.focus({ preventScroll: true })
      const rect = verdict.getBoundingClientRect()
      const feedbackBottom = verdict.closest('.answer-feedback')?.getBoundingClientRect().bottom ?? rect.bottom
      if (rect.top < 0 || (feedbackBottom > window.innerHeight && rect.top > 24)) {
        verdict.scrollIntoView?.({ block: 'start', behavior })
      }
    } else if (advanced) {
      const layout = layoutRef.current
      if (!layout) return
      layout.focus({ preventScroll: true })
      if (layout.getBoundingClientRect().top < 0) layout.scrollIntoView?.({ block: 'start', behavior })
    }
  }, [exercise.id, selectedChoice])

  return (
    <section ref={layoutRef} tabIndex={-1} className="lesson-layout" aria-label="Ronda de práctica">
      <div className="lesson-top">
        {exercise.spread === 'single' && (
          <div className="question-card-art">
            <CardArtwork card={card} variant="lesson" orientation={exercise.orientation ?? 'upright'} />
            <span className="orientation-caption">{exercise.orientation === 'reversed' ? 'Invertida' : 'Al derecho'}</span>
          </div>
        )}
        <div className="lesson-progress">
          <p className="eyebrow">{roundLabel}</p>
          <ProgressBar current={questionIndex + 1} total={questionsPerRound} percent={Math.round(((questionIndex + 1) / questionsPerRound) * 100)} />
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
          <details key={exercise.id} className="reflection-options" open>
            <summary>Mostrar opciones</summary>
            <AnswerList choices={exercise.choices} selectedChoice={selectedChoice} onAnswer={onAnswer} />
          </details>
        )}
        {selectedChoice !== null && <AnswerFeedback exercise={exercise} selectedChoice={selectedChoice} verdictRef={verdictRef} />}
      </div>
      {selectedChoice !== null && (
        <button className="continue-button" onClick={onNext}>
          {questionIndex === questionsPerRound - 1 ? 'Ver resultado' : 'Siguiente'}
        </button>
      )}
    </section>
  )
}
