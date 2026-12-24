import { useState } from 'react'
import { GrimoirePage } from '../../../shared/components/GrimoirePage'
import '../../../shared/components/arcane.css'
import { SiteHeader } from '../../../shared/components/SiteHeader'
import type { Card, Lesson } from '../data/types'
import type { PracticeRoundResult, PracticeRoundType, PracticeState } from '../domain/smartPractice'
import { usePracticeSession, type RoundInput } from '../usePracticeSession'
import { CompletionView } from './CompletionView'
import { QuestionView } from './QuestionView'
import { WelcomeView, type WelcomeTab } from './WelcomeView'
import '../lessons.css'
import '../lesson-book.css'

type LessonsScreenProps = {
  lesson: Lesson
  card: Card
  cardsById: Record<string, Card>
  cardLessons: Array<{ lesson: Lesson; unlocked: boolean; mastered: boolean }>
  mastered: boolean
  practiceState: PracticeState
  onRecord: (round: RoundInput) => PracticeRoundResult
  onOpenLesson: (id: string) => void
  onHome: () => void
  onBackToGrimoire: () => void
}

export function LessonsScreen({
  lesson, card, cardsById, cardLessons, mastered, practiceState, onRecord,
  onOpenLesson, onHome, onBackToGrimoire,
}: LessonsScreenProps) {
  const [tab, setTab] = useState<WelcomeTab>('discover')
  const { session, result, startLesson, answer, next } = usePracticeSession(practiceState, onRecord)
  const [openedAt] = useState(() => Date.now())
  const scope = practiceState.scopes[lesson.id]
  const cardStars = cardLessons.filter((item) => item.mastered).length
  const qualifyingCount = Math.min(scope?.qualifyingRounds.length ?? 0, 2)
  const nextLesson = cardLessons.find((item) => item.lesson.level === lesson.level + 1)?.lesson
  const roundType: PracticeRoundType = mastered ? 'review' : scope?.practiceCompleted ? 'qualification' : 'practice'
  const actionLabel = mastered ? 'Repasar' : roundType === 'qualification' ? 'Continuar a la evaluación' : 'Comenzar práctica'
  const prefix = `${card.id}-${lesson.difficulty === 'basic' ? 'single' : lesson.difficulty === 'intermediate' ? 'temporal' : 'celtic'}-`
  const due = Object.entries(practiceState.items).some(([id, item]) => id.startsWith(prefix) && item.nextReviewAt <= openedAt)

  const begin = (type: PracticeRoundType) => startLesson(lesson, type)

  const currentStage = session ? 'lesson' : tab
  return (
    <main className="app-shell arcane-shell lesson-shell">
      <SiteHeader backLabel="Volver al grimorio" onBack={onBackToGrimoire} onHome={onHome} />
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
          <div className={`lesson-page lesson-page--${session ? 'in-progress' : 'welcome'}`}>
            {!session ? (
              <>
                <WelcomeView lesson={lesson} card={card} activeTab={tab} onTabChange={setTab}
                  onBegin={() => begin(roundType)} actionLabel={actionLabel}
                  progressLabel={mastered ? 'Nivel dominado · 1 estrella' : `${qualifyingCount} de 2 evaluaciones aprobadas`}
                  onReview={!mastered && due ? () => begin('review') : undefined} />
                <nav className="lesson-levels" aria-label="Niveles de esta carta">
                  <p>{cardStars} de 3 estrellas</p>
                  {cardLessons.map(({ lesson: item, unlocked }) => (
                    <button key={item.id} className="text-button" disabled={!unlocked}
                      aria-current={item.id === lesson.id ? 'page' : undefined}
                      onClick={() => onOpenLesson(item.id)}>Nivel {item.level}</button>
                  ))}
                </nav>
              </>
            ) : result ? (
              <CompletionView roundType={session.type} score={session.answers.filter((item) => item.correct).length}
                qualifies={result.qualifies} mastered={mastered || result.mastered}
                qualifyingCount={qualifyingCount} hasNext={Boolean(nextLesson)}
                onContinue={() => begin(mastered || result.mastered ? 'review' : scope?.practiceCompleted ? 'qualification' : 'practice')}
                onNextLesson={nextLesson ? () => onOpenLesson(nextLesson.id) : undefined}
                onBackToGrimoire={onBackToGrimoire} />
            ) : (
              <QuestionView card={card} cardsById={cardsById} exercise={session.exercises[session.index]!}
                questionIndex={session.index} selectedChoice={session.selected}
                roundLabel={session.type === 'review' || session.type === 'mixed' ? 'Repaso' : session.type === 'practice' ? 'Práctica' : 'Evaluación'}
                onAnswer={answer} onNext={next} />
            )}
          </div>
        </GrimoirePage>
      </section>
    </main>
  )
}
