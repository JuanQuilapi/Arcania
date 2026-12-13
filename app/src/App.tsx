import { cardsById, LessonsScreen, lessons } from './features/lessons'

function App() {
  const lesson = lessons[0]
  const card = lesson ? cardsById[lesson.cardId] : undefined

  if (!lesson || !card) return null

  return <LessonsScreen lesson={lesson} card={card} />
}

export default App
