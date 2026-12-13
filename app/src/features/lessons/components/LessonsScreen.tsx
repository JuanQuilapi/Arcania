import { SiteHeader } from '../../../shared/components/SiteHeader'
import type { Card, Lesson } from '../data/types'
import { useLesson } from '../useLesson'
import { CompletionView } from './CompletionView'
import { QuestionView } from './QuestionView'
import { WelcomeView } from './WelcomeView'
import '../lessons.css'

type LessonsScreenProps = {
  lesson: Lesson
  card: Card
  onHome?: () => void
}

export function LessonsScreen({ lesson, card, onHome }: LessonsScreenProps) {
  const { state, question, progress, selectedAnswerIsCorrect, begin, answer, next, home } = useLesson(lesson)

  return (
    <main className="app-shell">
      <SiteHeader onHome={onHome ?? home} />

      {state.status === 'welcome' ? (
        <WelcomeView lesson={lesson} card={card} onBegin={begin} />
      ) : state.status === 'complete' ? (
        <CompletionView lesson={lesson} card={card} score={state.score} onRestart={begin} />
      ) : question ? (
        <QuestionView
          lesson={lesson}
          card={card}
          question={question}
          questionIndex={state.questionIndex}
          selectedChoice={state.selectedChoice}
          progress={progress}
          selectedAnswerIsCorrect={selectedAnswerIsCorrect}
          onAnswer={answer}
          onNext={next}
        />
      ) : null}
    </main>
  )
}
