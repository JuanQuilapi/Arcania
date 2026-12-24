import { useRef, useState } from 'react'
import { GrimoirePage } from '../../../shared/components/GrimoirePage'
import '../../../shared/components/arcane.css'
import { SiteHeader } from '../../../shared/components/SiteHeader'
import type { Card, CardExercise, Lesson } from '../data/types'
import { getLessonExerciseBank } from '../data/exerciseBank'
import {
  selectPracticeExercises,
  type PracticeAnswer,
  type PracticeRoundResult,
  type PracticeRoundType,
  type PracticeState,
} from '../domain/smartPractice'
import { CompletionView } from './CompletionView'
import { QuestionView } from './QuestionView'
import { WelcomeView, type WelcomeTab } from './WelcomeView'
import '../lessons.css'
import '../lesson-book.css'

type RoundInput = {
  roundId: string
  scopeId: string
  roundType: PracticeRoundType
  answers: PracticeAnswer[]
}

type Session = {
  id: string
  type: PracticeRoundType
  exercises: CardExercise[]
  index: number
  selected: number | null
  answers: PracticeAnswer[]
}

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

function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j]!, result[i]!]
  }
  return result
}

export function LessonsScreen({
  lesson, card, cardsById, cardLessons, mastered, practiceState, onRecord,
  onOpenLesson, onHome, onBackToGrimoire,
}: LessonsScreenProps) {
  const [tab, setTab] = useState<WelcomeTab>('discover')
  const [session, setSession] = useState<Session | null>(null)
  const [result, setResult] = useState<PracticeRoundResult | null>(null)
  const recorded = useRef(false)
  const [openedAt] = useState(() => Date.now())
  const scope = practiceState.scopes[lesson.id]
  const cardStars = cardLessons.filter((item) => item.mastered).length
  const qualifyingCount = Math.min(scope?.qualifyingRounds.length ?? 0, 2)
  const nextLesson = cardLessons.find((item) => item.lesson.level === lesson.level + 1)?.lesson
  const roundType: PracticeRoundType = mastered ? 'review' : scope?.practiceCompleted ? 'qualification' : 'practice'
  const actionLabel = mastered ? 'Repasar' : roundType === 'qualification' ? 'Continuar a la evaluación' : 'Comenzar práctica'
  const prefix = `${card.id}-${lesson.difficulty === 'basic' ? 'single' : lesson.difficulty === 'intermediate' ? 'temporal' : 'celtic'}-`
  const due = Object.entries(practiceState.items).some(([id, item]) => id.startsWith(prefix) && item.nextReviewAt <= openedAt)

  const begin = (type: PracticeRoundType) => {
    const bank = getLessonExerciseBank(card.id, lesson.difficulty)
    const selected = selectPracticeExercises({ exercises: bank, state: practiceState, scopeId: lesson.id, roundType: type, now: Date.now() })
    const byId = new Map(bank.map((exercise) => [exercise.id, exercise]))
    const exercises = selected.flatMap((item) => {
      const exercise = byId.get(item.id)
      return exercise ? [{ ...exercise, choices: shuffle(exercise.choices) }] : []
    })
    if (exercises.length !== 5) return
    recorded.current = false
    setResult(null)
    setSession({ id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, type, exercises, index: 0, selected: null, answers: [] })
  }

  const answer = (index: number) => {
    if (!session || session.selected !== null) return
    const exercise = session.exercises[session.index]!
    const choice = exercise.choices[index]
    if (!choice) return
    setSession({
      ...session, selected: index,
      answers: [...session.answers, { exerciseId: exercise.id, scenarioId: exercise.scenarioId, correct: choice.correct }],
    })
  }

  const next = () => {
    if (!session || session.selected === null || recorded.current) return
    if (session.index < 4) {
      setSession({ ...session, index: session.index + 1, selected: null })
      return
    }
    recorded.current = true
    setResult(onRecord({ roundId: session.id, scopeId: lesson.id, roundType: session.type, answers: session.answers }))
  }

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
