import { shuffled } from './shuffle'
import { questionsPerRound } from './practiceRules'
import type { CardExercise, Lesson } from '../data/types'
import type { PracticeState } from './smartPractice'

function exerciseScope(id: string): string | null {
  const match = /^(.*)-(single|temporal|celtic)-/.exec(id)
  if (!match) return null
  const difficulty = match[2] === 'single' ? 'basic' : match[2] === 'temporal' ? 'intermediate' : 'advanced'
  return `${match[1]}-${difficulty}`
}

export function getStudiedLessons(lessons: Lesson[], completed: readonly string[], state: PracticeState): Lesson[] {
  return lessons.filter((lesson) =>
    (completed.includes(lesson.id) || state.scopes[lesson.id]?.practiceCompleted),
  )
}

export function getDueLessonIds(state: PracticeState, studied: readonly Lesson[], now: number): Set<string> {
  const allowed = new Set(studied.map((lesson) => lesson.id))
  const due = new Set<string>()
  for (const [id, item] of Object.entries(state.items)) {
    const scope = exerciseScope(id)
    if (scope && allowed.has(scope) && item.nextReviewAt <= now) due.add(scope)
  }
  return due
}

function priority(id: string, state: PracticeState, now: number): number {
  const item = state.items[id]
  if (!item) return 3
  if (item.nextReviewAt <= now) return item.missCount > 0 ? 0 : 1
  return item.missCount > 0 ? 2 : 4
}

// Pick one studied level per card before generating any exercise banks.
export function planMixedLessons(
  studied: readonly Lesson[], state: PracticeState, now: number, random: () => number = Math.random,
): Lesson[] {
  const scores = new Map<string, number>()
  for (const id of Object.keys(state.items)) {
    const scope = exerciseScope(id)
    if (scope) scores.set(scope, Math.min(scores.get(scope) ?? 4, priority(id, state, now)))
  }
  const ordered = studied.map((lesson) => ({ lesson, score: scores.get(lesson.id) ?? 4, tie: random() }))
    .sort((a, b) => a.score - b.score || a.tie - b.tie)
  const cards = new Set<string>()
  return ordered.flatMap(({ lesson }) => {
    if (cards.has(lesson.cardId) || cards.size >= questionsPerRound) return []
    cards.add(lesson.cardId)
    return [lesson]
  })
}

// Round-robin across cards so a single card cannot dominate a mixed round.
export function selectMixedExercises(
  banks: readonly CardExercise[][], state: PracticeState, now: number, random: () => number = Math.random,
): CardExercise[] {
  const pools = banks.map((bank) => bank.map((exercise) => ({
    exercise, score: priority(exercise.id, state, now), tie: random(),
  })).sort((a, b) => a.score - b.score || a.tie - b.tie).map(({ exercise }) => exercise))
  const selected: CardExercise[] = []
  const ids = new Set<string>()
  const scenarios = new Set<string>()
  while (selected.length < questionsPerRound) {
    let added = false
    for (const pool of pools) {
      const available = (item: CardExercise) => !ids.has(item.id) && !scenarios.has(item.scenarioId)
      const preferred = selected.length % 2 === 1 ? 'reversed' : 'upright'
      const preferredIndex = pool.findIndex((item) => available(item) && (item.orientation ?? 'upright') === preferred)
      const firstIndex = pool.findIndex(available)
      const index = preferredIndex >= 0 && firstIndex >= 0 &&
        priority(pool[preferredIndex]!.id, state, now) === priority(pool[firstIndex]!.id, state, now)
        ? preferredIndex : firstIndex
      if (index < 0) continue
      const item = pool[index]!
      selected.push(item)
      ids.add(item.id)
      scenarios.add(item.scenarioId)
      added = true
      if (selected.length === questionsPerRound) break
    }
    if (!added) break
  }
  return shuffled(selected, random)
}
