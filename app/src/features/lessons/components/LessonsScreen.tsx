import { useEffect } from 'react'
import { ArcaneBook } from '../../../shared/components/ArcaneBook'
import { lessonBookPageImage } from '../../../shared/components/bookAssets'
import '../../../shared/components/arcane.css'
import { SiteHeader } from '../../../shared/components/SiteHeader'
import type { Card, Lesson } from '../data/types'
import { useLesson } from '../useLesson'
import { CompletionView } from './CompletionView'
import { QuestionView } from './QuestionView'
import { WelcomeView } from './WelcomeView'
import '../lessons.css'
import '../lesson-book.css'

type LessonsScreenProps = {
  lesson: Lesson
  card: Card
  onHome?: () => void
  onBack?: () => void
  onComplete?: (lessonId: string) => void
  nextLesson?: Lesson | null
  onNextLesson?: () => void
  onBackToGrimoire?: () => void
}

export function LessonsScreen({
  lesson,
  card,
  onHome,
  onBack,
  onComplete,
  nextLesson,
  onNextLesson,
  onBackToGrimoire,
}: LessonsScreenProps) {
  const { state, question, progress, selectedAnswerIsCorrect, begin, answer, next, home } = useLesson(lesson)

  useEffect(() => {
    if (state.status === 'complete') onComplete?.(lesson.id)
  }, [state.status, lesson.id, onComplete])

  return (
    <main className="app-shell arcane-shell lesson-shell">
      <SiteHeader
        backLabel="Volver al grimorio"
        onBack={onBack ?? home}
        onHome={onHome}
      />

      <section className="lesson-stage" aria-label="LecciÃ³n de tarot">
        <ArcaneBook className="lesson-book" backgroundSrc={lessonBookPageImage}>
          <div className={`lesson-page lesson-page--${state.status}`}>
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
                onBackToGrimoire={onBackToGrimoire}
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
          </div>
        </ArcaneBook>
      </section>
    </main>
  )
}

