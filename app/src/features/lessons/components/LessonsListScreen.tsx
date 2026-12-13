import { SiteHeader } from '../../../shared/components/SiteHeader'
import type { Card, Lesson } from '../data/types'
import { difficultyLabels } from '../domain/lessonDifficulty'
import { getLessonStatus } from '../domain/progress'
import '../lessons.css'

type LessonsListScreenProps = {
  lessons: Lesson[]
  cardsById: Record<string, Card>
  completedLessonIds: string[]
  onOpenLesson: (lessonId: string) => void
  onHome: () => void
}

export function LessonsListScreen({
  lessons,
  cardsById,
  completedLessonIds,
  onOpenLesson,
  onHome,
}: LessonsListScreenProps) {
  const completedCount = lessons.filter((lesson) =>
    completedLessonIds.includes(lesson.id),
  ).length

  return (
    <main className="app-shell">
      <SiteHeader backLabel="Volver al menú" onBack={onHome} />

      <section className="lessons-list" aria-labelledby="lessons-title">
        <p className="eyebrow">Tu recorrido</p>
        <h1 id="lessons-title">Lecciones</h1>
        <p className="lessons-progress">
          {completedCount} de {lessons.length} completadas
        </p>

        <ol className="lesson-list">
          {lessons.map((lesson) => {
            const status = getLessonStatus(lessons, lesson.id, completedLessonIds)
            const card = cardsById[lesson.cardId]
            const statusLabel =
              status === 'completed' ? '✓' : status === 'locked' ? 'Bloqueada' : 'Empezar →'

            return (
              <li key={lesson.id}>
                <button
                  className="lesson-entry"
                  type="button"
                  data-status={status}
                  disabled={status === 'locked'}
                  onClick={() => onOpenLesson(lesson.id)}
                >
                  {card && (
                    <img className="lesson-entry-image" src={card.image.localPath} alt="" />
                  )}
                  <span className="lesson-entry-copy">
                    <span className="eyebrow">Nivel {lesson.level}</span>
                    <span className="lesson-entry-title">
                      {difficultyLabels[lesson.difficulty]}
                    </span>
                    <span className="lesson-entry-meta">
                      {lesson.questions.length} preguntas · {lesson.estimatedMinutes} min
                    </span>
                  </span>
                  <span className="lesson-entry-status" aria-hidden="true">
                    {statusLabel}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </section>
    </main>
  )
}
