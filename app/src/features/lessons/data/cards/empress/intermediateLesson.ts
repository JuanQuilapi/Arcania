import type { Lesson } from '../../types'
import { bunningEmpress } from './sources'

export const empressIntermediateLesson: Lesson = {
  id: 'empress-intermediate', cardId: 'empress', level: 2, difficulty: 'intermediate', eyebrow: 'Nivel 2 · Intermedio',
  title: 'Lleva el cuidado a una situación.', intro: 'Aplica creatividad, atención y sustento a preguntas concretas y posiciones distintas.', estimatedMinutes: 4,
  completionTitle: 'El cuidado adquiere una forma práctica.', completionCopy: 'Has conectado el símbolo con acciones posibles sin prometer un desenlace.',
  questions: [
    { id: 'empress-intermediate-1', prompt: 'Preguntas cómo avanzar con un proyecto de huerto comunitario; la Emperatriz sale como consejo. ¿Qué respuesta encaja?', choices: [
      { label: 'Crear condiciones para que el proyecto crezca con participación y cuidado', correct: true },
      { label: 'Esperar a que el proyecto atraiga apoyo sin cambiar nada del plan', correct: false },
      { label: 'Definir reglas más rígidas antes de conocer las necesidades del grupo', correct: false },
    ], explanation: 'Como consejo, la Emperatriz favorece nutrir la iniciativa, atender necesidades y relacionarse con la naturaleza.', source: bunningEmpress },
    { id: 'empress-intermediate-2', prompt: 'En «recurso disponible» para preparar una exposición artística aparece la Emperatriz. ¿Qué recurso puede destacar?', choices: [
      { label: 'La capacidad de imponer una línea estética uniforme al equipo', correct: false },
      { label: 'La imaginación y la sensibilidad para desarrollar el trabajo', correct: true },
      { label: 'La habilidad de retirarse de las conversaciones sobre la obra', correct: false },
    ], explanation: 'La Emperatriz se vincula con creatividad, belleza y disfrute sensorial; como recurso, puede apuntar a cultivar esas capacidades.', source: bunningEmpress },
    { id: 'empress-intermediate-3', prompt: 'Una persona pregunta por qué una idea no madura; la Emperatriz sale en «obstáculo». ¿Qué posibilidad vale la pena revisar?', choices: [
      { label: 'El proceso puede necesitar más atención, tiempo o condiciones favorables', correct: true },
      { label: 'La idea debe abandonarse porque todavía no produce un beneficio claro', correct: false },
      { label: 'La solución consiste en trabajar sin descanso hasta obtener un resultado', correct: false },
    ], explanation: 'En obstáculo, puede faltar nutrición, paciencia o conexión con el proceso; la carta no demuestra que la idea vaya a prosperar.', source: bunningEmpress },
    { id: 'empress-intermediate-4', prompt: 'Preguntas cómo mejorar el ambiente en casa; aparece en «lo que puedes aportar». ¿Qué acción es más afín?', choices: [
      { label: 'Acordar un calendario estricto para que nadie modifique la rutina', correct: false },
      { label: 'Esperar a que las demás personas expresen primero cada necesidad', correct: false },
      { label: 'Ofrecer atención y buscar formas cotidianas de hacer el espacio acogedor', correct: true },
    ], explanation: 'En esa posición, la Emperatriz puede orientar a ofrecer cuidado, calidez y disfrute compartido.', source: bunningEmpress },
    { id: 'empress-intermediate-5', prompt: 'En «situación actual» para una relación de amistad sale la Emperatriz. ¿Qué lectura evita reducirla a una sola idea?', choices: [
      { label: 'Puede haber afecto y apoyo que se expresan en gestos concretos', correct: true },
      { label: 'La relación necesariamente se convertirá en una pareja romántica', correct: false },
      { label: 'Una persona tiene que asumir toda la responsabilidad del vínculo', correct: false },
    ], explanation: 'El cuidado de la Emperatriz puede manifestarse en distintos vínculos; la carta por sí sola no define su forma.', source: bunningEmpress },
  ],
}
