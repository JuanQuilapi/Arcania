import type { PracticeRoundType } from '../domain/smartPractice'

type CompletionViewProps = {
  roundType: PracticeRoundType
  score: number
  qualifies: boolean
  mastered: boolean
  qualifyingCount: number
  hasNext: boolean
  onContinue: () => void
  onNextLesson?: () => void
  onBackToGrimoire: () => void
}

export function CompletionView({
  roundType, score, qualifies, mastered, qualifyingCount, hasNext,
  onContinue, onNextLesson, onBackToGrimoire,
}: CompletionViewProps) {
  const nextLabel = mastered ? 'Repasar' : roundType === 'practice' || qualifies
    ? 'Continuar a la evaluación' : 'Repetir evaluación'
  return (
    <section className="completion-card" aria-labelledby="completion-title">
      <p className="eyebrow">{roundType === 'review' || roundType === 'mixed' ? 'Repaso' : roundType === 'practice' ? 'Práctica' : 'Evaluación'}</p>
      <h1 id="completion-title">{mastered ? 'Nivel dominado' : 'Resultado de la ronda'}</h1>
      <p className="completion-score"><strong>{score} de 5</strong> correctas</p>
      <p>{qualifyingCount} de 2 evaluaciones aprobadas.</p>
      {roundType === 'qualification' && !qualifies && !mastered && (
        <p>Necesitas al menos 4 de 5 respuestas correctas en una ronda distinta.</p>
      )}
      <div className="completion-actions">
        {mastered && hasNext && onNextLesson && (
          <button className="primary-button" onClick={onNextLesson}>Siguiente nivel</button>
        )}
        {!mastered && <button className="primary-button" onClick={onContinue}>{nextLabel}</button>}
        {mastered && <button className="text-button" onClick={onContinue}>Repasar</button>}
        <button className="text-button" onClick={onBackToGrimoire}>Volver al grimorio</button>
      </div>
    </section>
  )
}
