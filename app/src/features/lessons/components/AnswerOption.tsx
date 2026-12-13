import type { LessonChoice } from '../data/types'

type AnswerState = 'idle' | 'correct' | 'incorrect' | 'muted'

type AnswerOptionProps = {
  choice: LessonChoice
  index: number
  selectedChoice: number | null
  onAnswer: (index: number) => void
}

function getAnswerState(choice: LessonChoice, index: number, selectedChoice: number | null): AnswerState {
  if (selectedChoice === null) return 'idle'
  if (choice.correct) return 'correct'
  if (selectedChoice === index) return 'incorrect'
  return 'muted'
}

export function AnswerOption({ choice, index, selectedChoice, onAnswer }: AnswerOptionProps) {
  const selected = selectedChoice === index
  const letter = String.fromCharCode(65 + index)

  return (
    <button
      className="answer-choice"
      data-state={getAnswerState(choice, index, selectedChoice)}
      onClick={() => onAnswer(index)}
      disabled={selectedChoice !== null}
      aria-pressed={selected}
      aria-label={`${letter}. ${choice.label}`}
    >
      <span className="choice-letter" aria-hidden="true">{letter}</span>
      <span>{choice.label}</span>
      {selected && <span className="choice-check" aria-hidden="true">{choice.correct ? '✓' : '×'}</span>}
    </button>
  )
}
