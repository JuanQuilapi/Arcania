import type { Lesson } from '../../types'
import { bunningChariot } from './sources'

export const chariotIntermediateLesson: Lesson = {
  id: 'chariot-intermediate', cardId: 'chariot', level: 2, difficulty: 'intermediate', eyebrow: 'Nivel 2 · Intermedio', title: 'Conduce el esfuerzo con intención.', intro: 'Aplica dirección, disciplina y control a una pregunta concreta y su posición.', estimatedMinutes: 4,
  completionTitle: 'La determinación se vuelve práctica.', completionCopy: 'Has identificado pasos de avance sin prometer una victoria.',
  questions: [
    { id: 'chariot-intermediate-1', prompt: 'Preguntas cómo prepararte para una carrera; el Carro sale como consejo. ¿Qué opción encaja?', choices: [
      { label: 'Fijar una meta realista y sostener un plan de entrenamiento', correct: true },
      { label: 'Aumentar la intensidad cada día para probar tu determinación', correct: false },
      { label: 'Esperar hasta sentir plena confianza antes de comenzar', correct: false },
    ], explanation: 'Como consejo, el Carro favorece enfoque y esfuerzo sostenido; una meta realista también atiende las condiciones del cuerpo.', source: bunningChariot },
    { id: 'chariot-intermediate-2', prompt: 'En «recurso disponible» para coordinar un plazo breve aparece el Carro. ¿Qué recurso destaca?', choices: [
      { label: 'La capacidad de mantener prioridades claras y organizar el avance', correct: true },
      { label: 'La disposición a abandonar el plazo si surge una diferencia', correct: false },
      { label: 'La experiencia de delegar cada decisión en una autoridad', correct: false },
    ], explanation: 'Bunning relaciona la carta con fijar la intención, concentrar energía y sostener el esfuerzo.', source: bunningChariot },
    { id: 'chariot-intermediate-3', prompt: 'Preguntas por qué un equipo no logra avanzar; el Carro aparece en «obstáculo». ¿Qué posibilidad revisar?', choices: [
      { label: 'Un objetivo demasiado pequeño puede quitar interés al proyecto', correct: false },
      { label: 'Direcciones en conflicto o control excesivo pueden frenar la coordinación', correct: true },
      { label: 'La falta de reconocimiento externo explica por sí sola la demora', correct: false },
    ], explanation: 'La imagen requiere conducir fuerzas diferentes; como obstáculo, puede invitar a revisar rumbo y nivel de control.', source: bunningChariot },
    { id: 'chariot-intermediate-4', prompt: 'En «lo que puedes aportar» para un evento comunitario sale el Carro. ¿Qué acción corresponde?', choices: [
      { label: 'Dejar que el grupo avance sin acordar prioridades', correct: false },
      { label: 'Asumir el mando de todas las tareas para evitar diferencias', correct: false },
      { label: 'Ayudar a coordinar metas y sostener un esfuerzo compartido', correct: true },
    ], explanation: 'La carta puede sugerir liderazgo decidido; coordinar no significa tener que controlar cada detalle.', source: bunningChariot },
    { id: 'chariot-intermediate-5', prompt: 'Una persona pregunta cómo manejar el estrés antes de una presentación; el Carro sale en «actitud». ¿Qué lectura es prudente?', choices: [
      { label: 'Preparar un plan y regular la energía que pondrás en la presentación', correct: true },
      { label: 'Ocultar toda emoción para conservar el control', correct: false },
      { label: 'La exposición saldrá bien si mantienes la confianza', correct: false },
    ], explanation: 'El Carro puede indicar autodominio y enfoque; no exige reprimir emociones ni predice cómo saldrá la presentación.', source: bunningChariot },
  ],
}
