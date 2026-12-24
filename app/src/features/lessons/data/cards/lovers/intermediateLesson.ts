import type { Lesson } from '../../types'
import { bunningLovers } from './sources'

export const loversIntermediateLesson: Lesson = {
  id: 'lovers-intermediate', cardId: 'lovers', level: 2, difficulty: 'intermediate', eyebrow: 'Nivel 2 · Intermedio', title: 'Aplica el vínculo a la pregunta.', intro: 'Distingue entre relación, elección y la posición que ocupa la carta.', estimatedMinutes: 4,
  completionTitle: 'El contexto cambia el énfasis.', completionCopy: 'Has evitado reducir la carta a una promesa romántica.',
  questions: [
    { id: 'lovers-intermediate-1', prompt: 'Preguntas qué conversar con tu pareja antes de mudarse; Los Enamorados salen como consejo. ¿Qué respuesta encaja?', choices: [
      { label: 'Hablar de expectativas y decidir desde valores compartidos', correct: true },
      { label: 'Suponer que el vínculo resolverá las diferencias prácticas', correct: false },
      { label: 'Dejar que familiares elijan la opción más adecuada', correct: false },
    ], explanation: 'Como consejo, la carta puede invitar a reconocer el vínculo y tomar una decisión consciente sobre valores y expectativas.', source: bunningLovers },
    { id: 'lovers-intermediate-2', prompt: 'En «recurso» para colaborar en un proyecto aparece Los Enamorados. ¿Qué puede aportar?', choices: [
      { label: 'Una pauta para mantener el trabajo separado del resto del equipo', correct: false },
      { label: 'La capacidad de crear acuerdos y conectar perspectivas distintas', correct: true },
      { label: 'La garantía de que todo el grupo tendrá las mismas prioridades', correct: false },
    ], explanation: 'Bunning amplía la carta a relaciones entre ideas y grupos, además de los vínculos personales.', source: bunningLovers },
    { id: 'lovers-intermediate-3', prompt: 'Al preguntar por qué cuesta elegir una oferta laboral, la carta aparece en «obstáculo». ¿Qué posibilidad revisar?', choices: [
      { label: 'Las opciones parecen iguales y no requieren una comparación', correct: false },
      { label: 'La decisión depende solo de conocer la opinión de otras personas', correct: false },
      { label: 'Puede haber tensión entre tus valores y lo que cada oferta propone', correct: true },
    ], explanation: 'Como obstáculo, puede poner de relieve la dificultad de aclarar valores o decidir entre caminos que atraen de distinta manera.', source: bunningLovers },
    { id: 'lovers-intermediate-4', prompt: 'En una pregunta sobre una amistad, sale Los Enamorados en «situación actual». ¿Qué lectura evita asumir romance?', choices: [
      { label: 'Puede reflejar cercanía, afinidad o una conexión importante', correct: true },
      { label: 'La amistad necesariamente se convertirá en pareja', correct: false },
      { label: 'Una de las personas ya ha decidido terminar el vínculo', correct: false },
    ], explanation: 'La carta puede referirse a conexiones significativas de muchos tipos; la pregunta delimita el sentido pertinente.', source: bunningLovers },
    { id: 'lovers-intermediate-5', prompt: 'Preguntas cómo elegir entre aceptar un ascenso o mantener tu rol actual; la carta aparece en «criterio». ¿Qué ayuda más?', choices: [
      { label: 'Elegir el puesto que tenga el título más reconocido', correct: false },
      { label: 'Comparar cada alternativa con lo que valoras y quieres sostener', correct: true },
      { label: 'Esperar a que el equipo determine qué opción te conviene', correct: false },
    ], explanation: 'En esta posición, Los Enamorados orientan a aclarar creencias y estándares propios antes de elegir.', source: bunningLovers },
  ],
}
