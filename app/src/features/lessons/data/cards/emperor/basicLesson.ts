import type { Lesson } from '../../types'
import { bunningEmperor, waitePartTwo } from './sources'

export const emperorBasicLesson: Lesson = {
  id: 'emperor-basic', cardId: 'emperor', level: 1, difficulty: 'basic', eyebrow: 'Nivel 1 · Básico', title: 'Comprende la estructura.', intro: 'Relaciona el trono y los emblemas del Emperador con orden, límites y autoridad.', estimatedMinutes: 3,
  completionTitle: 'Ves el soporte y sus límites.', completionCopy: 'La estructura puede organizar una situación, aunque también puede restringirla.',
  questions: [
    { id: 'emperor-basic-1', prompt: 'El Emperador está sentado en un trono de piedra. ¿Qué lectura se apoya mejor en la imagen?', choices: [
      { label: 'Una autoridad que busca estabilidad y una base firme para decidir', correct: true },
      { label: 'Un periodo de descanso que invita a no asumir responsabilidades', correct: false },
      { label: 'Una vida flexible que evita establecer reglas para otras personas', correct: false },
    ], explanation: 'El trono de piedra presenta una figura estable y con autoridad; Bunning vincula la carta con orden y regulación.', source: waitePartTwo },
    { id: 'emperor-basic-2', prompt: 'El cetro y el globo aparecen en las manos del Emperador. ¿Qué tema sugieren?', choices: [
      { label: 'La exploración de un misterio todavía fuera de la conciencia', correct: false },
      { label: 'El gobierno de asuntos concretos y la responsabilidad del mando', correct: true },
      { label: 'La creación espontánea que se desarrolla con libertad sensorial', correct: false },
    ], explanation: 'Waite describe los emblemas de gobierno; en una lectura pueden apuntar a responsabilidad sobre asuntos concretos.', source: waitePartTwo },
    { id: 'emperor-basic-3', prompt: 'Hay cabezas de carnero en el trono. ¿Qué matiz visual acompañan?', choices: [
      { label: 'Una actitud receptiva que prefiere dejar que otras personas decidan', correct: false },
      { label: 'Una pausa que busca entender lo que todavía no se ha revelado', correct: false },
      { label: 'Determinación e iniciativa asociadas con el ejercicio del mando', correct: true },
    ], explanation: 'Los carneros refuerzan la firmeza y energía de la autoridad representada por el Emperador.', source: waitePartTwo },
    { id: 'emperor-basic-4', prompt: '¿Qué interpretación contemporánea resume mejor al Emperador?', choices: [
      { label: 'Organizar recursos y sostener límites claros en una situación', correct: true },
      { label: 'Permitir que cada aspecto cambie sin definir prioridades', correct: false },
      { label: 'Esperar una orientación interior antes de asumir un rol', correct: false },
    ], explanation: 'Bunning relaciona la carta con organización, reglas, autoridad y planes sostenidos.', source: bunningEmperor },
    { id: 'emperor-basic-5', prompt: 'En un entorno que ya está muy controlado, ¿qué aspecto del Emperador conviene considerar?', choices: [
      { label: 'La necesidad de aumentar todavía más las normas existentes', correct: false },
      { label: 'El posible efecto restrictivo de una estructura excesiva', correct: true },
      { label: 'La garantía de que un mando firme resolverá cada desacuerdo', correct: false },
    ], explanation: 'Bunning señala que, cuando una situación está sobrecontrolada, la carta puede mostrar el efecto limitante de esas restricciones.', source: bunningEmperor },
  ],
}
