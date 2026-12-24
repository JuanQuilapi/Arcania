import type { Lesson } from '../../types'
import { bunningHierophant } from './sources'

export const hierophantAdvancedLesson: Lesson = {
  id: 'hierophant-advanced', cardId: 'hierophant', level: 3, difficulty: 'advanced', eyebrow: 'Nivel 3 · Avanzado', title: 'Contrasta pertenencia y criterio propio.', intro: 'Pondera la enseñanza formal, las creencias personales y las posiciones de la tirada.', estimatedMinutes: 4,
  completionTitle: 'La pertenencia no elimina el discernimiento.', completionCopy: 'Has integrado apoyo comunitario y elección personal.',
  questions: [
    { id: 'hierophant-advanced-1', prompt: 'Preguntas cómo resolver una diferencia ética; el Hierofante aparece en «marco» y Los Enamorados en «decisión». ¿Qué lectura integra ambas cartas?', choices: [
      { label: 'Considerar las normas del grupo y decidir según tus valores examinados', correct: true },
      { label: 'Seguir la costumbre para evitar tener que tomar una postura propia', correct: false },
      { label: 'Ignorar el marco compartido y elegir lo que resulte más cómodo', correct: false },
    ], explanation: 'Bunning vincula al Hierofante con creencias compartidas y a Los Enamorados con elecciones de valores; ambas dimensiones pueden entrar en tensión.', source: bunningHierophant },
    { id: 'hierophant-advanced-2', prompt: 'En una pregunta sobre empezar un posgrado, aparecen el Hierofante en «recurso» y el Loco en «deseo». ¿Qué síntesis evita forzar la respuesta?', choices: [
      { label: 'El deseo de experimentar demuestra que cualquier programa sería restrictivo', correct: false },
      { label: 'La formación formal puede dar estructura, mientras exploras qué nueva ruta te atrae', correct: true },
      { label: 'La institución ya define la dirección que deberías seguir', correct: false },
    ], explanation: 'La carta puede señalar estudios estructurados; el Loco, una apertura a lo nuevo. El contexto ayuda a ponderar ambas motivaciones.', source: bunningHierophant },
    { id: 'hierophant-advanced-3', prompt: 'Preguntas cómo renovar una asociación; salen el Hierofante en «lo que se conserva» y el Dos de Bastos en «lo que se prueba». ¿Qué lectura resulta más rica?', choices: [
      { label: 'Sustituir todas las tradiciones antes de consultar a las personas integrantes', correct: false },
      { label: 'Evitar cambios para proteger la continuidad de la asociación', correct: false },
      { label: 'Mantener prácticas que sostienen la identidad del grupo y ensayar una iniciativa nueva', correct: true },
    ], explanation: 'El Hierofante puede representar convenciones compartidas y el Dos de Bastos una dirección pionera; pueden coexistir con revisión.', source: bunningHierophant },
    { id: 'hierophant-advanced-4', prompt: 'El Hierofante sale en «fortaleza» y el Siete de Espadas en «riesgo» al preguntar por un equipo. ¿Qué matiz conviene considerar?', choices: [
      { label: 'Los acuerdos compartidos pueden ayudar, pero conviene atender conductas poco transparentes', correct: true },
      { label: 'Las reglas del equipo garantizan que toda comunicación sea honesta', correct: false },
      { label: 'La lectura confirma una falta deliberada que debe denunciarse de inmediato', correct: false },
    ], explanation: 'El Hierofante puede describir acuerdos grupales; el Siete de Espadas puede señalar reserva o estrategia, sin probar una falta concreta.', source: bunningHierophant },
    { id: 'hierophant-advanced-5', prompt: 'Preguntas si una mentora apoyará tu cambio de área; el Hierofante aparece en «tu actitud» y la Estrella en «posible desarrollo». ¿Qué conclusión es prudente?', choices: [
      { label: 'Presentar tus razones con apertura y explorar qué apoyo puede ofrecer la mentora', correct: true },
      { label: 'La mentora aprobará el cambio porque la Estrella anticipa un buen resultado', correct: false },
      { label: 'La tradición profesional hará que la conversación sea innecesaria', correct: false },
    ], explanation: 'El Hierofante puede sugerir aprendizaje o guía, y la Estrella una posibilidad esperanzadora; ninguna carta determina la respuesta ajena.', source: bunningHierophant },
  ],
}
