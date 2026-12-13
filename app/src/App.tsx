import {
  cards,
  cardsById,
  getCardLessonStatus,
  getCardProgress,
  getNextLesson,
  lessons,
  LessonsScreen,
  TomeGridScreen,
  useLessonProgress,
} from './features/lessons'
import { mainMenuEntries, MenuScreen, type MainMenuEntryId } from './features/menu'
import { useHashRoute } from './shared/navigation'

function App() {
  const { route, navigate } = useHashRoute()
  const { completedLessonIds, completeLesson } = useLessonProgress()
  const firstLesson = lessons[0]
  const firstCard = firstLesson ? cardsById[firstLesson.cardId] : undefined
  const firstTomeId = cards.find((card) => card.tomeId)?.tomeId

  const openLesson = (lessonId: string) => navigate({ name: 'lesson', lessonId })
  const openTome = (tomeId: string) => navigate({ name: 'tome', tomeId })

  const openLessons = () => {
    if (firstTomeId) {
      openTome(firstTomeId)
      return
    }

    navigate({ name: 'lessons' })
  }

  const renderTomeGrid = (tomeId: string) => {
    const cardsInTome = cards.filter((card) => card.tomeId === tomeId)

    if (cardsInTome.length === 0) {
      return undefined
    }

    const tomeCards = cardsInTome.map((card) => {
      const lessonsForCard = lessons.filter((lesson) => lesson.cardId === card.id)
      const lessonStates = lessonsForCard.map((lesson) => ({
        lesson,
        status: getCardLessonStatus(lessons, lesson.id, completedLessonIds),
      }))

      const availableLesson = lessonStates.find((item) => item.status === 'available')
      const completedLesson = [...lessonStates].reverse().find((item) => item.status === 'completed')
      const selectedLesson = availableLesson ?? completedLesson ?? null
      const progress = getCardProgress(card.id, lessons, completedLessonIds)

      return {
        card,
        lesson: selectedLesson?.lesson ?? null,
        unlocked: Boolean(selectedLesson),
        levelLabel: selectedLesson
          ? `Nivel ${selectedLesson.lesson.level}`
          : lessonsForCard[0]
            ? `Nivel ${lessonsForCard[0].level}`
            : 'Nivel —',
        stars: progress.stars,
        completedLessons: progress.completedLessons,
        totalLessons: progress.totalLessons,
      }
    })

    return (
      <TomeGridScreen
        tomeTitle={cardsInTome[0].tomeTitle ?? 'Tomo'}
        cards={tomeCards}
        onHome={() => navigate({ name: 'menu' })}
        onOpenCard={openLesson}
      />
    )
  }

  if (route.name === 'lessons') {
    if (firstTomeId) {
      const firstTomeGrid = renderTomeGrid(firstTomeId)
      if (firstTomeGrid) {
        return firstTomeGrid
      }
    }
  }

  if (route.name === 'tome') {
    const tomeGrid = renderTomeGrid(route.tomeId)

    if (tomeGrid) {
      return tomeGrid
    }

    if (firstTomeId) {
      const firstTomeGrid = renderTomeGrid(firstTomeId)
      if (firstTomeGrid) {
        return firstTomeGrid
      }
    }
  }

  if (route.name === 'lesson') {
    const lesson = lessons.find((item) => item.id === route.lessonId)
    const card = lesson ? cardsById[lesson.cardId] : undefined
    const isUnlocked = lesson
      ? getCardLessonStatus(lessons, lesson.id, completedLessonIds) !== 'locked'
      : false

    if (lesson && card && isUnlocked) {
      const nextLesson = getNextLesson(lessons, lesson.id)
      const cardTomeId = card.tomeId
      const openCardTome = () => {
        if (cardTomeId) {
          openTome(cardTomeId)
          return
        }

        openLessons()
      }

      return (
        <LessonsScreen
          lesson={lesson}
          card={card}
          onHome={() => navigate({ name: 'menu' })}
          onBack={openCardTome}
          onComplete={completeLesson}
          nextLesson={nextLesson}
          onNextLesson={nextLesson ? () => openLesson(nextLesson.id) : undefined}
          onBackToLessons={openCardTome}
        />
      )
    }

    if (card?.tomeId) {
      const tomeGrid = renderTomeGrid(card.tomeId)
      if (tomeGrid) {
        return tomeGrid
      }
    }

    if (firstTomeId) {
      const firstTomeGrid = renderTomeGrid(firstTomeId)
      if (firstTomeGrid) {
        return firstTomeGrid
      }
    }
  }

  const menuEntries = mainMenuEntries.map((entry) =>
    entry.id === 'lessons' && firstCard
      ? { ...entry, image: { src: firstCard.image.localPath, alt: '' } }
      : entry,
  )

  const openMenuEntry = (id: MainMenuEntryId) => {
    if (id === 'lessons') openLessons()
  }

  return <MenuScreen entries={menuEntries} onOpenEntry={openMenuEntry} />
}

export default App
