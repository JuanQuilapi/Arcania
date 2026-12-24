import { passingAnswers, questionsPerRound } from '../domain/practiceRules'
import type { PracticeRoundType } from '../domain/smartPractice'

type CompletionViewProps = {
  roundType: PracticeRoundType
  score: number
  qualifies: boolean
  mastered: boolean
  hasNext: boolean
  evaluationUnlocked: boolean
  onPractice: () => void
  onEvaluate: () => void
  onNextLesson?: () => void
  onBackToGrimoire: () => void
}

export function CompletionView({
  roundType, score, qualifies, mastered, hasNext, evaluationUnlocked,
  onPractice, onEvaluate, onNextLesson, onBackToGrimoire,
}: CompletionViewProps) {
  return (
    <section className="completion-card" aria-labelledby="completion-title">
      <p className="eyebrow">{roundType === 'qualification' ? 'Evaluación' : 'Práctica'}</p>
      <h1 id="completion-title">{qualifies ? 'Estrella obtenida' : 'Resultado de la ronda'}</h1>
      <p className="completion-score"><strong>{score} de {questionsPerRound}</strong> correctas</p>
      {roundType === 'qualification' && !qualifies && !mastered && (
        <p>Necesitas al menos {passingAnswers} de {questionsPerRound} respuestas correctas.</p>
      )}
      {mastered && <p>La estrella de este nivel se conserva en los nuevos intentos.</p>}
      <div className="completion-actions">
        {mastered && hasNext && onNextLesson && (
          <button className="primary-button" onClick={onNextLesson}>Siguiente nivel</button>
        )}
        <button className="text-button" onClick={onPractice}>Practicar</button>
        <button className="text-button" disabled={!evaluationUnlocked} onClick={onEvaluate}>Evaluación</button>
        <button className="text-button" onClick={onBackToGrimoire}>Volver al grimorio</button>
      </div>
    </section>
  )
}
