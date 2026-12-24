import type { ReversedPracticeProfile } from '../../types'

export const reversedPractice: ReversedPracticeProfile = {
  past: "se aplicó un criterio sin considerar todos los hechos",
  present: "la evaluación depende de información incompleta",
  future: "revisar los criterios podría recuperar una medida justa",
  answers: [
    { label: "Revisar si el criterio de reparto se aplica igual a todas las tareas", rationale: "La medida justa exige atender hechos y contexto." },
    { label: "Pedir condiciones por escrito antes de valorar la oferta", rationale: "Una decisión equilibrada necesita información comparable." },
    { label: "Separar los hechos de las suposiciones antes de asignar responsabilidades", rationale: "La evaluación pierde equilibrio si se juzga con datos incompletos." },
    { label: "Revisar el error con el mismo criterio usado para los aciertos", rationale: "La medida justa evita una autocrítica desproporcionada." },
    { label: "Comprobar qué parte del resultado dependió de cada decisión", rationale: "La responsabilidad se valora mejor con hechos." },
  ],
}
