import type { Lesson } from '../../types'
import { bunningHighPriestess, waitePartTwo } from './sources'

export const highPriestessBasicLesson: Lesson = {
  id: 'high-priestess-basic', cardId: 'high-priestess', level: 1, difficulty: 'basic',
  eyebrow: 'Nivel 1 · Básico', title: 'Mira lo que permanece velado.',
  intro: 'Relaciona los signos de la Sacerdotisa con intuición, reserva y potencial.', estimatedMinutes: 3,
  completionTitle: 'Reconoces su invitación al silencio.',
  completionCopy: 'Lees sus símbolos como una invitación a observar, no como una promesa sobre el futuro.',
  questions: [
    { id: 'high-priestess-basic-1', prompt: 'La Sacerdotisa sostiene un rollo parcialmente cubierto. ¿Qué lectura aprovecha mejor ese detalle?', choices: [
      { label: 'Hay información expresada y otra parte que aún permanece implícita', correct: true },
      { label: 'Una enseñanza ya está completa y solo falta comunicarla al grupo', correct: false },
      { label: 'Las reglas visibles ofrecen una pauta suficiente para decidir', correct: false },
    ], explanation: 'Waite observa que el rollo está parcialmente cubierto: algunos aspectos se dicen y otros quedan sugeridos.', source: waitePartTwo },
    { id: 'high-priestess-basic-2', prompt: 'Sentada entre una columna clara y otra oscura, ¿qué idea visual se destaca?', choices: [
      { label: 'Un mandato que separa con claridad a quienes obedecen de quienes no', correct: false },
      { label: 'Un umbral que mantiene presentes fuerzas o perspectivas diferentes', correct: true },
      { label: 'Una alianza que convierte toda diferencia en una misma respuesta', correct: false },
    ], explanation: 'Waite describe las dos columnas del templo; la imagen puede leerse como un espacio de umbral entre polos.', source: waitePartTwo },
    { id: 'high-priestess-basic-3', prompt: 'El velo detrás de la figura oculta parte del espacio. ¿Qué sentido simbólico resulta más pertinente?', choices: [
      { label: 'Un límite entre lo que se ve ahora y lo que aún no se comprende', correct: true },
      { label: 'Una barrera que indica que ninguna pregunta puede ser respondida', correct: false },
      { label: 'Una cortina que anuncia que el asunto ya quedó resuelto', correct: false },
    ], explanation: 'La descripción de Bunning vincula el velo con el paisaje interior y con mirar más allá de la superficie.', source: bunningHighPriestess },
    { id: 'high-priestess-basic-4', prompt: '¿Qué interpretación se ajusta mejor a la Sacerdotisa en una lectura contemporánea?', choices: [
      { label: 'Impulsar una decisión visible antes de escuchar otras señales', correct: false },
      { label: 'Esperar una confirmación externa que elimine toda incertidumbre', correct: false },
      { label: 'Atender la intuición y dejar espacio para que aparezca información', correct: true },
    ], explanation: 'Bunning asocia la carta con intuición, receptividad y espera; no implica que la incertidumbre desaparezca.', source: bunningHighPriestess },
    { id: 'high-priestess-basic-5', prompt: 'La Sacerdotisa aparece ante un potencial todavía sin desarrollar. ¿Qué actitud sugiere?', choices: [
      { label: 'Permitir que una posibilidad madure mientras se observa con atención', correct: true },
      { label: 'Convertir cada posibilidad en una obligación inmediata', correct: false },
      { label: 'Descartar lo que todavía no puede demostrarse por completo', correct: false },
    ], explanation: 'Entre sus asociaciones, Bunning incluye potencial y permitir que algo se desarrolle antes de intervenir.', source: bunningHighPriestess },
  ],
}
