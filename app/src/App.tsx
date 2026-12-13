import { useState } from 'react'
import { foolCard, foolLesson } from './features/lessons/data/cards/fool'
import './App.css'

const foolImageAttribution = foolCard.image
const foolQuestions = foolLesson.questions

function App() {
  const [started, setStarted] = useState(false)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null)
  const [score, setScore] = useState(0)

  const question = foolQuestions[questionIndex] ?? foolQuestions[0]
  const isComplete = started && questionIndex >= foolQuestions.length
  const selectedAnswerIsCorrect = selectedChoice !== null && question?.choices[selectedChoice]?.correct

  function beginLesson() {
    setStarted(true)
    setQuestionIndex(0)
    setSelectedChoice(null)
    setScore(0)
  }

  function chooseAnswer(choiceIndex: number) {
    if (selectedChoice !== null) return
    setSelectedChoice(choiceIndex)
    if (question.choices[choiceIndex].correct) setScore((currentScore) => currentScore + 1)
  }

  function continueLesson() {
    setQuestionIndex((currentIndex) => currentIndex + 1)
    setSelectedChoice(null)
  }

  return (
    <main className="app-shell">
      <header className="site-header" aria-label="Arcania">
        <a className="brand-mark" href="#home" onClick={() => setStarted(false)}>
          <span className="brand-symbol" aria-hidden="true">✳</span>
          <span>Arcania</span>
        </a>
        <span className="header-note">Un estudio sereno de las cartas</span>
      </header>

      {!started ? (
        <section className="welcome-layout" id="home" aria-labelledby="welcome-title">
          <div className="welcome-copy-block">
            <p className="eyebrow">Primera lección · Arcanos Mayores</p>
            <h1 id="welcome-title">Conoce al Loco.</h1>
            <p className="welcome-description">
              Comienza en cero con cinco preguntas sobre la imagen, el simbolismo y los significados recogidos en el texto clásico de A. E. Waite.
            </p>
            <button className="primary-button" onClick={beginLesson}>Comenzar la lección <span aria-hidden="true">→</span></button>
            <p className="lesson-length">5 preguntas <span aria-hidden="true">·</span> Unos 3 minutos</p>
          </div>
          <figure className="welcome-artwork">
            <img src={foolImageAttribution.localPath} alt="El Loco, carta del tarot Rider–Waite–Smith ilustrada por Pamela Colman Smith" />
            <figcaption>
              <span>EL LOCO · 0 · Ilustración: {foolImageAttribution.creator}</span>
              <a href={foolImageAttribution.sourceUrl} target="_blank" rel="noreferrer">Ficha de imagen y derechos ↗</a>
              <a href={foolImageAttribution.licenseUrl} target="_blank" rel="noreferrer">{foolImageAttribution.licenseName} ↗</a>
            </figcaption>
          </figure>
        </section>
      ) : isComplete ? (
        <section className="completion-card" aria-labelledby="completion-title">
          <span className="completion-symbol" aria-hidden="true">✳</span>
          <p className="eyebrow">Lección completada</p>
          <h1 id="completion-title">Un comienzo bien considerado.</h1>
          <p className="completion-score">Respondiste correctamente <strong>{score} de {foolQuestions.length}</strong>.</p>
          <p className="completion-copy">El Loco admite lecturas de distintas tradiciones. Ten presente la fuente mientras desarrollas tu propia interpretación.</p>
          <button className="primary-button" onClick={beginLesson}>Volver a empezar <span aria-hidden="true">↻</span></button>
        </section>
      ) : (
        <section className="lesson-layout" aria-labelledby="lesson-title">
          <aside className="lesson-visual">
            <p className="eyebrow">Rider–Waite–Smith · 1910</p>
            <figure className="card-artwork">
              <img src={foolImageAttribution.localPath} alt="El Loco, carta del tarot Rider–Waite–Smith ilustrada por Pamela Colman Smith" />
              <figcaption>
                <span>EL LOCO</span>
                <span>CERO</span>
              </figcaption>
            </figure>
            <div className="image-credit">
              <span>Ilustración: {foolImageAttribution.creator}</span>
              <a href={foolImageAttribution.sourceUrl} target="_blank" rel="noreferrer">Wikimedia Commons · ficha y derechos ↗</a>
              <span>Commons identifica este archivo como de dominio público. Consulta su ficha para conocer las notas sobre derechos.</span>
              <a href={foolImageAttribution.licenseUrl} target="_blank" rel="noreferrer">{foolImageAttribution.licenseName} ↗</a>
            </div>
          </aside>

          <div className="question-panel">
            <div className="progress-row">
              <span>PREGUNTA {questionIndex + 1} DE {foolQuestions.length}</span>
              <span>{Math.round(((questionIndex + 1) / foolQuestions.length) * 100)}%</span>
            </div>
            <div className="progress-track" aria-label={`Pregunta ${questionIndex + 1} de ${foolQuestions.length}`}>
              <span style={{ width: `${((questionIndex + 1) / foolQuestions.length) * 100}%` }} />
            </div>
            <p className="eyebrow question-kicker">Lee la fuente y elige una respuesta</p>
            <h1 id="lesson-title">{question.prompt}</h1>
            <div className="answer-list" role="group" aria-label="Opciones de respuesta">
              {question.choices.map((choice, index) => {
                const selected = selectedChoice === index
                const answerClass = selectedChoice === null ? '' : choice.correct ? ' is-correct' : selected ? ' is-incorrect' : ' is-muted'
                return (
                  <button
                    className={`answer-choice${answerClass}`}
                    key={choice.label}
                    onClick={() => chooseAnswer(index)}
                    disabled={selectedChoice !== null}
                    aria-pressed={selected}
                    aria-label={`${String.fromCharCode(65 + index)}. ${choice.label}`}
                  >
                    <span className="choice-letter" aria-hidden="true">{String.fromCharCode(65 + index)}</span>
                    <span>{choice.label}</span>
                    {selected && <span className="choice-check" aria-hidden="true">{choice.correct ? '✓' : '×'}</span>}
                  </button>
                )
              })}
            </div>

            {selectedChoice !== null && (
              <div className={`answer-feedback${selectedAnswerIsCorrect ? ' feedback-correct' : ' feedback-incorrect'}`} role="status">
                <strong>{selectedAnswerIsCorrect ? 'Correcto.' : 'No exactamente.'}</strong>
                <p>{question.explanation}</p>
                <a href={question.source.url} target="_blank" rel="noreferrer">Consultar la fuente original: {question.source.title} ↗</a>
              </div>
            )}

            <div className="question-footer">
              <span>Tómate un momento para observar los detalles.</span>
              {selectedChoice !== null && <button className="continue-button" onClick={continueLesson}>Siguiente <span aria-hidden="true">→</span></button>}
            </div>
          </div>
        </section>
      )}

      <footer className="site-footer">
        <span>Una guía para aprender, no para predecir.</span>
        <span>Hecho para la curiosidad <span aria-hidden="true">✦</span></span>
      </footer>
    </main>
  )
}

export default App
