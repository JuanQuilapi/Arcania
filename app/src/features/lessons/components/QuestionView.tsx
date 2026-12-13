import type { Card, Lesson, LessonQuestion } from '../data/types'
import { AnswerFeedback } from './AnswerFeedback'
import { AnswerList } from './AnswerList'
import { CardArtwork } from './CardArtwork'
import { ProgressBar } from './ProgressBar'

type QuestionViewProps = {
  lesson: Lesson
  card: Card
  question: LessonQuestion
  questionIndex: number
  selectedChoice: number | null
  progress: number
  selectedAnswerIsCorrect: boolean
  onAnswer: (index: number) => void
  onNext: () => void
}

export function QuestionView({
  lesson,
  card,
  question,
  questionIndex,
  selectedChoice,
  progress,
  selectedAnswerIsCorrect,
  onAnswer,
  onNext,
}: QuestionViewProps) {
  return (
    <section className="lesson-layout" aria-labelledby="lesson-title">
      <CardArtwork card={card} variant="lesson" />

      <div className="question-panel">
        <ProgressBar current={questionIndex + 1} total={lesson.questions.length} percent={progress} />
        <p className="eyebrow question-kicker">Lee la fuente y elige una respuesta</p>
        <h1 id="lesson-title">{question.prompt}</h1>
        <AnswerList choices={question.choices} selectedChoice={selectedChoice} onAnswer={onAnswer} />

        {selectedChoice !== null && (
          <AnswerFeedback question={question} correct={selectedAnswerIsCorrect} />
        )}

        <div className="question-footer">
          <span>Tómate un momento para observar los detalles.</span>
          {selectedChoice !== null && (
            <button className="continue-button" onClick={onNext}>
              Siguiente <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
