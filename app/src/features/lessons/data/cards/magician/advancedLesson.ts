import type { Lesson } from '../../types'
import { bunningMagician } from './sources'

export const magicianAdvancedLesson: Lesson = {
  id: 'magician-advanced',
  cardId: 'magician',
  level: 3,
  difficulty: 'advanced',
  eyebrow: 'Nivel 3 · Avanzado',
  title: 'Contrasta acción y enfoque.',
  intro: 'Pondera cartas complementarias, obstáculos y la pregunta concreta antes de proponer una lectura.',
  estimatedMinutes: 4,
  completionTitle: 'Lees los recursos en contexto.',
  completionCopy: 'Has integrado iniciativa y contexto sin convertir la lectura en una promesa de éxito.',
  questions: [
    {
      id: 'magician-advanced-1',
      prompt: 'Al planear una conversación difícil, salen el Mago en «siguiente paso» y la Sacerdotisa en «lo que falta escuchar». ¿Qué síntesis es más completa?',
      choices: [
        { label: 'Preparar una propuesta clara y escuchar lo que aún no se ha expresado', correct: true },
        { label: 'Esperar en silencio hasta que la otra persona defina el rumbo', correct: false },
        { label: 'Presentar de inmediato la solución y sostenerla con determinación', correct: false },
      ],
      explanation: 'Bunning presenta al Mago como acción consciente y a la Sacerdotisa como intuición y no acción; las posiciones permiten combinar iniciativa con escucha.',
      source: bunningMagician,
    },
    {
      id: 'magician-advanced-2',
      prompt: 'En una lectura sobre presentar una idea al equipo, aparecen el Mago en «recurso» y el Carro en «cómo avanzar». ¿Qué lectura integra sus matices?',
      choices: [
        { label: 'Una prioridad compartida puede orientar cómo organizar el trabajo del equipo', correct: false },
        { label: 'El grupo puede beneficiarse de una guía formal para organizar su trabajo', correct: false },
        { label: 'Usar habilidades con intención y sostener el avance hacia una meta definida', correct: true },
      ],
      explanation: 'El Mago aporta conciencia y habilidades; el Carro refuerza concentración y dirección. La combinación orienta una acción enfocada, no garantiza que el equipo la acepte.',
      source: bunningMagician,
    },
    {
      id: 'magician-advanced-3',
      prompt: 'Preguntas cómo elegir una formación entre muchas opciones; el Siete de Copas aparece junto al Mago en «criterio». ¿Qué comparación ayuda más?',
      choices: [
        { label: 'Comparar alternativas y enfocar la energía en la que responde a tu propósito', correct: true },
        { label: 'Mantener todas las opciones abiertas para no reducir tus posibilidades', correct: false },
        { label: 'Pedir orientación a alguien con experiencia antes de escoger una propuesta', correct: false },
      ],
      explanation: 'Bunning contrasta la concentración del Mago con las opciones y la falta de compromiso del Siete de Copas; el contexto pide priorizar con intención.',
      source: bunningMagician,
    },
    {
      id: 'magician-advanced-4',
      prompt: 'En una tirada sobre postular a un cargo, el Mago sale como recurso y el Ocho de Espadas como obstáculo. ¿Qué lectura considera ambas cartas?',
      choices: [
        { label: 'Revisar los requisitos del cargo y fortalecer una competencia antes de postular', correct: false },
        { label: 'Reconocer tus capacidades y revisar las dudas que podrían limitar el siguiente paso', correct: true },
        { label: 'Consultar los criterios de selección puede ayudarte a orientar la postulación', correct: false },
      ],
      explanation: 'El Mago señala habilidades que pueden usarse y el Ocho de Espadas puede sugerir confusión o sensación de impotencia; la lectura invita a examinar ambas.',
      source: bunningMagician,
    },
    {
      id: 'magician-advanced-5',
      prompt: 'Preguntas si presentar una propuesta traerá un ascenso; el Mago aparece en «tu papel». ¿Qué conclusión evita convertir la carta en certeza?',
      choices: [
        { label: 'La propuesta será bien recibida si demuestra suficiente confianza personal', correct: false },
        { label: 'La respuesta del equipo dependerá de cómo valore la propuesta y sus prioridades', correct: false },
        { label: 'Puedes preparar una propuesta clara y poner tus habilidades en práctica', correct: true },
      ],
      explanation: 'La lectura puede señalar agencia y enfoque dentro de tu papel; no confirma la decisión de otras personas ni garantiza el ascenso.',
      source: bunningMagician,
    },
  ],
}
