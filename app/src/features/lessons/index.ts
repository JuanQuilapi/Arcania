export { LessonsScreen } from './components/LessonsScreen'
export { InteractiveTarotCard } from './components/InteractiveTarotCard'
export { SymbolSheet } from './components/SymbolSheet'
export { cards, cardsById, lessons } from './data'
export { getLessonExerciseBank } from './data/exerciseBank'
export { getCardProgress, maxCardStars } from './domain/cardProgress'
export { getCardLessonStatus, getLessonStatus, getNextLesson } from './domain/progress'
export { useLessonProgress } from './useLessonProgress'
export { useDiscoveredCards } from './useDiscoveredCards'
export {
  createPracticeState,
  loadPracticeState,
  persistPracticeState,
  recordPracticeRound,
  restorePracticeState,
  selectPracticeExercises,
} from './domain/smartPractice'
export type {
  PracticeAnswer,
  PracticeExercise,
  PracticeItemProgress,
  PracticeRoundResult,
  PracticeRoundType,
  PracticeScopeProgress,
  PracticeSpread,
  PracticeState,
  QualifyingRound,
} from './domain/smartPractice'
export type { Card, CardOrientation, CardSymbol, ImageAttribution, Lesson, LessonChoice, LessonDifficulty, LessonSource } from './data'
export type { CardExercise, ExerciseCard, ExerciseSpread, TemporalPosition } from './data/types'
export type { CardProgress } from './domain/cardProgress'
export type { LessonUnlockStatus } from './domain/progress'
export { useSmartPractice } from './useSmartPractice'
export { MixedPracticeScreen } from './components/MixedPracticeScreen'
export { getStudiedLessons, getDueLessonIds } from './domain/mixedPractice'
