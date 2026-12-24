import type { Lesson } from '../../types'
import { bunningHierophant, waitePartTwo } from './sources'

export const hierophantBasicLesson: Lesson = {
  id: 'hierophant-basic', cardId: 'hierophant', level: 1, difficulty: 'basic', eyebrow: 'Nivel 1 · Básico', title: 'Lee la enseñanza y la comunidad.', intro: 'Relaciona las llaves, los ministros y la vestimenta del Hierofante con tradición y aprendizaje.', estimatedMinutes: 3,
  completionTitle: 'Reconoces una enseñanza compartida.', completionCopy: 'La tradición puede orientar o limitar según el contexto.',
  questions: [
    { id: 'hierophant-basic-1', prompt: 'El Hierofante sostiene llaves cruzadas. ¿Qué aspecto de la escena sugieren?', choices: [
      { label: 'Acceso a una enseñanza interpretada dentro de una tradición', correct: true },
      { label: 'Decisiones privadas que deben tomarse lejos de un grupo', correct: false },
      { label: 'Recursos materiales que permiten cambiar de lugar con rapidez', correct: false },
    ], explanation: 'Waite describe las llaves como emblema de acceso; Bunning relaciona la carta con aprendizaje y sistemas de creencias.', source: waitePartTwo },
    { id: 'hierophant-basic-2', prompt: 'Dos personas se arrodillan frente a la figura. ¿Qué idea visual se destaca?', choices: [
      { label: 'La oposición entre dos personas que buscan imponerse', correct: false },
      { label: 'La transmisión de una enseñanza dentro de una comunidad', correct: true },
      { label: 'La necesidad de abandonar todo aprendizaje formal', correct: false },
    ], explanation: 'Waite describe a dos ministros ante la figura; la imagen destaca transmisión y pertenencia a una estructura religiosa.', source: waitePartTwo },
    { id: 'hierophant-basic-3', prompt: 'La corona triple refuerza la apariencia institucional del Hierofante. ¿Qué interpretación encaja?', choices: [
      { label: 'Un periodo de espera para escuchar una intuición personal', correct: false },
      { label: 'Una búsqueda creativa que evita los métodos compartidos', correct: false },
      { label: 'Una posición de autoridad dentro de una tradición organizada', correct: true },
    ], explanation: 'Waite describe la triple corona y las vestimentas del oficio, señales de un rol formal.', source: waitePartTwo },
    { id: 'hierophant-basic-4', prompt: '¿Qué sentido contemporáneo resume mejor al Hierofante?', choices: [
      { label: 'Aprender en un grupo, institución o tradición con reglas propias', correct: true },
      { label: 'Resolver un asunto sin escuchar a otras personas', correct: false },
      { label: 'Cambiar de dirección cada vez que aparece una norma', correct: false },
    ], explanation: 'Bunning asocia la carta con aprendizaje formal, instituciones y pertenencia a grupos estructurados.', source: bunningHierophant },
    { id: 'hierophant-basic-5', prompt: 'Un sistema de reglas puede ser enriquecedor o restrictivo. ¿Qué actitud sugiere esa lectura?', choices: [
      { label: 'Aceptar cada norma como adecuada sin examinar el caso', correct: false },
      { label: 'Valorar qué aporta la tradición y dónde limita la situación', correct: true },
      { label: 'Evitar cualquier organización para mantener autonomía', correct: false },
    ], explanation: 'Bunning señala que los grupos pueden nutrir o sofocar; el contexto define si conviene seguir el marco o confiar en el propio criterio.', source: bunningHierophant },
  ],
}
