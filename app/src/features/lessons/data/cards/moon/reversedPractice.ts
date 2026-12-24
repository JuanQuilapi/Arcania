import type { ReversedPracticeProfile } from '../../types'

export const reversedPractice: ReversedPracticeProfile = {
  past: "se confundió una preocupación con un hecho confirmado",
  present: "la incertidumbre amplifica señales ambiguas",
  future: "comprobar una duda concreta podría aclarar el panorama",
  answers: [
    { label: "Distinguir los datos del proyecto de las dudas que aún no se han comprobado", rationale: "La incertidumbre no convierte el temor en evidencia." },
    { label: "Preguntar por una condición ambigua de la oferta antes de decidir", rationale: "La claridad crece al comprobar lo desconocido." },
    { label: "Preguntar qué quiso decir la otra persona en vez de asumir una intención", rationale: "Una señal ambigua puede amplificar el temor." },
    { label: "Observar cuándo aparece la confusión y comprobar un paso concreto", rationale: "La percepción se aclara al contrastarla con la práctica." },
    { label: "Separar lo que se teme del resultado que realmente se observó", rationale: "El miedo puede distorsionar la lectura del intento." },
  ],
}
