import { cardsById, LessonsScreen, lessons } from './features/lessons'
import { mainMenuEntries, MenuScreen, type MainMenuEntryId } from './features/menu'
import { useHashRoute } from './shared/navigation'

function App() {
  const { route, navigate } = useHashRoute()
  const firstLesson = lessons[0]
  const firstCard = firstLesson ? cardsById[firstLesson.cardId] : undefined

  if (route.name === 'lesson') {
    const lesson = lessons.find((item) => item.id === route.lessonId)
    const card = lesson ? cardsById[lesson.cardId] : undefined

    if (lesson && card) {
      return (
        <LessonsScreen
          lesson={lesson}
          card={card}
          onHome={() => navigate({ name: 'menu' })}
        />
      )
    }
  }

  const menuEntries = mainMenuEntries.map((entry) =>
    entry.id === 'lessons' && firstCard
      ? { ...entry, image: { src: firstCard.image.localPath, alt: '' } }
      : entry,
  )

  const openMenuEntry = (id: MainMenuEntryId) => {
    if (id === 'lessons' && firstLesson) {
      navigate({ name: 'lesson', lessonId: firstLesson.id })
    }
  }

  return <MenuScreen entries={menuEntries} onOpenEntry={openMenuEntry} />
}

export default App
