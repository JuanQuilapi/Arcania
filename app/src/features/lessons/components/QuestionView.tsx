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
      <div className="lesson-top">
        <CardArtwork card={card} variant="lesson" />
        <div className="lesson-progress">
          <ProgressBar current={questionIndex + 1} total={lesson.questions.length} percent={progress} />
        </div>
      </div>

      <div className="question-panel">
        <h1 id="lesson-title">{question.prompt}</h1>
        <AnswerList choices={question.choices} selectedChoice={selectedChoice} onAnswer={onAnswer} />
        {selectedChoice !== null && (
          <AnswerFeedback question={question} correct={selectedAnswerIsCorrect} />
        )}
      </div>

      {selectedChoice !== null && (
        <button className="continue-button" onClick={onNext}>
          Siguiente <span aria-hidden="true">→</span>
        </button>
      )}
    </section>
  )
}
