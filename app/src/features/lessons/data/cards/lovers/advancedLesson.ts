import type { Lesson } from '../../types'
import { bunningLovers } from './sources'

export const loversAdvancedLesson: Lesson = {
  id: 'lovers-advanced', cardId: 'lovers', level: 3, difficulty: 'advanced', eyebrow: 'Nivel 3 · Avanzado', title: 'Pondera atracción, valores y contexto.', intro: 'Integra cartas acompañantes y posiciones para leer vínculos y elecciones con matices.', estimatedMinutes: 4,
  completionTitle: 'Una conexión no decide por ti.', completionCopy: 'Has distinguido afinidad, valores y compromiso sin anticipar la respuesta de otra persona.',
  questions: [
    { id: 'lovers-advanced-1', prompt: 'Al decidir si asociarte con una colega, Los Enamorados salen en «motivación» y la Justicia en «criterio». ¿Qué síntesis tiene más fundamento?', choices: [
      { label: 'Reconocer la afinidad y revisar con equidad los acuerdos y responsabilidades', correct: true },
      { label: 'Confiar en la química y dejar los términos para después', correct: false },
      { label: 'Priorizar la formalidad aunque el proyecto no coincida con tus valores', correct: false },
    ], explanation: 'Los Enamorados pueden señalar conexión y elección; la Justicia dirige la atención a equilibrio y responsabilidad en los acuerdos.', source: bunningLovers },
    { id: 'lovers-advanced-2', prompt: 'Preguntas cómo conversar con tu familia sobre una decisión personal; Los Enamorados salen en «tu postura» y el Hierofante en «presión externa». ¿Qué lectura integra ambas?', choices: [
      { label: 'Aceptar la tradición para preservar la armonía de la familia', correct: false },
      { label: 'Aclarar tus valores y reconocer las expectativas del grupo sin confundirlas', correct: true },
      { label: 'Rechazar toda expectativa compartida para sostener tu autonomía', correct: false },
    ], explanation: 'Bunning contrasta creencias personales con convenciones del Hierofante; la pareja permite ver la tensión sin dictar una decisión.', source: bunningLovers },
    { id: 'lovers-advanced-3', prompt: 'Una consulta pregunta por una relación reciente; aparecen Los Enamorados en «conexión» y el Ermitaño en «necesidad individual». ¿Qué síntesis evita una lectura binaria?', choices: [
      { label: 'El deseo de estar a solas prueba que el vínculo no tiene futuro', correct: false },
      { label: 'La conexión exige que ambas personas compartan cada actividad', correct: false },
      { label: 'Puede haber interés mutuo y, a la vez, necesidad de tiempo personal', correct: true },
    ], explanation: 'Los Enamorados pueden señalar unión y el Ermitaño introspección; las posiciones permiten reconocer ambas necesidades.', source: bunningLovers },
    { id: 'lovers-advanced-4', prompt: 'En una decisión sobre aceptar un encargo, salen Los Enamorados en «valor central» y el Diablo en «tentación». ¿Qué lectura ayuda a deliberar?', choices: [
      { label: 'Elegir lo que resulte más atractivo sin considerar el costo', correct: false },
      { label: 'Examinar si el atractivo del encargo entra en conflicto con tus valores', correct: true },
      { label: 'Descartar la propuesta porque la carta acompañante prueba un riesgo', correct: false },
    ], explanation: 'Los Enamorados pueden mostrar una encrucijada de valores; la carta acompañante invita a examinar apego o tentación sin dictar el desenlace.', source: bunningLovers },
    { id: 'lovers-advanced-5', prompt: 'Preguntas si una persona elegirá iniciar una relación; Los Enamorados aparecen en «tu parte» y el Dos de Copas en «posibilidad». ¿Qué conclusión es más responsable?', choices: [
      { label: 'Puedes expresar con claridad lo que buscas, sin afirmar qué elegirá la otra persona', correct: true },
      { label: 'La combinación confirma que ambas personas desean iniciar una relación', correct: false },
      { label: 'Conviene esperar a que la otra persona tome toda la iniciativa', correct: false },
    ], explanation: 'Las cartas pueden describir conexión y tu propia participación, pero no verifican sentimientos ni decisiones ajenas.', source: bunningLovers },
  ],
}
