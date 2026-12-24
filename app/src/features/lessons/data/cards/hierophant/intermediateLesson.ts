import type { Lesson } from '../../types'
import { bunningHierophant } from './sources'

export const hierophantIntermediateLesson: Lesson = {
  id: 'hierophant-intermediate', cardId: 'hierophant', level: 2, difficulty: 'intermediate', eyebrow: 'Nivel 2 · Intermedio', title: 'Aplica una tradición al contexto.', intro: 'Considera si las reglas y el aprendizaje grupal ayudan a responder la pregunta.', estimatedMinutes: 4,
  completionTitle: 'El marco se adapta a la pregunta.', completionCopy: 'Has reconocido tanto el apoyo como los límites de una institución.',
  questions: [
    { id: 'hierophant-intermediate-1', prompt: 'Preguntas cómo prepararte para una certificación profesional; aparece como consejo el Hierofante. ¿Qué opción encaja?', choices: [
      { label: 'Buscar formación, orientación experta y requisitos reconocidos', correct: true },
      { label: 'Diseñar un método propio sin consultar los criterios del examen', correct: false },
      { label: 'Esperar hasta descubrir qué temas aparecen el día de la prueba', correct: false },
    ], explanation: 'Como consejo, la carta se asocia con enseñanza formal, expertos y procedimientos establecidos.', source: bunningHierophant },
    { id: 'hierophant-intermediate-2', prompt: 'En «entorno» para un nuevo trabajo aparece el Hierofante. ¿Qué elemento puede describir?', choices: [
      { label: 'Un espacio sin jerarquías donde cada persona define sus reglas', correct: false },
      { label: 'Una organización con procedimientos y expectativas compartidas', correct: true },
      { label: 'Un periodo de retiro antes de decidir si aceptar el puesto', correct: false },
    ], explanation: 'Bunning incluye empresas y otras instituciones entre los entornos relacionados con esta carta.', source: bunningHierophant },
    { id: 'hierophant-intermediate-3', prompt: 'Una estudiante pregunta por qué una clase no admite ideas nuevas; el Hierofante sale como obstáculo. ¿Qué revisar?', choices: [
      { label: 'Si las convenciones del grupo están dificultando la innovación', correct: true },
      { label: 'Si conviene eliminar toda colaboración y trabajo compartido', correct: false },
      { label: 'Si una figura docente debería tomar cada decisión por el grupo', correct: false },
    ], explanation: 'Como obstáculo, puede reflejar presión por ajustarse a normas; la posición invita a examinar su impacto específico.', source: bunningHierophant },
    { id: 'hierophant-intermediate-4', prompt: 'Preguntas cómo integrarte a una asociación vecinal; aparece en «recurso». ¿Qué puede ayudarte?', choices: [
      { label: 'Mantener distancia para no tener que aprender procedimientos comunes', correct: false },
      { label: 'Cambiar el reglamento antes de conocer cómo trabaja la asociación', correct: false },
      { label: 'Aprender las prácticas del grupo y participar en una tarea compartida', correct: true },
    ], explanation: 'La carta puede señalar aprendizaje, afiliación y trabajo dentro de un grupo con roles y normas.', source: bunningHierophant },
    { id: 'hierophant-intermediate-5', prompt: 'En «lo que conviene cuestionar» para elegir una especialidad aparece el Hierofante. ¿Qué pregunta ayuda?', choices: [
      { label: '¿Esta ruta responde a mis valores o solo a expectativas ajenas?', correct: true },
      { label: '¿Qué opción garantiza reconocimiento por parte de la institución?', correct: false },
      { label: '¿Cómo puedo evitar que otras personas conozcan mi decisión?', correct: false },
    ], explanation: 'La tradición puede ofrecer dirección, pero Bunning también recuerda que a veces conviene confiar en el propio criterio.', source: bunningHierophant },
  ],
}
