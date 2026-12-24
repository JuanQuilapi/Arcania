import type { Lesson } from '../../types'
import { bunningEmperor } from './sources'

export const emperorIntermediateLesson: Lesson = {
  id: 'emperor-intermediate', cardId: 'emperor', level: 2, difficulty: 'intermediate', eyebrow: 'Nivel 2 · Intermedio', title: 'Aplica el orden con criterio.', intro: 'Interpreta estructura y autoridad según la pregunta y la posición de la tirada.', estimatedMinutes: 4,
  completionTitle: 'Los límites responden a una función.', completionCopy: 'Has distinguido organización útil de control excesivo.',
  questions: [
    { id: 'emperor-intermediate-1', prompt: 'Preguntas cómo ordenar tus gastos del mes; el Emperador aparece como consejo. ¿Qué opción encaja?', choices: [
      { label: 'Definir prioridades, un presupuesto y límites revisables', correct: true },
      { label: 'Esperar hasta conocer todos los gastos antes de planificar', correct: false },
      { label: 'Seguir una recomendación ajena sin considerar tus condiciones', correct: false },
    ], explanation: 'Como consejo, el Emperador sugiere estructura y planificación; los límites deben ajustarse a la situación real.', source: bunningEmperor },
    { id: 'emperor-intermediate-2', prompt: 'En «recurso disponible» para coordinar un equipo aparece el Emperador. ¿Qué puede aportar?', choices: [
      { label: 'Sensibilidad para notar necesidades que el grupo no ha expresado', correct: false },
      { label: 'Capacidad para aclarar roles, responsabilidades y acuerdos', correct: true },
      { label: 'Imaginación para dejar que cada tarea adopte una forma distinta', correct: false },
    ], explanation: 'En esta posición, la carta puede destacar coordinación y organización de responsabilidades.', source: bunningEmperor },
    { id: 'emperor-intermediate-3', prompt: 'Una consulta pregunta por qué una institución resulta rígida; el Emperador sale como obstáculo. ¿Qué revisar?', choices: [
      { label: 'Si las reglas y el control están limitando la adaptación necesaria', correct: true },
      { label: 'Si las personas necesitan más autoridad para seguir las normas', correct: false },
      { label: 'Si el grupo debe evitar cualquier procedimiento compartido', correct: false },
    ], explanation: 'La carta puede señalar que una estructura está restringiendo; la posición invita a revisar su efecto, no a desechar toda regla.', source: bunningEmperor },
    { id: 'emperor-intermediate-4', prompt: 'Preguntas cómo proteger el tiempo de estudio; el Emperador aparece en «lo que puedes aportar». ¿Qué acción refleja su sentido?', choices: [
      { label: 'Cambiar de método a diario para conservar opciones abiertas', correct: false },
      { label: 'Esperar a sentir motivación antes de fijar un horario', correct: false },
      { label: 'Establecer un horario viable y cumplirlo con constancia', correct: true },
    ], explanation: 'La carta se relaciona con sostener un plan y ordenar la actividad; la pauta debe ser realista.', source: bunningEmperor },
    { id: 'emperor-intermediate-5', prompt: 'En «entorno» para iniciar un trámite aparece el Emperador. ¿Qué lectura ofrece una pista concreta?', choices: [
      { label: 'Puede haber procedimientos, autoridades o requisitos formales que considerar', correct: true },
      { label: 'La resolución dependerá principalmente de la intuición de quien consulta', correct: false },
      { label: 'Las normas no tendrán relevancia una vez presentada la solicitud', correct: false },
    ], explanation: 'Bunning vincula al Emperador con instituciones y asuntos legales; conviene verificar los requisitos aplicables.', source: bunningEmperor },
  ],
}
