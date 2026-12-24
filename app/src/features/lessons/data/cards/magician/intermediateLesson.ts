import type { Lesson } from '../../types'
import { bunningMagician } from './sources'

export const magicianIntermediateLesson: Lesson = {
  id: 'magician-intermediate',
  cardId: 'magician',
  level: 2,
  difficulty: 'intermediate',
  eyebrow: 'Nivel 2 · Intermedio',
  title: 'Pon la intención en práctica.',
  intro: 'Aplica la acción, el enfoque y los recursos del Mago a una pregunta y su posición.',
  estimatedMinutes: 4,
  completionTitle: 'La intención toma forma.',
  completionCopy: 'Has convertido los símbolos del Mago en pasos concretos sin asumir un desenlace seguro.',
  questions: [
    {
      id: 'magician-intermediate-1',
      prompt: 'Preguntas qué hacer para lanzar un boletín creativo. El Mago aparece como consejo. ¿Qué respuesta encaja?',
      choices: [
        { label: 'Comparar plataformas y costos antes de elegir a quién dirigir el boletín', correct: false },
        { label: 'Esperar a tener una inspiración más clara antes de comenzar a escribir', correct: false },
        { label: 'Elegir un objetivo y dirigir tus habilidades hacia una primera versión', correct: true },
      ],
      explanation: 'Como consejo, el Mago favorece una intención clara y una acción deliberada; empezar con una versión concreta vuelve practicable la idea.',
      source: bunningMagician,
    },
    {
      id: 'magician-intermediate-2',
      prompt: 'En una lectura sobre una entrevista laboral, el Mago aparece en «recurso disponible». ¿Qué aspecto conviene reconocer?',
      choices: [
        { label: 'La necesidad de revisar con calma si ese rol se ajusta a tus valores', correct: false },
        { label: 'La capacidad de explicar con claridad lo que sabes hacer y por qué', correct: true },
        { label: 'La importancia de observar cómo el equipo organiza sus acuerdos', correct: false },
      ],
      explanation: 'En la posición de recurso, el Mago destaca habilidades, conciencia de la intención y capacidad de comunicar una propuesta propia.',
      source: bunningMagician,
    },
    {
      id: 'magician-intermediate-3',
      prompt: 'Una estudiante pregunta por qué su proyecto se dispersa; el Mago sale en «obstáculo». ¿Qué matiz aporta esa posición?',
      choices: [
        { label: 'Muchas opciones pueden estar compitiendo por su atención y energía', correct: true },
        { label: 'Una rutina estable puede reducir el tiempo para experimentar con ideas', correct: false },
        { label: 'La falta de información puede pedir una etapa de observación silenciosa', correct: false },
      ],
      explanation: 'Como obstáculo, la concentración del Mago puede estar faltando: demasiadas direcciones o distracciones vuelven difícil sostener una meta.',
      source: bunningMagician,
    },
    {
      id: 'magician-intermediate-4',
      prompt: 'En una pregunta sobre coordinar una feria, el Mago aparece como «lo que puedes aportar». ¿Qué acción refleja mejor esa posición?',
      choices: [
        { label: 'Pedir que otra persona elija el plan para evitar influir en el grupo', correct: false },
        { label: 'Esperar a que las condiciones se ordenen antes de proponer una idea', correct: false },
        { label: 'Reunir materiales, comunicar una propuesta y asumir una tarea concreta', correct: true },
      ],
      explanation: 'La posición invita a reconocer la capacidad de organizar recursos y actuar con propósito, sin asumir que una sola persona controla el resultado.',
      source: bunningMagician,
    },
    {
      id: 'magician-intermediate-5',
      prompt: 'Al preguntar cómo prepararte para aprender una habilidad, sale el Mago como recurso. ¿Qué paso resulta más afín?',
      choices: [
        { label: 'Explorar distintas metas sin elegir todavía una práctica regular', correct: false },
        { label: 'Elegir una meta concreta y practicar con los medios disponibles', correct: true },
        { label: 'Esperar a sentir plena confianza antes de intentar el primer ejercicio', correct: false },
      ],
      explanation: 'El Mago relaciona potencial con enfoque y uso consciente de los recursos; la práctica concreta ayuda a poner esa capacidad en marcha.',
      source: bunningMagician,
    },
  ],
}
