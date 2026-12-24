import { GrimoireScreen, type GrimoireCardStatus } from './features/grimoire'
import {
  cards,
  cardsById,
  getCardLessonStatus,
  getCardProgress,
  getNextLesson,
  lessons,
  LessonsScreen,
  maxCardStars,
  useDiscoveredCards,
  useLessonProgress,
} from './features/lessons'
import { mainMenuEntries, MenuScreen, type MainMenuEntryId } from './features/menu'
import { useHashRoute } from './shared/navigation'

function App() {
  const { route, navigate } = useHashRoute()
  const { completedLessonIds, completeLesson } = useLessonProgress()
  const { discoveredCardIds, discoverCard } = useDiscoveredCards(
    cards.map((card) => card.id),
    completedLessonIds,
    lessons,
  )

  const openLesson = (lessonId: string) => navigate({ name: 'lesson', lessonId })
  const openGrimoire = () => navigate({ name: 'grimoire' })
  const openMenu = () => navigate({ name: 'menu' })
  const completeAndDiscover = (lessonId: string) => {
    completeLesson(lessonId)
    const lesson = lessons.find((item) => item.id === lessonId)
    if (lesson) discoverCard(lesson.cardId)
  }

  const grimoireCards = cards.map((card) => {
    const cardLessons = lessons.filter((lesson) => lesson.cardId === card.id)
    const lessonStates = cardLessons.map((lesson) => ({
      lesson,
      status: getCardLessonStatus(lessons, lesson.id, completedLessonIds),
    }))
    const availableLesson = lessonStates.find((item) => item.status === 'available')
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
      stars: progress.stars,
      maxStars: maxCardStars,
      completedLessons: progress.completedLessons,
      totalLessons: progress.totalLessons,
    }
  })

  const renderGrimoire = () => (
    <GrimoireScreen
      cards={grimoireCards}
      discoveredCardIds={discoveredCardIds}
      onDiscoverCard={discoverCard}
      onHome={openMenu}
      onOpenLesson={openLesson}
    />
  )

  if (route.name === 'grimoire') {
    return renderGrimoire()
  }

  if (route.name === 'lesson') {
    const lesson = lessons.find((item) => item.id === route.lessonId)
    const card = lesson ? cardsById[lesson.cardId] : undefined
    const isUnlocked = lesson
      ? getCardLessonStatus(lessons, lesson.id, completedLessonIds) !== 'locked'
      : false

    if (lesson && card && isUnlocked) {
      const nextLesson = getNextLesson(lessons, lesson.id)

      return (
        <LessonsScreen
          key={lesson.id}
          lesson={lesson}
          card={card}
          onHome={openMenu}
          onBack={openGrimoire}
          onComplete={completeAndDiscover}
          nextLesson={nextLesson}
          onNextLesson={nextLesson ? () => openLesson(nextLesson.id) : undefined}
          onBackToGrimoire={openGrimoire}
        />
      )
    }

    return renderGrimoire()
  }

  const openMenuEntry = (id: MainMenuEntryId) => {
    if (id === 'grimoire') openGrimoire()
  }

  return <MenuScreen entries={mainMenuEntries} onOpenEntry={openMenuEntry} />
}

export default App
