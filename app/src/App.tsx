import { useEffect, useState } from 'react'
import { GrimoireScreen, type GrimoireCardStatus } from './features/grimoire'
import {
  cards,
  cardsById,
  getCardLessonStatus,
  getCardProgress,
  getStudiedLessons,
  getDueLessonIds,
  lessons,
  LessonsScreen,
  MixedPracticeScreen,
  useDiscoveredCards,
  useLessonProgress,
  useSmartPractice,
  type PracticeAnswer,
  type PracticeRoundType,
} from './features/lessons'
import { mainMenuEntries, MenuScreen, type MainMenuEntryId } from './features/menu'
import { spreadTutorials, SpreadsScreen } from './features/spreads'
import { useHashRoute } from './shared/navigation'

function App() {
  const { route, navigate } = useHashRoute()
  const [now, setNow] = useState(() => Date.now())
  const [lessonTabTarget, setLessonTabTarget] = useState<string | null>(null)
  useEffect(() => {
    const refresh = () => setNow(Date.now())
    window.addEventListener('hashchange', refresh)
    return () => window.removeEventListener('hashchange', refresh)
  }, [])
  const { completedLessonIds: legacyCompleted, completeLesson } = useLessonProgress()
  const { state: practiceState, record } = useSmartPractice()
  const completedLessonIds = [...new Set([
    ...legacyCompleted,
    ...Object.entries(practiceState.scopes).filter(([, scope]) => scope.masteredAt !== null).map(([id]) => id),
  ])]
  const studiedLessons = getStudiedLessons(lessons, completedLessonIds, practiceState)
  const dueLessonIds = getDueLessonIds(practiceState, studiedLessons, now)
  const { discoveredCardIds, discoverCard } = useDiscoveredCards(
    cards.map((card) => card.id),
    completedLessonIds,
    lessons,
  )

  const openLesson = (lessonId: string) => {
    setLessonTabTarget(null)
    navigate({ name: 'lesson', lessonId })
  }
  const openLevel = (lessonId: string) => {
    setLessonTabTarget(lessonId)
    navigate({ name: 'lesson', lessonId })
  }
  const openGrimoire = () => { setLessonTabTarget(null); navigate({ name: 'grimoire' }) }
  const openMenu = () => { setLessonTabTarget(null); navigate({ name: 'menu' }) }
  const recordRound = (round: {
    roundId: string
    scopeId: string
    roundType: PracticeRoundType
    answers: PracticeAnswer[]
  }) => {
    const result = record(round)
    if (result.mastered) {
      completeLesson(round.scopeId)
      const lesson = lessons.find((item) => item.id === round.scopeId)
      if (lesson) discoverCard(lesson.cardId)
    }
    return result
  }

  const grimoireCards = cards.map((card) => {
    const cardLessons = lessons.filter((lesson) => lesson.cardId === card.id)
    const lessonStates = cardLessons.map((lesson) => ({
      lesson,
      status: getCardLessonStatus(lessons, lesson.id, completedLessonIds),
    }))
    const availableLesson = lessonStates.find((item) => item.status !== 'completed' && item.status !== 'locked')
    const completedLesson = [...lessonStates].reverse().find((item) => item.status === 'completed')
    const selectedLesson = availableLesson ?? completedLesson

    const status: GrimoireCardStatus = availableLesson
      ? 'available'
      : completedLesson
        ? 'completed'
        : cardLessons.length > 0
          ? 'locked'
          : 'upcoming'
    const level = selectedLesson?.lesson.level ?? cardLessons[0]?.level
    const progress = getCardProgress(card.id, lessons, completedLessonIds)

    return {
      id: card.id,
      name: card.name,
      number: card.number,
      imageSrc: card.image.localPath,
      imageAlt: card.image.alt,
      status,
      levelLabel: level ? `Nivel ${level}` : undefined,
      lessonId: selectedLesson?.lesson.id,
      levels: lessonStates.map(({ lesson, status }) => ({ id: lesson.id, level: lesson.level, earned: status === 'completed' })),
      completedLessons: progress.completedLessons,
      totalLessons: progress.totalLessons,
      reviewDue: cardLessons.some((lesson) => dueLessonIds.has(lesson.id)),
    }
  })

  const renderGrimoire = () => (
    <GrimoireScreen
      cards={grimoireCards}
      discoveredCardIds={discoveredCardIds}
      onDiscoverCard={discoverCard}
      onHome={openMenu}
      onOpenLesson={openLesson}
      onMixedPractice={() => navigate({ name: 'mixed-practice' })}
      hasDueReview={dueLessonIds.size > 0}
    />
  )

  if (route.name === 'grimoire') {
    return renderGrimoire()
  }

  if (route.name === 'mixed-practice') {
    return <MixedPracticeScreen studied={studiedLessons} cardsById={cardsById} practiceState={practiceState}
      onRecord={recordRound} onBack={openGrimoire} onHome={openMenu} />
  }

  if (route.name === 'spreads') {
    return <SpreadsScreen tutorials={spreadTutorials} cardsById={cardsById} onHome={openMenu} />
  }

  if (route.name === 'lesson') {
    const lesson = lessons.find((item) => item.id === route.lessonId)
    const card = lesson ? cardsById[lesson.cardId] : undefined
    const isUnlocked = lesson
      ? getCardLessonStatus(lessons, lesson.id, completedLessonIds) !== 'locked'
      : false

    if (lesson && card && isUnlocked) {
      const cardLessons = lessons.filter((item) => item.cardId === card.id).map((item) => ({
        lesson: item,
        mastered: completedLessonIds.includes(item.id),
      }))

      return (
        <LessonsScreen
          key={lesson.id}
          lesson={lesson}
          card={card}
          cardsById={cardsById}
          cardLessons={cardLessons}
          mastered={completedLessonIds.includes(lesson.id)}
          practiceState={practiceState}
          onRecord={recordRound}
          initialTab={lessonTabTarget === lesson.id ? 'lesson' : 'discover'}
          onOpenLesson={openLevel}
          onHome={openMenu}
          onBackToGrimoire={openGrimoire}
        />
      )
    }

    return renderGrimoire()
  }

  const openMenuEntry = (id: MainMenuEntryId) => {
    if (id === 'grimoire') openGrimoire()
    if (id === 'spreads') navigate({ name: 'spreads' })
  }

  return <MenuScreen entries={mainMenuEntries} onOpenEntry={openMenuEntry} />
}

export default App
