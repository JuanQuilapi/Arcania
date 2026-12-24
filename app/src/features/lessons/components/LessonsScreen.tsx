import { useEffect, useState } from 'react'
import { GrimoirePage } from '../../../shared/components/GrimoirePage'
import '../../../shared/components/arcane.css'
import { SiteHeader } from '../../../shared/components/SiteHeader'
import type { Card, Lesson } from '../data/types'
import { useLesson } from '../useLesson'
import { CompletionView } from './CompletionView'
import { QuestionView } from './QuestionView'
import { WelcomeView, type WelcomeTab } from './WelcomeView'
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
  const [tabState, setTabState] = useState<{ lessonId: string; tab: WelcomeTab }>({
    lessonId: lesson.id,
    tab: 'discover',
  })
  const activeTab = tabState.lessonId === lesson.id ? tabState.tab : 'discover'
  const setActiveTab = (tab: WelcomeTab) => setTabState({ lessonId: lesson.id, tab })

  useEffect(() => {
    if (state.status === 'complete') onComplete?.(lesson.id)
  }, [state.status, lesson.id, onComplete])

  const currentStage = state.status === 'welcome' ? activeTab : 'lesson'

  return (
    <main className="app-shell arcane-shell lesson-shell">
      <SiteHeader
        backLabel="Volver al grimorio"
        onBack={onBack ?? home}
        onHome={onHome}
      />

      <section className="lesson-stage" aria-label="Lección de tarot">
        <header className="card-detail-header">
          {card.tomeTitle && <p>Tomo · {card.tomeTitle}</p>}
          <ol className="card-detail-stages" aria-label="Etapas de la carta">
            {(['discover', 'observe', 'lesson'] as const).map((stage, index) => (
              <li key={stage} aria-current={stage === currentStage ? 'step' : undefined}>
                <span aria-hidden="true" />
                <span className="card-detail-stage-name">{['Descubrir', 'Observar', 'Lección'][index]}</span>
              </li>
            ))}
          </ol>
        </header>

        <GrimoirePage className="card-detail-book">
          <div className={`lesson-page lesson-page--${state.status}`}>
            {state.status === 'welcome' ? (
              <WelcomeView
                lesson={lesson}
                card={card}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                onBegin={begin}
              />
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
        </GrimoirePage>
      </section>
    </main>
  )
}

