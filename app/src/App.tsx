import {
  cardsById,
  getLessonStatus,
  getNextLesson,
  lessons,
  LessonsListScreen,
  LessonsScreen,
  useLessonProgress,
} from './features/lessons'
import { mainMenuEntries, MenuScreen, type MainMenuEntryId } from './features/menu'
import { useHashRoute } from './shared/navigation'

function App() {
  const { route, navigate } = useHashRoute()
  const { completedLessonIds, completeLesson } = useLessonProgress()
  const firstLesson = lessons[0]
  const firstCard = firstLesson ? cardsById[firstLesson.cardId] : undefined

  const openLesson = (lessonId: string) => navigate({ name: 'lesson', lessonId })
  const openLessons = () => navigate({ name: 'lessons' })

  const lessonsList = (
    <LessonsListScreen
      lessons={lessons}
      cardsById={cardsById}
      completedLessonIds={completedLessonIds}
      onOpenLesson={openLesson}
      onHome={() => navigate({ name: 'menu' })}
    />
  )

  if (route.name === 'lessons') {
    return lessonsList
  }

  if (route.name === 'lesson') {
    const lesson = lessons.find((item) => item.id === route.lessonId)
    const card = lesson ? cardsById[lesson.cardId] : undefined
    const isUnlocked = lesson
      ? getLessonStatus(lessons, lesson.id, completedLessonIds) !== 'locked'
      : false

    if (lesson && card && isUnlocked) {
      const nextLesson = getNextLesson(lessons, lesson.id)

      return (
        <LessonsScreen
          lesson={lesson}
          card={card}
          onHome={() => navigate({ name: 'menu' })}
          onBack={openLessons}
          onComplete={completeLesson}
          nextLesson={nextLesson}
          onNextLesson={nextLesson ? () => openLesson(nextLesson.id) : undefined}
          onBackToLessons={openLessons}
        />
      )
    }

    return lessonsList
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
