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

  const state = getAnswerState(choice, index, selectedChoice)
  const annotation = selectedChoice === null ? '' : [
    choice.correct ? 'Correcta' : '',
    selected ? 'Tu respuesta' : '',
  ].filter(Boolean).join(' · ')

  return (
    <button
      className="answer-choice"
      data-state={state}
      onClick={() => onAnswer(index)}
      disabled={selectedChoice !== null}
      aria-pressed={selected}
      aria-label={`${letter}. ${choice.label}${annotation ? `. ${annotation}` : ''}`}
    >
      <span className="choice-letter" aria-hidden="true">{letter}</span>
      <span className="choice-content">
        <span>{choice.label}</span>
        {annotation && <small>{annotation}</small>}
      </span>
      {selected && <span className="choice-check" aria-hidden="true">{choice.correct ? '✓' : '×'}</span>}
    </button>
  )
}
