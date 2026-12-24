import type { Lesson } from '../../types'
import { bunningEmpress } from './sources'

export const empressAdvancedLesson: Lesson = {
  id: 'empress-advanced', cardId: 'empress', level: 3, difficulty: 'advanced', eyebrow: 'Nivel 3 · Avanzado',
  title: 'Distingue cuidado, control y crecimiento.', intro: 'Contrasta cartas cercanas y posiciones para leer la abundancia con límites y contexto.', estimatedMinutes: 4,
  completionTitle: 'La generosidad también considera el contexto.', completionCopy: 'Has integrado cuidado y circunstancias sin convertirlos en promesa.',
  questions: [
    { id: 'empress-advanced-1', prompt: 'En una pregunta sobre iniciar un taller, la Emperatriz sale en «recurso» y el Emperador en «lo que falta». ¿Qué lectura integra mejor la pareja?', choices: [
      { label: 'La idea creativa puede beneficiarse de un plan, límites y recursos definidos', correct: true },
      { label: 'La estructura formal debe reemplazar la exploración creativa del grupo', correct: false },
      { label: 'El proyecto crecerá si se deja que cada aspecto avance espontáneamente', correct: false },
    ], explanation: 'Bunning contrasta la abundancia fluida de la Emperatriz con orden y regulación del Emperador; la pareja pide equilibrar creación y estructura.', source: bunningEmpress },
    { id: 'empress-advanced-2', prompt: 'Preguntas cómo cuidar un vínculo sin agotarte; aparecen la Emperatriz como consejo y el Cuatro de Oros en «riesgo». ¿Qué síntesis es más sensata?', choices: [
      { label: 'Dar apoyo con generosidad, atendiendo también a tus límites y recursos', correct: true },
      { label: 'Retener el afecto hasta que la otra persona muestre más compromiso', correct: false },
      { label: 'Hacerte cargo de las necesidades del vínculo para evitar tensiones', correct: false },
    ], explanation: 'La Emperatriz sugiere cuidado y apertura; Bunning asocia el Cuatro de Oros con posesividad, que invita a no confundir dar con control.', source: bunningEmpress },
    { id: 'empress-advanced-3', prompt: 'Para una decisión de carrera, salen la Emperatriz en «interés» y el Ocho de Pentáculos en «próximo paso». ¿Qué respuesta combina ambos sentidos?', choices: [
      { label: 'Elegir el camino con mayor prestigio antes de revisar qué tareas disfrutas', correct: false },
      { label: 'Explorar qué te inspira y convertirlo en práctica constante y concreta', correct: true },
      { label: 'Esperar a que aparezca una oportunidad que no requiera preparación', correct: false },
    ], explanation: 'La Emperatriz puede hablar de creatividad y disfrute; el Ocho de Pentáculos pone el acento en práctica y aprendizaje.', source: bunningEmpress },
    { id: 'empress-advanced-4', prompt: 'Preguntas si un emprendimiento alcanzará cierta ganancia; la Emperatriz sale en «lo que depende de ti» y el Diez de Oros como contexto. ¿Qué conclusión es cuidadosa?', choices: [
      { label: 'La abundancia está asegurada si la propuesta resulta atractiva', correct: false },
      { label: 'El contexto familiar hará innecesario revisar costos y demanda', correct: false },
      { label: 'Puedes cultivar una oferta valiosa y evaluar con realismo sus condiciones', correct: true },
    ], explanation: 'Las cartas permiten pensar en cuidado, valor material y contexto, pero no garantizan ingresos ni sustituyen una evaluación práctica.', source: bunningEmpress },
    { id: 'empress-advanced-5', prompt: 'En «dinámica actual» sale la Emperatriz junto al Cuatro de Espadas. ¿Qué matiz merece atención?', choices: [
      { label: 'El cuidado puede expresarse también mediante descanso y recuperación', correct: true },
      { label: 'La pausa indica falta de afecto y necesidad de terminar el vínculo', correct: false },
      { label: 'La abundancia debe mantenerse activa para que no se pierda', correct: false },
    ], explanation: 'La Emperatriz valora nutrir la vida y el Cuatro de Espadas sugiere descanso; juntas permiten leer el reposo como parte del cuidado.', source: bunningEmpress },
  ],
}
