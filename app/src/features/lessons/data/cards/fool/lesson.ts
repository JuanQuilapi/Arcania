import type { Lesson, LessonSource } from '../../types'

const waitePartTwo: LessonSource = {
  title: 'A. E. Waite, La clave pictórica del tarot, parte II',
  url: 'https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot/Part_2',
}

const waitePartThree: LessonSource = {
  title: 'A. E. Waite, La clave pictórica del tarot, parte III',
  url: 'https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot/Part_3',
}

export const foolLesson: Lesson = {
  id: 'fool-intro',
  cardId: 'fool',
  eyebrow: 'Primera lección · Arcanos Mayores',
  title: 'Conoce al Loco.',
  intro: 'Comienza en cero con cinco preguntas sobre la imagen, el simbolismo y los significados recogidos en el texto clásico de A. E. Waite.',
  estimatedMinutes: 3,
  completionTitle: 'Un comienzo bien considerado.',
  completionCopy: 'El Loco admite lecturas de distintas tradiciones. Ten presente la fuente mientras desarrollas tu propia interpretación.',
  questions: [
    {
      id: 'fool-1',
      prompt: 'Según la interpretación simbólica de Waite, ¿qué busca el Loco?',
      choices: [
        { label: 'Un viaje hacia lo desconocido y la búsqueda de experiencia', correct: true },
        { label: 'El regreso a una vida conocida, sin nuevas experiencias', correct: false },
        { label: 'La culminación de un viaje y su recompensa final', correct: false },
      ],
      explanation: 'Waite lo describe como “el espíritu en busca de experiencia” y presenta la carta como “el viaje hacia afuera”.',
      source: waitePartTwo,
    },
    {
      id: 'fool-2',
      prompt: '¿Cómo describe Waite el movimiento del Loco al borde del precipicio?',
      choices: [
        { label: 'Ya ha saltado desde la altura', correct: false },
        { label: 'Permanece inmóvil y no hay indicios de que camine', correct: false },
        { label: 'Se sugiere su andar decidido, aunque en ese instante hace una pausa', correct: true },
      ],
      explanation: 'Waite señala que el andar decidido sigue sugerido, aunque en el instante representado la figura está detenida.',
      source: waitePartTwo,
    },
    {
      id: 'fool-3',
      prompt: '¿Qué número asigna Waite al Loco en su descripción simbólica?',
      choices: [
        { label: 'Veintidós', correct: false },
        { label: 'Cero', correct: true },
        { label: 'Veintiuno', correct: false },
      ],
      explanation: 'Waite titula esta carta “Cero” y la describe como una carta sin número dentro de la secuencia.',
      source: waitePartTwo,
    },
    {
      id: 'fool-4',
      prompt: 'En la interpretación de Waite, ¿qué sugieren los signos tenues de la bolsa?',
      choices: [
        { label: 'Recuerdos subconscientes guardados en el alma', correct: true },
        { label: 'Un registro de acontecimientos futuros ya decididos', correct: false },
        { label: 'Un mapa de los lugares que el viajero ha visitado', correct: false },
      ],
      explanation: 'Waite dice que los signos tenues de la bolsa representan los numerosos recuerdos subconscientes guardados en el alma.',
      source: waitePartTwo,
    },
    {
      id: 'fool-5',
      prompt: '¿Qué conjunto coincide con los significados adivinatorios de Waite para el Loco al derecho?',
      choices: [
        { label: 'Éxito asegurado, recompensa y viaje', correct: false },
        { label: 'Esperanza, perspectivas favorables y renovación espiritual', correct: false },
        { label: 'Locura, extravagancia, embriaguez y frenesí', correct: true },
      ],
      explanation: 'En su lista adivinatoria, Waite incluye locura, extravagancia, embriaguez, delirio y frenesí entre los significados del Loco al derecho.',
      source: waitePartThree,
    },
  ],
}
