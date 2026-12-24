import type { Lesson } from '../../types'
import { bunningHighPriestess } from './sources'

export const highPriestessAdvancedLesson: Lesson = {
  id: 'high-priestess-advanced', cardId: 'high-priestess', level: 3, difficulty: 'advanced',
  eyebrow: 'Nivel 3 · Avanzado', title: 'Pondera lo visible y lo latente.',
  intro: 'Integra posiciones y cartas acompañantes sin atribuir a la intuición una certeza automática.', estimatedMinutes: 4,
  completionTitle: 'Lees los matices sin cerrar el misterio.', completionCopy: 'Has contrastado posibilidades y contexto antes de proponer una síntesis.',
  questions: [
    { id: 'high-priestess-advanced-1', prompt: 'En «siguiente paso» aparece la Sacerdotisa y en «recurso» el Mago. ¿Qué síntesis conserva el matiz de ambas posiciones?', choices: [
      { label: 'Usar tus habilidades para actuar mientras mantienes espacio para escuchar', correct: false },
      { label: 'Aclarar qué percibes en silencio y luego elegir una acción intencional', correct: true },
      { label: 'Esperar sin intervenir hasta que otra persona defina el camino', correct: false },
    ], explanation: 'Bunning contrasta la acción consciente del Mago con la receptividad de la Sacerdotisa; aquí escuchar orienta un paso deliberado.', source: bunningHighPriestess },
    { id: 'high-priestess-advanced-2', prompt: 'Preguntas cómo acompañar a alguien que cambia de rumbo; salen la Sacerdotisa como consejo y la Emperatriz como recurso. ¿Qué lectura integra ambas?', choices: [
      { label: 'Dar espacio a lo que aún se aclara y ofrecer cuidado para sostener su crecimiento', correct: true },
      { label: 'Definir una estructura común para que la persona recupere el control del cambio', correct: false },
      { label: 'Esperar una señal clara antes de ofrecer apoyo o conversar sobre el tema', correct: false },
    ], explanation: 'La Sacerdotisa aporta escucha y potencial; la Emperatriz, cuidado que nutre. La combinación sugiere acompañamiento, no un resultado asegurado.', source: bunningHighPriestess },
    { id: 'high-priestess-advanced-3', prompt: 'En una lectura sobre preparar un examen, la Sacerdotisa ocupa «lo que ayuda» y el Ocho de Pentáculos «lo que hacer». ¿Qué síntesis resulta más útil?', choices: [
      { label: 'Practicar de forma constante y observar qué temas requieren más atención', correct: true },
      { label: 'Confiar en la intuición para decidir qué contenidos pueden dejarse de lado', correct: false },
      { label: 'Cambiar de método hasta encontrar una rutina que no exija tanto esfuerzo', correct: false },
    ], explanation: 'La Sacerdotisa invita a percibir y el Ocho de Pentáculos a estudiar con dedicación; una intuición útil se contrasta con la práctica.', source: bunningHighPriestess },
    { id: 'high-priestess-advanced-4', prompt: 'Preguntas por una colaboración y salen la Sacerdotisa en «lo que no se ve» y el Emperador en «lo que conviene revisar». ¿Qué lectura evita exagerar?', choices: [
      { label: 'La reserva de una parte puede indicar que el acuerdo debe cancelarse', correct: false },
      { label: 'La estructura formal hará innecesario hablar de las expectativas personales', correct: false },
      { label: 'Explorar lo que falta aclarar y revisar responsabilidades y condiciones concretas', correct: true },
    ], explanation: 'La carta puede señalar aspectos implícitos; el Emperador destaca estructura. Juntas invitan a preguntar y delimitar, no a asumir engaño.', source: bunningHighPriestess },
    { id: 'high-priestess-advanced-5', prompt: 'Una consultante pregunta si una propuesta será aceptada; la Sacerdotisa sale en «tu papel» y el Carro en «resultado posible». ¿Qué conclusión es más cuidadosa?', choices: [
      { label: 'La propuesta será aceptada si espera hasta sentirse completamente segura', correct: false },
      { label: 'Puedes escuchar lo que aún no está claro y decidir cómo dirigir tu esfuerzo', correct: true },
      { label: 'El Carro confirma que la otra parte cambiará de opinión a tu favor', correct: false },
    ], explanation: 'Las posiciones enfocan tu papel y una posibilidad de avance; no permiten afirmar cómo decidirá otra persona.', source: bunningHighPriestess },
  ],
}
