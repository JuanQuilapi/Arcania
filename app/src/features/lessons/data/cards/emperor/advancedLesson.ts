import type { Lesson } from '../../types'
import { bunningEmperor } from './sources'

export const emperorAdvancedLesson: Lesson = {
  id: 'emperor-advanced', cardId: 'emperor', level: 3, difficulty: 'advanced', eyebrow: 'Nivel 3 · Avanzado', title: 'Evalúa estructura y poder.', intro: 'Combina posiciones y cartas acompañantes para distinguir apoyo, rigidez y responsabilidad.', estimatedMinutes: 4,
  completionTitle: 'La autoridad se lee en contexto.', completionCopy: 'Has ponderado la utilidad y el costo de las reglas sin asumir un resultado.',
  questions: [
    { id: 'emperor-advanced-1', prompt: 'En una consulta sobre crear una organización, el Emperador sale en «base» y la Emperatriz en «potencial». ¿Qué lectura integra la tensión?', choices: [
      { label: 'Una estructura clara puede dar soporte al crecimiento y la creatividad', correct: true },
      { label: 'La creatividad debe mantenerse al margen hasta que el sistema madure', correct: false },
      { label: 'El proyecto prosperará si se evita definir roles o responsabilidades', correct: false },
    ], explanation: 'Bunning presenta estructura en el Emperador y cuidado abundante en la Emperatriz; la pareja puede equilibrar forma y desarrollo.', source: bunningEmperor },
    { id: 'emperor-advanced-2', prompt: 'Preguntas por un cambio de política interna; el Emperador aparece en «riesgo» y el Hierofante en «contexto». ¿Qué síntesis resulta más completa?', choices: [
      { label: 'Puede haber costumbres institucionales que dificulten una reforma', correct: true },
      { label: 'La dirección formal ya habrá resuelto el desacuerdo entre áreas', correct: false },
      { label: 'Conviene retirar las reglas para que cada equipo se organice solo', correct: false },
    ], explanation: 'Emperador y Hierofante pueden reforzar jerarquías y normas; el contexto ayuda a ver si aportan coordinación o limitan el cambio.', source: bunningEmperor },
    { id: 'emperor-advanced-3', prompt: 'Al preguntar cómo liderar un proyecto, aparecen el Emperador en «fortaleza» y la Torre en «punto ciego». ¿Qué lectura conserva ambos matices?', choices: [
      { label: 'Una estructura sólida evitará que cualquier dificultad altere el plan', correct: false },
      { label: 'El proyecto necesita abandonar sus objetivos antes de continuar', correct: false },
      { label: 'La dirección firme ayuda, pero conviene revisar supuestos frágiles', correct: true },
    ], explanation: 'El Emperador aporta estructura; la Torre puede cuestionar bases inestables. La combinación recomienda revisar, no pronostica una crisis.', source: bunningEmperor },
    { id: 'emperor-advanced-4', prompt: 'La Justicia está en «criterio» y el Emperador en «acción» para una disputa laboral. ¿Qué síntesis es más equilibrada?', choices: [
      { label: 'Aplicar una decisión consistente con normas y revisar cómo afecta a cada parte', correct: true },
      { label: 'Hacer cumplir la política sin considerar las circunstancias del caso', correct: false },
      { label: 'Posponer la decisión para evitar tomar una posición institucional', correct: false },
    ], explanation: 'La Justicia pone atención en equidad y responsabilidad; el Emperador puede representar la aplicación de reglas y autoridad.', source: bunningEmperor },
    { id: 'emperor-advanced-5', prompt: 'Una persona pregunta si su propuesta será aprobada; el Emperador sale en «tu papel» y el Seis de Bastos en «posible desarrollo». ¿Qué conclusión es prudente?', choices: [
      { label: 'El reconocimiento llegará si la propuesta se presenta con autoridad', correct: false },
      { label: 'Puedes organizar una propuesta sólida, aunque la aprobación depende de otras personas', correct: true },
      { label: 'La figura de autoridad ya ha decidido apoyar la propuesta', correct: false },
    ], explanation: 'El Emperador puede sugerir organización y responsabilidad; el Seis de Bastos apunta a reconocimiento posible, no a una decisión confirmada.', source: bunningEmperor },
  ],
}
