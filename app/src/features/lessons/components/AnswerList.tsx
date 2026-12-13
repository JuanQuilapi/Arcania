import type { LessonChoice } from '../data/types'
import { AnswerOption } from './AnswerOption'

type AnswerListProps = {
  choices: LessonChoice[]
  selectedChoice: number | null
  onAnswer: (index: number) => void
}

export function AnswerList({ choices, selectedChoice, onAnswer }: AnswerListProps) {
  return (
    <div className="answer-list" role="group" aria-label="Opciones de respuesta">
      {choices.map((choice, index) => (
        <AnswerOption
          key={choice.label}
          choice={choice}
          index={index}
          selectedChoice={selectedChoice}
          onAnswer={onAnswer}
        />
      ))}
    </div>
  )
}
