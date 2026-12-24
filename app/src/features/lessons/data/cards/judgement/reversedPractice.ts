import type { ReversedPracticeProfile } from '../../types'

export const reversedPractice: ReversedPracticeProfile = {
  past: "se dejó una decisión pendiente por autocrítica",
  present: "la revisión del pasado oscila entre culpa y evitación",
  future: "reconocer lo aprendido podría facilitar una respuesta",
  answers: [
    { label: "Revisar lo aprendido y tomar una decisión pendiente del proyecto", rationale: "La revisión útil no convierte el pasado en condena." },
    { label: "Valorar la oferta sin juzgarse solo por decisiones anteriores", rationale: "La autocrítica puede bloquear una respuesta nueva." },
    { label: "Reconocer la propia parte en el desacuerdo y responder sin castigarse", rationale: "La revisión permite hacerse responsable sin culpabilizarse." },
    { label: "Identificar el error aprendido y decidir qué practicar ahora", rationale: "El juicio del pasado sirve si orienta una respuesta." },
    { label: "Revisar lo aprendido del intento antes de decidir si repetirlo", rationale: "Reconocer la experiencia evita quedar inmóvil ante ella." },
  ],
}
