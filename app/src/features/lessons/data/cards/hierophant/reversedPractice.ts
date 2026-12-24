import type { ReversedPracticeProfile } from '../../types'

export const reversedPractice: ReversedPracticeProfile = {
  past: "se siguió una pauta sin comprender su propósito",
  present: "las reglas heredadas chocan con la experiencia propia",
  future: "examinar la enseñanza podría permitir elegir qué conservar",
  answers: [
    { label: "Preguntar qué propósito cumple la norma antes de aplicarla al proyecto", rationale: "La tradición necesita comprenderse, no repetirse por costumbre." },
    { label: "Consultar qué formación exige la oferta y por qué", rationale: "La orientación externa resulta útil cuando se entiende su sentido." },
    { label: "Distinguir una costumbre compartida de una obligación real en la discusión", rationale: "Una norma asumida puede generar desacuerdo si nunca se conversa." },
    { label: "Buscar una guía y preguntar por qué recomienda ese método", rationale: "La enseñanza se aprovecha mejor cuando se comprende." },
    { label: "Revisar qué consejo se siguió por inercia y qué parte fue útil", rationale: "La experiencia permite revisar una enseñanza sin desecharla entera." },
  ],
}
