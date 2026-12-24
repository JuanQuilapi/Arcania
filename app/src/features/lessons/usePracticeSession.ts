import { useRef, useState } from 'react'
import { getLessonExerciseBank } from './data/exerciseBank'
import type { CardExercise, Lesson } from './data/types'
import { questionsPerRound } from './domain/practiceRules'
import { planMixedLessons, selectMixedExercises } from './domain/mixedPractice'
import {
  selectPracticeExercises, type PracticeAnswer, type PracticeRoundResult,
  type PracticeRoundType, type PracticeState,
} from './domain/smartPractice'

export type RoundInput = {
  roundId: string
  scopeId: string
  roundType: PracticeRoundType
  answers: PracticeAnswer[]
}

type Session = {
  id: string
  scopeId: string
  type: PracticeRoundType
  exercises: CardExercise[]
  index: number
  selected: number | null
  answers: PracticeAnswer[]
}

function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j]!, result[i]!]
  }
  return result
}

export function usePracticeSession(state: PracticeState, onRecord: (round: RoundInput) => PracticeRoundResult) {
  const [session, setSession] = useState<Session | null>(null)
  const [result, setResult] = useState<PracticeRoundResult | null>(null)
  const recorded = useRef(false)

  const start = (exercises: CardExercise[], scopeId: string, type: PracticeRoundType) => {
    if (exercises.length !== questionsPerRound) return false
    recorded.current = false
    setResult(null)
    setSession({
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, scopeId, type,
      exercises: exercises.map((item) => ({ ...item, choices: shuffle(item.choices) })),
      index: 0, selected: null, answers: [],
    })
    return true
  }

  const startLesson = (lesson: Lesson, type: PracticeRoundType) => {
    const bank = getLessonExerciseBank(lesson.cardId, lesson.difficulty)
    const selected = selectPracticeExercises({ exercises: bank, state, scopeId: lesson.id, roundType: type, now: Date.now() })
    const byId = new Map(bank.map((item) => [item.id, item]))
    return start(selected.flatMap((item) => byId.get(item.id) ?? []), lesson.id, type)
  }

  const startMixed = (studied: readonly Lesson[]) => {
    const now = Date.now()
    const plan = planMixedLessons(studied, state, now)
    if (plan.length < 2) return false
    const banks = plan.map((lesson) => getLessonExerciseBank(lesson.cardId, lesson.difficulty))
    return start(selectMixedExercises(banks, state, now), 'mixed-practice', 'mixed')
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
    if (session.index < questionsPerRound - 1) {
      setSession({ ...session, index: session.index + 1, selected: null })
      return
    }
    recorded.current = true
    setResult(onRecord({ roundId: session.id, scopeId: session.scopeId, roundType: session.type, answers: session.answers }))
  }

  return { session, result, startLesson, startMixed, answer, next }
}
