import type { ExerciseFormat, TemporalPosition } from './types'

type ReversedScene = { context: string; question: string; format: ExerciseFormat }

export const reversedSingleScenes: readonly ReversedScene[] = [
  { context: 'Una biblioteca revisa su proyecto de catalogación: hay tareas abiertas en varias mesas.', question: '¿Qué orientación ofrece la carta para el proyecto?', format: 'direct' },
  { context: 'Mateo considera una oferta de trabajo nocturno y quiere entender qué implicaría aceptarla.', question: '¿Qué consejo darías a Mateo según la carta?', format: 'consultation' },
  { context: 'Irene y su compañero de piso quieren hablar del uso de la cocina tras un desacuerdo.', question: '¿Qué paso sugiere la carta antes de conversar?', format: 'decision' },
  { context: 'Julián aprende a bordar y se atasca siempre en la misma puntada.', question: '¿Qué mensaje de la carta transmitirías a Julián?', format: 'reader' },
  { context: 'Nadia revisa una audición que no salió como esperaba.', question: '¿Qué orientación ofrece la carta para el próximo intento?', format: 'direct' },
]

export const reversedTemporalScenes: Record<TemporalPosition, readonly ReversedScene[]> = {
  past: [
    { context: 'Amalia prepara una exposición y recuerda un desacuerdo con quien diseñó el montaje anterior.', question: '¿Cómo ayuda aquel desacuerdo a entender el montaje actual?', format: 'direct' },
    { context: 'Un club de lectura revisa cómo eligió su primera sede antes de buscar otra.', question: '¿Qué dirías al club sobre la elección anterior?', format: 'consultation' },
    { context: 'Bruno quiere cambiar su rutina de sueño y recuerda los turnos que la originaron.', question: '¿Qué debería considerar Bruno sobre esos turnos?', format: 'decision' },
    { context: 'Un grupo de vecinos revisa cómo organizó una colecta que costó sostener.', question: '¿Qué mensaje transmitirías sobre la colecta anterior?', format: 'reader' },
    { context: 'Inés compara dos talleres de cerámica y recuerda su primera clase.', question: '¿Cómo influye aquella experiencia en la elección de Inés?', format: 'direct' },
  ],
  present: [
    { context: 'Dos primas necesitan repartir esta semana las tareas de una celebración.', question: '¿Cómo se relaciona lo vivido con el reparto actual?', format: 'direct' },
    { context: 'Una asociación prepara una excursión y hoy discute los gastos.', question: '¿Qué dirías a la asociación sobre el momento actual?', format: 'consultation' },
    { context: 'Tomás ensaya para un coro y hoy siente cansancio de voz.', question: '¿Qué debería valorar Tomás antes de ensayar?', format: 'decision' },
    { context: 'Beatriz está poniendo límites a las horas que dedica a un voluntariado.', question: '¿Qué mensaje transmitirías a Beatriz sobre esos límites?', format: 'reader' },
    { context: 'Un grupo retoma un mural y hoy decide cómo repartir el trabajo.', question: '¿Cómo se relaciona el intento anterior con el reparto actual?', format: 'direct' },
  ],
  'possible-future': [
    { context: 'Álvaro terminó un curso de cocina y considera aprender panadería.', question: '¿Qué posibilidad puede explorar Álvaro después del curso?', format: 'direct' },
    { context: 'Dos músicos quieren hablar de una diferencia de criterio que aún evitan.', question: '¿Qué dirías a los músicos sobre el próximo paso posible?', format: 'consultation' },
    { context: 'Una comunidad prepara un nuevo acuerdo para usar su salón compartido.', question: '¿Qué debería considerar la comunidad sobre el próximo acuerdo?', format: 'decision' },
    { context: 'Una compañía recupera vestuario de su primera obra.', question: '¿Qué mensaje transmitirías sobre la próxima puesta en escena?', format: 'reader' },
    { context: 'Nadia quiere presentarse a otra audición después de un rechazo.', question: '¿Qué posibilidad tiene sentido explorar en el próximo intento?', format: 'direct' },
  ],
}
