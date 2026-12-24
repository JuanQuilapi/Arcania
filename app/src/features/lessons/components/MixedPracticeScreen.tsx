import { GrimoirePage } from '../../../shared/components/GrimoirePage'
import { SiteHeader } from '../../../shared/components/SiteHeader'
import type { Card, Lesson } from '../data/types'
import { questionsPerRound } from '../domain/practiceRules'
import type { PracticeRoundResult, PracticeState } from '../domain/smartPractice'
import { usePracticeSession, type RoundInput } from '../usePracticeSession'
import { QuestionView } from './QuestionView'
import '../lessons.css'
import '../lesson-book.css'

type MixedPracticeScreenProps = {
  studied: Lesson[]
  cardsById: Record<string, Card>
  practiceState: PracticeState
  onRecord: (round: RoundInput) => PracticeRoundResult
  onBack: () => void
  onHome: () => void
}

export function MixedPracticeScreen({ studied, cardsById, practiceState, onRecord, onBack, onHome }: MixedPracticeScreenProps) {
  const { session, result, startMixed, answer, next } = usePracticeSession(practiceState, onRecord)
  const enough = new Set(studied.map((lesson) => lesson.cardId)).size >= 2
  const exercise = session?.exercises[session.index]
  const card = exercise ? cardsById[exercise.targetCardId] : undefined
  return (
    <main className="app-shell arcane-shell lesson-shell">
      <SiteHeader backLabel="Volver al grimorio" onBack={onBack} onHome={onHome} />
      <section className="lesson-stage" aria-label="Práctica libre">
        <GrimoirePage className="card-detail-book">
          <div className={`lesson-page lesson-page--${session ? 'in-progress' : 'welcome'}`}>
            {!session ? (
              <section className="completion-card">
                <p className="eyebrow">Arcanos mayores</p>
                <h1>Práctica libre</h1>
                <p>Combina cartas estudiadas y refuerza los repasos pendientes. Esta práctica no concede estrellas ni desbloquea niveles.</p>
                {enough ? <button className="primary-button" onClick={() => startMixed(studied)}>Comenzar ronda</button> : (
                  <p>Estudia al menos dos cartas para comenzar una ronda libre.</p>
                )}
                <button className="text-button" onClick={onBack}>Volver al grimorio</button>
              </section>
            ) : result ? (
              <section className="completion-card">
                <p className="eyebrow">Práctica libre</p>
                <h1>Resultado de la ronda</h1>
                <p className="completion-score"><strong>{session.answers.filter((item) => item.correct).length} de {questionsPerRound}</strong> correctas</p>
                <p>Tus estrellas y niveles se conservan.</p>
                <button className="primary-button" onClick={() => startMixed(studied)}>Nueva ronda</button>
                <button className="text-button" onClick={onBack}>Volver al grimorio</button>
              </section>
            ) : exercise && card ? (
              <QuestionView card={card} cardsById={cardsById} exercise={exercise}
                questionIndex={session.index} selectedChoice={session.selected} roundLabel="Práctica libre"
                onAnswer={answer} onNext={next} />
            ) : null}
          </div>
        </GrimoirePage>
      </section>
    </main>
  )
}
