import type { Lesson } from '../../types'
import { bunningMagician, waitePartTwo } from './sources'

export const magicianBasicLesson: Lesson = {
  id: 'magician-basic',
  cardId: 'magician',
  level: 1,
  difficulty: 'basic',
  eyebrow: 'Nivel 1 · Básico',
  title: 'Reconoce sus recursos.',
  intro: 'Relaciona los objetos y gestos del Mago con intención, habilidad y acción consciente.',
  estimatedMinutes: 3,
  completionTitle: 'Ya ves cómo actúa el Mago.',
  completionCopy: 'Reconoces que sus símbolos muestran recursos disponibles, no resultados garantizados.',
  questions: [
    {
      id: 'magician-basic-1',
      prompt: 'Sobre la mesa del Mago aparecen los símbolos de los cuatro palos. ¿Qué lectura conectaría mejor ese detalle con la carta?',
      choices: [
        { label: 'Hay recursos disponibles que pueden ponerse al servicio de un propósito', correct: true },
        { label: 'Los palos muestran áreas de experiencia que pueden equilibrarse antes de elegir', correct: false },
        { label: 'Los objetos invitan a practicar sus usos antes de definir un objetivo concreto', correct: false },
      ],
      explanation: 'Waite describe los cuatro palos como elementos de la vida natural que el Mago adapta; en una lectura, pueden sugerir recursos utilizables.',
      source: waitePartTwo,
    },
    {
      id: 'magician-basic-2',
      prompt: 'El Mago alza una vara y dirige la otra mano hacia abajo. ¿Qué idea sugiere ese gesto?',
      choices: [
        { label: 'Explorar una inspiración antes de convertirla en un proyecto concreto', correct: false },
        { label: 'Llevar una intención a acciones concretas en el mundo cotidiano', correct: true },
        { label: 'Equilibrar la iniciativa personal con las normas del entorno', correct: false },
      ],
      explanation: 'Waite lee el gesto como un paso de lo alto a lo bajo; la imagen conecta intención y acción, no un resultado automático.',
      source: waitePartTwo,
    },
    {
      id: 'magician-basic-3',
      prompt: 'Sobre la cabeza del Mago aparece un símbolo parecido a un ocho horizontal. ¿Qué interpretación de Waite se ajusta?',
      choices: [
        { label: 'Una pausa para dejar que la intuición madure antes de actuar', correct: false },
        { label: 'Una señal de reconocimiento público después de alcanzar una meta', correct: false },
        { label: 'Un signo de vida y continuidad del espíritu que impulsa su obra', correct: true },
      ],
      explanation: 'Waite lo llama signo de vida y lo relaciona con la eternidad del logro espiritual; es una lectura simbólica, no una predicción.',
      source: waitePartTwo,
    },
    {
      id: 'magician-basic-4',
      prompt: 'Waite sitúa rosas y lirios debajo de la mesa del Mago. ¿Qué aspecto dice que representan?',
      choices: [
        { label: 'La mesa reúne recursos que pueden ayudar a desarrollar una idea', correct: false },
        { label: 'La escena relaciona la aspiración creativa con su cultivo paciente', correct: true },
        { label: 'La obra se presenta como una aspiración que ya alcanzó su madurez', correct: false },
      ],
      explanation: 'Waite dice que las flores expresan el cultivo de la aspiración. La escena sugiere desarrollo, no un logro ya asegurado.',
      source: waitePartTwo,
    },
    {
      id: 'magician-basic-5',
      prompt: 'En una lectura actual, ¿qué idea resume mejor al Mago cuando aparecen sus herramientas y su postura activa?',
      choices: [
        { label: 'Una habilidad que se desarrolla en silencio antes de mostrarse', correct: false },
        { label: 'Usar talentos con intención y concentrarse en una tarea posible', correct: true },
        { label: 'Una oportunidad influida sobre todo por condiciones externas', correct: false },
      ],
      explanation: 'Bunning relaciona al Mago con acción, conciencia y concentración: reconocer la capacidad propia ayuda a ponerla en práctica.',
      source: bunningMagician,
    },
  ],
}
