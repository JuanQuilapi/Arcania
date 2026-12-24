import type { ReversedPracticeProfile } from '../../types'

export const reversedPractice: ReversedPracticeProfile = {
  past: "se ignoró lo logrado porque quedaban detalles pendientes",
  present: "el cierre se aplaza al exigir una etapa perfecta",
  future: "reconocer las partes completas podría facilitar un cierre",
  answers: [
    { label: "Hacer una lista de lo terminado y de lo que realmente falta cerrar", rationale: "La integración requiere reconocer lo logrado." },
    { label: "Revisar si la etapa actual puede cerrarse antes de aceptar la oferta", rationale: "Un cierre incompleto no exige perfección para ser reconocido." },
    { label: "Reconocer los acuerdos alcanzados y delimitar lo que sigue pendiente", rationale: "La integración distingue lo resuelto de lo aún abierto." },
    { label: "Comprobar qué parte del ejercicio ya está integrada antes de repetir todo", rationale: "El cierre se apoya en reconocer avances reales." },
    { label: "Dar por terminadas las partes logradas y revisar solo lo pendiente", rationale: "Exigir un resultado perfecto puede retrasar el cierre." },
  ],
}
