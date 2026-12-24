import type { Lesson } from '../../types'
import { bunningEmpress, waitePartTwo } from './sources'

export const empressBasicLesson: Lesson = {
  id: 'empress-basic', cardId: 'empress', level: 1, difficulty: 'basic', eyebrow: 'Nivel 1 · Básico',
  title: 'Observa lo que crece.', intro: 'Conecta el paisaje fértil de la Emperatriz con cuidado, creatividad y abundancia.', estimatedMinutes: 3,
  completionTitle: 'Reconoces una abundancia que se cultiva.', completionCopy: 'Lees el crecimiento como algo que se nutre, no como una garantía de éxito.',
  questions: [
    { id: 'empress-basic-1', prompt: 'A los pies de la Emperatriz se ve un campo de trigo. ¿Qué interpretación aprovecha el símbolo?', choices: [
      { label: 'El crecimiento puede dar frutos cuando recibe cuidado y tiempo', correct: true },
      { label: 'La cosecha es un premio asegurado incluso sin atender el proceso', correct: false },
      { label: 'La escena recomienda dejar de lado todo plan para seguir el azar', correct: false },
    ], explanation: 'Waite describe el trigo madurando frente a la figura; Bunning conecta la carta con sustento y cuidado de la vida.', source: waitePartTwo },
    { id: 'empress-basic-2', prompt: 'El escudo lleva el símbolo de Venus. ¿Qué campo de sentido se relaciona mejor con ese detalle?', choices: [
      { label: 'Regulación de límites mediante una autoridad reconocida', correct: false },
      { label: 'Belleza, placer y vínculos que ayudan a crear y nutrir', correct: true },
      { label: 'Retiro y contemplación para comprender una cuestión oculta', correct: false },
    ], explanation: 'El escudo de Venus se asocia con atracción y belleza; Bunning amplía la carta al placer sensorial y el cuidado.', source: waitePartTwo },
    { id: 'empress-basic-3', prompt: 'Un arroyo fluye detrás de la figura. ¿Qué lectura visual es más coherente?', choices: [
      { label: 'El agua señala un límite fijo que protege una estructura', correct: false },
      { label: 'La escena pone el acento en el control de las emociones', correct: false },
      { label: 'La vida y la naturaleza aparecen como procesos continuos', correct: true },
    ], explanation: 'El paisaje de Waite sitúa una caída de agua junto a un campo fértil; Bunning relaciona la carta con ritmos naturales.', source: waitePartTwo },
    { id: 'empress-basic-4', prompt: '¿Qué idea resume mejor a la Emperatriz en una lectura contemporánea?', choices: [
      { label: 'Cuidar una creación o relación para favorecer su desarrollo', correct: true },
      { label: 'Mantener un orden estricto para evitar que algo cambie', correct: false },
      { label: 'Retirarse de un vínculo para proteger la independencia personal', correct: false },
    ], explanation: 'Bunning enfatiza nutrir la vida, la creatividad y el cuidado sostenido, no un resultado instantáneo.', source: bunningEmpress },
    { id: 'empress-basic-5', prompt: 'La carta aparece en una pregunta sobre disfrutar la vida cotidiana. ¿Qué aspecto señala?', choices: [
      { label: 'Conviene aplazar todo placer hasta que se complete una meta', correct: false },
      { label: 'Prestar atención al cuerpo, la belleza y los sentidos', correct: true },
      { label: 'El bienestar depende principalmente de conseguir reconocimiento', correct: false },
    ], explanation: 'Bunning relaciona la Emperatriz con la experiencia sensorial y el disfrute de la belleza y el cuerpo.', source: bunningEmpress },
  ],
}
