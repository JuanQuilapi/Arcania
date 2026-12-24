import type { CardOrientation } from '../data/types'

export type PracticeSpread = 'single' | 'temporal' | 'celtic'
export type PracticeRoundType = 'practice' | 'qualification' | 'review' | 'mixed'

export type PracticeExercise = {
  id: string
  scopeId: string
  scenarioId: string
  spread: PracticeSpread
  orientation?: CardOrientation
}

export type PracticeItemProgress = {
  reviewIndex: number
  nextReviewAt: number
  missCount: number
}

export type QualifyingRound = {
  roundId: string
  exerciseIds: string[]
  scenarioIds: string[]
  completedAt: number
}

export type PracticeScopeProgress = {
  practiceCompleted: boolean
  qualifyingRounds: QualifyingRound[]
  masteredAt: number | null
}

export type PracticeState = {
  version: 1
  scopes: Record<string, PracticeScopeProgress>
  items: Record<string, PracticeItemProgress>
  processedRoundIds: string[]
}

export type PracticeAnswer = {
  exerciseId: string
  scenarioId: string
  correct: boolean
}

export type PracticeRoundResult = {
  state: PracticeState
  qualifies: boolean
  mastered: boolean
  duplicate: boolean
}

const maxProcessedRounds = 500

export const practiceStorageKey = 'arcania.smart-practice.v1'
export const reviewIntervalsDays = [1, 3, 7, 14, 30] as const

type StoragePort = Pick<Storage, 'getItem' | 'setItem'>

export function createPracticeState(): PracticeState {
  return { version: 1, scopes: {}, items: {}, processedRoundIds: [] }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isQualifyingRound(value: unknown): value is QualifyingRound {
  return (
    isRecord(value) &&
    typeof value.roundId === 'string' &&
    Array.isArray(value.exerciseIds) && value.exerciseIds.every((id) => typeof id === 'string') &&
    Array.isArray(value.scenarioIds) && value.scenarioIds.every((id) => typeof id === 'string') &&
    typeof value.completedAt === 'number' && Number.isFinite(value.completedAt)
  )
}

export function restorePracticeState(raw: string | null): PracticeState {
  if (!raw) return createPracticeState()

  try {
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed) || parsed.version !== 1) return createPracticeState()
    const state = createPracticeState()
    if (Array.isArray(parsed.processedRoundIds)) {
      state.processedRoundIds = parsed.processedRoundIds.filter((id): id is string => typeof id === 'string').slice(-maxProcessedRounds)
    }
    if (isRecord(parsed.scopes)) {
      for (const [scopeId, value] of Object.entries(parsed.scopes)) {
        if (!isRecord(value) || typeof value.practiceCompleted !== 'boolean') continue
        const qualifyingRounds = Array.isArray(value.qualifyingRounds)
          ? value.qualifyingRounds.filter(isQualifyingRound)
          : []
        state.scopes[scopeId] = {
          practiceCompleted: value.practiceCompleted,
          qualifyingRounds,
          masteredAt:
            typeof value.masteredAt === 'number' && Number.isFinite(value.masteredAt)
              ? value.masteredAt
              : null,
        }
      }
    }
    if (isRecord(parsed.items)) {
      for (const [exerciseId, value] of Object.entries(parsed.items)) {
        if (
          !isRecord(value) ||
          typeof value.reviewIndex !== 'number' ||
          typeof value.nextReviewAt !== 'number' ||
          typeof value.missCount !== 'number' ||
          !Number.isFinite(value.reviewIndex) ||
          !Number.isFinite(value.nextReviewAt) ||
          !Number.isFinite(value.missCount)
        ) continue
        state.items[exerciseId] = {
          reviewIndex: Math.min(Math.max(0, Math.trunc(value.reviewIndex)), reviewIntervalsDays.length - 1),
          nextReviewAt: value.nextReviewAt,
          missCount: Math.max(0, Math.trunc(value.missCount)),
        }
      }
    }
    return state
  } catch {
    return createPracticeState()
  }
}

export function loadPracticeState(storage?: StoragePort): PracticeState {
  try {
    return restorePracticeState((storage ?? window.localStorage).getItem(practiceStorageKey))
  } catch {
    return createPracticeState()
  }
}

export function persistPracticeState(state: PracticeState, storage?: StoragePort): boolean {
  try {
    ;(storage ?? window.localStorage).setItem(practiceStorageKey, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}

function shuffled<T>(items: readonly T[], random: () => number): T[] {
  const result = [...items]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1))
    ;[result[index], result[target]] = [result[target], result[index]]
  }
  return result
}

export function selectPracticeExercises({
  exercises,
  state,
  scopeId,
  scopeIds,
  roundType,
  now,
  random = Math.random,
}: {
  exercises: readonly PracticeExercise[]
  state: PracticeState
  scopeId?: string
  scopeIds?: readonly string[]
  roundType: PracticeRoundType
  now: number
  random?: () => number
}): PracticeExercise[] {
  if (roundType === 'qualification' && (!scopeId || !state.scopes[scopeId]?.practiceCompleted)) return []
  const allowedScopes = new Set(scopeIds ?? (scopeId ? [scopeId] : []))
  const seenIds = new Set<string>()
  const seenScenarios = new Set<string>()
  const candidates = exercises.filter((exercise) => {
    if (allowedScopes.size > 0 && !allowedScopes.has(exercise.scopeId)) return false
    const scenarioLens = `${exercise.scenarioId}:${exercise.orientation ?? 'upright'}`
    if (seenIds.has(exercise.id) || seenScenarios.has(scenarioLens)) return false
    seenIds.add(exercise.id)
    seenScenarios.add(scenarioLens)
    return true
  })

  if (roundType === 'qualification' && scopeId) {
    const rounds = state.scopes[scopeId]?.qualifyingRounds ?? []
    const usedIds = new Set(rounds.flatMap((round) => round.exerciseIds))
    const usedScenarios = new Set(rounds.flatMap((round) => round.scenarioIds))
    for (let index = candidates.length - 1; index >= 0; index -= 1) {
      const item = candidates[index]
      if (item && (usedIds.has(item.id) || usedScenarios.has(item.scenarioId))) candidates.splice(index, 1)
    }
  }

  const unseen = shuffled(candidates.filter((item) => !state.items[item.id]), random)
  const dueMistakes = shuffled(
    candidates.filter((item) => state.items[item.id]?.missCount && state.items[item.id]!.nextReviewAt <= now),
    random,
  )
  const dueReviews = shuffled(
    candidates.filter((item) => {
      const progress = state.items[item.id]
      return progress && progress.nextReviewAt <= now && progress.missCount === 0
    }),
    random,
  )
  const alreadySelected = new Set<string>()
  const selectedScenarios = new Set<string>()
  const selected: PracticeExercise[] = []
  const add = (pool: readonly PracticeExercise[], limit: number) => {
    for (const item of pool) {
      if (selected.length >= 5 || limit <= 0) break
      if (alreadySelected.has(item.id) || selectedScenarios.has(item.scenarioId)) continue
      selected.push(item)
      alreadySelected.add(item.id)
      selectedScenarios.add(item.scenarioId)
      limit -= 1
    }
  }

  // Reserve both lenses when available, while respecting the priority of each pool.
  const priorityPool = roundType === 'review'
    ? [...dueMistakes, ...dueReviews, ...unseen]
    : [...unseen, ...dueMistakes, ...dueReviews]
  if (candidates.some((item) => item.orientation === 'reversed')) {
    const ordered = [...priorityPool, ...shuffled(candidates, random)]
    add(ordered.filter((item) => item.orientation === 'reversed'), 2)
    add(ordered.filter((item) => item.orientation !== 'reversed'), 2)
  }

  if (roundType === 'review') {
    add(dueMistakes, 5)
    add(dueReviews, 5)
    add(unseen, 5)
  } else {
    add(unseen, 3)
    add([...dueMistakes, ...dueReviews], 2)
    add(unseen, 5)
    add([...dueMistakes, ...dueReviews], 5)
  }
  add(shuffled(candidates, random), 5 - selected.length)
  return selected
}

export function recordPracticeRound(
  previous: PracticeState,
  {
    roundId,
    scopeId,
    roundType,
    answers,
    now,
  }: {
    roundId: string
    scopeId: string
    roundType: PracticeRoundType
    answers: readonly PracticeAnswer[]
    now: number
  },
): PracticeRoundResult {
  if (previous.processedRoundIds.includes(roundId)) {
    return {
      state: previous,
      qualifies: false,
      mastered: previous.scopes[scopeId]?.masteredAt !== null && previous.scopes[scopeId]?.masteredAt !== undefined,
      duplicate: true,
    }
  }
  const uniqueExerciseIds = new Set(answers.map((answer) => answer.exerciseId))
  if (answers.length !== 5 || uniqueExerciseIds.size !== 5) {
    return { state: previous, qualifies: false, mastered: previous.scopes[scopeId]?.masteredAt != null, duplicate: false }
  }

  const next: PracticeState = {
    version: 1,
    scopes: { ...previous.scopes },
    items: { ...previous.items },
    processedRoundIds: [...previous.processedRoundIds, roundId].slice(-maxProcessedRounds),
  }
  const scope: PracticeScopeProgress = next.scopes[scopeId]
    ? { ...next.scopes[scopeId]!, qualifyingRounds: [...next.scopes[scopeId]!.qualifyingRounds] }
    : { practiceCompleted: false, qualifyingRounds: [], masteredAt: null }

  for (const answer of answers) {
    const old = previous.items[answer.exerciseId]
    if (answer.correct) {
      const index = old?.reviewIndex ?? 0
      const days = reviewIntervalsDays[index] ?? reviewIntervalsDays[reviewIntervalsDays.length - 1]
      next.items[answer.exerciseId] = {
        reviewIndex: Math.min(index + 1, reviewIntervalsDays.length - 1),
        nextReviewAt: now + days * 24 * 60 * 60 * 1000,
        missCount: old?.missCount ?? 0,
      }
    } else {
      next.items[answer.exerciseId] = {
        reviewIndex: 0,
        nextReviewAt: now + reviewIntervalsDays[0] * 24 * 60 * 60 * 1000,
        missCount: (old?.missCount ?? 0) + 1,
      }
    }
  }

  if (roundType === 'practice') scope.practiceCompleted = true
  let qualifies = false
  if (roundType === 'qualification' && scope.masteredAt === null && scope.practiceCompleted && answers.filter((answer) => answer.correct).length >= 4) {
    const priorExerciseIds = new Set(scope.qualifyingRounds.flatMap((round) => round.exerciseIds))
    const priorScenarioIds = new Set(scope.qualifyingRounds.flatMap((round) => round.scenarioIds))
    const scenarioIds = answers.map((answer) => answer.scenarioId)
    const distinctScenarios = new Set(scenarioIds).size === scenarioIds.length
    const disjoint = answers.every((answer) => !priorExerciseIds.has(answer.exerciseId) && !priorScenarioIds.has(answer.scenarioId))
    if (distinctScenarios && disjoint) {
      qualifies = true
      scope.qualifyingRounds.push({
        roundId,
        exerciseIds: answers.map((answer) => answer.exerciseId),
        scenarioIds,
        completedAt: now,
      })
      if (scope.qualifyingRounds.length >= 2 && scope.masteredAt === null) scope.masteredAt = now
    }
  }
  next.scopes[scopeId] = scope
  return { state: next, qualifies, mastered: scope.masteredAt !== null, duplicate: false }
}
