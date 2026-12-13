import { useEffect } from 'react'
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
  onBack?: () => void
  onComplete?: (lessonId: string) => void
  nextLesson?: Lesson | null
  onNextLesson?: () => void
  onBackToLessons?: () => void
}

export function LessonsScreen({
  lesson,
  card,
  onHome,
  onBack,
  onComplete,
  nextLesson,
  onNextLesson,
  onBackToLessons,
}: LessonsScreenProps) {
  const { state, question, progress, selectedAnswerIsCorrect, begin, answer, next, home } = useLesson(lesson)

  useEffect(() => {
    if (state.status === 'complete') onComplete?.(lesson.id)
  }, [state.status, lesson.id, onComplete])

  return (
    <main className="app-shell">
      <SiteHeader
        backLabel="Volver a lecciones"
        onBack={onBack ?? home}
        onHome={onHome}
      />

      {state.status === 'welcome' ? (
        <WelcomeView lesson={lesson} card={card} onBegin={begin} />
      ) : state.status === 'complete' ? (
        <CompletionView
          lesson={lesson}
          card={card}
          score={state.score}
          nextLessonTitle={nextLesson?.title}
          onRestart={begin}
          onNextLesson={onNextLesson}
          onBackToLessons={onBackToLessons}
        />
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
