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
  initialTab?: WelcomeTab
  card: Card
  cardsById: Record<string, Card>
  cardLessons: Array<{ lesson: Lesson; mastered: boolean }>
  mastered: boolean
  practiceState: PracticeState
  onRecord: (round: RoundInput) => PracticeRoundResult
  onOpenLesson: (id: string) => void
  onHome: () => void
  onBackToGrimoire: () => void
}

export function LessonsScreen({
  lesson, initialTab = 'discover', card, cardsById, cardLessons, mastered, practiceState, onRecord,
  onOpenLesson, onHome, onBackToGrimoire,
}: LessonsScreenProps) {
  const [tab, setTab] = useState<WelcomeTab>(initialTab)
  const { session, result, startLesson, answer, next } = usePracticeSession(practiceState, onRecord)
  const [openedAt] = useState(() => Date.now())
  const scope = practiceState.scopes[lesson.id]
  const cardStars = cardLessons.filter((item) => item.mastered).length
  const nextLesson = cardLessons.find((item) => item.lesson.level === lesson.level + 1)?.lesson
  const evaluationUnlocked = mastered || Boolean(scope?.practiceCompleted)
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
              <WelcomeView lesson={lesson} card={card} activeTab={tab} onTabChange={setTab}
                  onPractice={() => begin('practice')} onEvaluate={() => begin('qualification')}
                  evaluationUnlocked={evaluationUnlocked} mastered={mastered} due={due} />
            ) : result ? (
              <CompletionView roundType={session.type} score={session.answers.filter((item) => item.correct).length}
                qualifies={result.qualifies} mastered={mastered || result.mastered}
                hasNext={Boolean(nextLesson)} evaluationUnlocked={evaluationUnlocked}
                onPractice={() => begin('practice')} onEvaluate={() => begin('qualification')}
                onNextLesson={nextLesson ? () => onOpenLesson(nextLesson.id) : undefined}
                onBackToGrimoire={onBackToGrimoire} />
            ) : (
              <QuestionView card={card} cardsById={cardsById} exercise={session.exercises[session.index]!}
                questionIndex={session.index} selectedChoice={session.selected}
                roundLabel={session.type === 'review' || session.type === 'mixed' ? 'Repaso' : session.type === 'practice' ? 'Práctica' : 'Evaluación'}
                onAnswer={answer} onNext={next} />
            )}
                <nav className="lesson-levels" aria-label="Niveles de esta carta">
                  <p>{cardStars} de 3 estrellas</p>
                  {session && !result && <p>Cambiar de nivel abandona la ronda actual.</p>}
                  {cardLessons.map(({ lesson: item, mastered: earned }) => (
                    <button key={item.id} className="level-star-button"
                      aria-label={`Nivel ${item.level}: ${earned ? 'estrella obtenida' : 'sin estrella'}`}
                      aria-current={item.id === lesson.id ? 'page' : undefined}
                      onClick={() => {
                        if (item.id !== lesson.id) onOpenLesson(item.id)
                        else if (!session) setTab('lesson')
                      }}>
                      <span aria-hidden="true">{earned ? '★' : '☆'}</span><span className="level-star-label">Nivel {item.level}</span>
                    </button>
                  ))}
                </nav>
          </div>
        </GrimoirePage>
      </section>
    </main>
  )
}
