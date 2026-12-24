import type { Lesson } from '../../types'
import { bunningFool } from './sources'

export const foolIntermediateLesson: Lesson = {
  id: 'fool-intermediate',
  cardId: 'fool',
  level: 2,
  difficulty: 'intermediate',
  eyebrow: 'Nivel 2 · Intermedio',
  title: 'Sitúa su mensaje.',
  intro: 'Aplica la idea del comienzo a una pregunta y a la posición que ocupa la carta.',
  estimatedMinutes: 4,
  completionTitle: 'El contexto cambia la lectura.',
  completionCopy: 'Has aplicado el símbolo a situaciones concretas sin convertirlo en una predicción.',
  questions: [
    {
      id: 'fool-intermediate-1',
      prompt: 'Al preguntar «¿qué energía trae mi nuevo curso?», sale el Loco en la posición de inicio. ¿Qué lectura encaja?',
      choices: [
        { label: 'La enseñanza puede seguir métodos compartidos y metas acordadas por el grupo', correct: false },
        { label: 'El curso probablemente exigirá una disciplina estable y metas definidas', correct: false },
        { label: 'La etapa invita a aprender con curiosidad antes de conocer todo el recorrido', correct: true },
      ],
      explanation: 'En la posición de inicio, el Loco sugiere apertura y aprendizaje. La posición no asegura un desenlace académico.',
      source: bunningFool,
    },
    {
      id: 'fool-intermediate-2',
      prompt: 'En una tirada sobre buscar empleo, el Loco aparece como consejo. ¿Qué acción refleja mejor su sentido?',
      choices: [
        { label: 'Explorar una opción nueva y comprobar sus condiciones antes de comprometerse', correct: true },
        { label: 'Elegir la alternativa de mayor estabilidad aunque no despierte interés', correct: false },
        { label: 'Esperar hasta que cada parte del cambio parezca completamente segura', correct: false },
      ],
      explanation: 'El Loco anima a explorar, mientras el precipicio recuerda que la confianza no sustituye revisar condiciones concretas.',
      source: bunningFool,
    },
    {
      id: 'fool-intermediate-3',
      prompt: 'Una persona pregunta por el tono de una primera cita y el Loco sale en esa posición. ¿Cuál lectura se ajusta mejor?',
      choices: [
        { label: 'Puede haber espontaneidad y descubrimiento; aún falta conocer la compatibilidad', correct: true },
        { label: 'Ambos podrían conversar primero para aclarar qué esperan de este encuentro', correct: false },
        { label: 'La situación puede despertar interés mientras cada persona aclara lo que busca', correct: false },
      ],
      explanation: 'El Loco puede sugerir una experiencia nueva y abierta. La carta no confirma los sentimientos ni la compatibilidad de otra persona.',
      source: bunningFool,
    },
    {
      id: 'fool-intermediate-4',
      prompt: 'En la posición «obstáculo» de una lectura sobre mudarse, aparece el Loco. ¿Qué matiz añade esa posición?',
      choices: [
        { label: 'La búsqueda de orientación convencional podría retrasar el ritmo del cambio', correct: false },
        { label: 'La seguridad económica puede ser el aspecto que más pese en la decisión', correct: false },
        { label: 'El impulso por partir puede adelantarse a revisar recursos y consecuencias', correct: true },
      ],
      explanation: 'Como obstáculo, el impulso por empezar puede volverse falta de preparación. La posición matiza el símbolo, no prohíbe mudarse.',
      source: bunningFool,
    },
    {
      id: 'fool-intermediate-5',
      prompt: 'Preguntas qué te ayudaría a iniciar un proyecto creativo; el Loco aparece como recurso. ¿Qué respuesta conserva su sentido?',
      choices: [
        { label: 'Partir de una técnica conocida y ajustar el proyecto a metas concretas', correct: false },
        { label: 'Explorar ideas con curiosidad y aprender de cada intento de la primera versión', correct: true },
        { label: 'Aclarar la meta y elegir el enfoque creativo que mejor responda a sus necesidades', correct: false },
      ],
      explanation: 'En una posición de recurso, curiosidad y voluntad de probar pueden ayudar; apertura también puede convivir con retroalimentación.',
      source: bunningFool,
    },
  ],
}
