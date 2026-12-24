import type { Lesson } from '../../types'
import { bunningHighPriestess } from './sources'

export const highPriestessIntermediateLesson: Lesson = {
  id: 'high-priestess-intermediate', cardId: 'high-priestess', level: 2, difficulty: 'intermediate',
  eyebrow: 'Nivel 2 · Intermedio', title: 'Aplica la escucha al contexto.',
  intro: 'Considera la pregunta y la posición antes de traducir intuición o espera en consejo.', estimatedMinutes: 4,
  completionTitle: 'La posición matiza la lectura.', completionCopy: 'Has aplicado la carta sin confundir la espera con una respuesta universal.',
  questions: [
    { id: 'high-priestess-intermediate-1', prompt: 'Preguntas cómo abordar un desacuerdo; la Sacerdotisa aparece como consejo. ¿Qué opción encaja mejor?', choices: [
      { label: 'Escuchar con atención y notar qué aspectos aún no se han dicho', correct: true },
      { label: 'Presentar cuanto antes una solución para cerrar la conversación', correct: false },
      { label: 'Pedir a una autoridad que determine quién tiene razón', correct: false },
    ], explanation: 'Como consejo, puede invitar a la receptividad y a mirar más allá de lo evidente antes de actuar.', source: bunningHighPriestess },
    { id: 'high-priestess-intermediate-2', prompt: 'En una consulta sobre un cambio de empleo, aparece en «recurso disponible». ¿Qué recurso señala?', choices: [
      { label: 'La capacidad de organizar tareas y fijar plazos para avanzar', correct: false },
      { label: 'La disposición a reconocer intuiciones y posibilidades aún latentes', correct: true },
      { label: 'La experiencia de negociar condiciones dentro de una institución', correct: false },
    ], explanation: 'Bunning asocia la Sacerdotisa con guía interior, potencial y percepción de opciones que no son evidentes.', source: bunningHighPriestess },
    { id: 'high-priestess-intermediate-3', prompt: 'Preguntas por qué una decisión se siente confusa; la carta sale en «obstáculo». ¿Qué matiz conviene explorar?', choices: [
      { label: 'Puede haber demasiada presión por actuar antes de entender lo que ocurre', correct: true },
      { label: 'La situación requiere imponer un plan común a todas las personas', correct: false },
      { label: 'El problema se explica por falta de recursos materiales suficientes', correct: false },
    ], explanation: 'Si aparece como obstáculo, la pausa o la información velada pueden dificultar el avance; la posición no prueba una causa única.', source: bunningHighPriestess },
    { id: 'high-priestess-intermediate-4', prompt: 'En «lo que necesitas considerar» para elegir un curso, aparece la Sacerdotisa. ¿Qué enfoque es más adecuado?', choices: [
      { label: 'Comparar prestigio y costo como criterios principales de la decisión', correct: false },
      { label: 'Inscribirte pronto para convertir la duda en una decisión firme', correct: false },
      { label: 'Dar espacio a tus intereses menos visibles antes de comprometerte', correct: true },
    ], explanation: 'La carta orienta a atender la voz interior y el potencial; no sustituye la revisión práctica de las opciones.', source: bunningHighPriestess },
    { id: 'high-priestess-intermediate-5', prompt: 'Una persona pregunta qué hacer mientras espera una respuesta importante; la carta aparece como «situación actual». ¿Qué lectura es más prudente?', choices: [
      { label: 'La espera puede ser parte del momento, junto con observar lo que falta saber', correct: true },
      { label: 'La respuesta favorable llegará cuando la persona mantenga la calma', correct: false },
      { label: 'La demora demuestra que la oportunidad ya perdió su valor', correct: false },
    ], explanation: 'La carta puede representar un tiempo de espera y receptividad, pero no confirma el resultado ni su plazo.', source: bunningHighPriestess },
  ],
}
