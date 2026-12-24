import type { ReversedPracticeProfile } from '../../types'

export const reversedPractice: ReversedPracticeProfile = {
  past: "se buscó una respuesta en aislamiento",
  present: "la reflexión se atasca entre el ruido y la retirada",
  future: "pedir una orientación concreta podría enriquecer la pausa",
  answers: [
    { label: "Reservar un momento para pensar y luego contrastar el plan con alguien", rationale: "La reflexión útil no requiere aislarse indefinidamente." },
    { label: "Tomar distancia de la oferta y buscar una opinión informada", rationale: "La pausa ayuda si aclara la decisión en vez de aplazarla." },
    { label: "Explicar la necesidad de espacio y acordar cuándo retomar la conversación", rationale: "Retirarse sin comunicarlo puede convertir la reflexión en aislamiento." },
    { label: "Identificar una duda precisa y consultar a alguien con experiencia", rationale: "La búsqueda interior puede necesitar una guía externa." },
    { label: "Revisar a solas lo aprendido y pedir ayuda donde persiste la duda", rationale: "Reflexionar no implica resolverlo todo sin apoyo." },
  ],
}
