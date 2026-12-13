import { cards, cardsById, LessonsScreen, lessons, TomeGridScreen } from './features/lessons'
import { mainMenuEntries, MenuScreen, type MainMenuEntryId } from './features/menu'
import { useHashRoute } from './shared/navigation'

function App() {
  const { route, navigate } = useHashRoute()
  const firstTome = cards[0]
  const firstUnlockedCard = lessons
    .map((lesson) => cardsById[lesson.cardId])
    .find((card) => Boolean(card))

  if (route.name === 'tome') {
    const cardsInTome = cards.filter((card) => card.tomeId === route.tomeId)
    const unlockedCards = cardsInTome.flatMap((card) => {
      const lesson = lessons.find((item) => item.cardId === card.id)

      return lesson ? [{ card, lessonId: lesson.id }] : []
    })

    if (cardsInTome.length > 0) {
      return (
        <TomeGridScreen
          tomeTitle={cardsInTome[0].tomeTitle}
          cards={unlockedCards}
          onHome={() => navigate({ name: 'menu' })}
          onOpenCard={(lessonId) => navigate({ name: 'lesson', lessonId })}
        />
      )
    }
  }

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
    entry.id === 'lessons' && firstUnlockedCard
      ? { ...entry, image: { src: firstUnlockedCard.image.localPath, alt: '' } }
      : entry,
  )

  const openMenuEntry = (id: MainMenuEntryId) => {
    if (id === 'lessons' && firstTome) {
      navigate({ name: 'tome', tomeId: firstTome.tomeId })
    }
  }

  return <MenuScreen entries={menuEntries} onOpenEntry={openMenuEntry} />
}

export default App
