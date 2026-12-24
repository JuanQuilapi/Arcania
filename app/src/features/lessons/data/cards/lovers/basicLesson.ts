import type { Lesson } from '../../types'
import { bunningLovers, waitePartTwo } from './sources'

export const loversBasicLesson: Lesson = {
  id: 'lovers-basic', cardId: 'lovers', level: 1, difficulty: 'basic', eyebrow: 'Nivel 1 · Básico', title: 'Observa vínculo y elección.', intro: 'Lee la pareja, los árboles y la presencia del ángel como pistas sobre relación y valores.', estimatedMinutes: 3,
  completionTitle: 'Ves más que una historia romántica.', completionCopy: 'La carta también puede hablar de una decisión personal o ética.',
  questions: [
    { id: 'lovers-basic-1', prompt: 'Un ángel extiende sus brazos sobre dos figuras. ¿Qué idea acompaña la escena?', choices: [
      { label: 'Una influencia que enmarca o bendice el vínculo entre las figuras', correct: true },
      { label: 'Una autoridad que les impide tomar decisiones por sí mismas', correct: false },
      { label: 'Una señal de que las figuras ya conocen todo sobre su relación', correct: false },
    ], explanation: 'Waite describe una figura alada sobre la pareja; Bunning conecta esa imagen con el vínculo y la atracción entre entidades.', source: waitePartTwo },
    { id: 'lovers-basic-2', prompt: 'Las dos figuras están descubiertas y se miran. ¿Qué aspecto de la relación sugiere la imagen?', choices: [
      { label: 'La distancia que permite evitar una conversación incómoda', correct: false },
      { label: 'Apertura y reconocimiento mutuo dentro del vínculo', correct: true },
      { label: 'Un compromiso formal que ya está definido por otras personas', correct: false },
    ], explanation: 'Waite describe las figuras sin velo, frente a frente; esa representación puede asociarse con apertura y encuentro.', source: waitePartTwo },
    { id: 'lovers-basic-3', prompt: 'Los árboles detrás de la pareja son distintos. ¿Qué interpretación amplia permite esa composición?', choices: [
      { label: 'La unión elimina las diferencias entre dos personas', correct: false },
      { label: 'Cada elección conduce al mismo resultado para la pareja', correct: false },
      { label: 'Un vínculo puede reunir experiencias y deseos diferentes', correct: true },
    ], explanation: 'Bunning extiende Los Enamorados más allá de la pareja: puede representar la fuerza que conecta personas, ideas o grupos.', source: bunningLovers },
    { id: 'lovers-basic-4', prompt: '¿Qué sentido actual resume mejor a Los Enamorados?', choices: [
      { label: 'Una relación significativa o una elección acorde con los propios valores', correct: true },
      { label: 'La confirmación de que un romance será permanente', correct: false },
      { label: 'La obligación de elegir siempre la opción más popular', correct: false },
    ], explanation: 'Bunning relaciona la carta tanto con vínculos como con elecciones morales y creencias personales.', source: bunningLovers },
    { id: 'lovers-basic-5', prompt: 'La carta aparece en una pregunta sobre una decisión difícil. ¿Qué aspecto conviene considerar?', choices: [
      { label: 'Qué opción ofrece aprobación inmediata de las demás personas', correct: false },
      { label: 'Qué valores orientan la elección y qué consecuencias tiene', correct: true },
      { label: 'Cómo posponer la decisión para que otra persona la tome', correct: false },
    ], explanation: 'Bunning señala que la carta puede representar una encrucijada ética que requiere aclarar dónde se está y qué importa.', source: bunningLovers },
  ],
}
