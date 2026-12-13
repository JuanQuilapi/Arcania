import type { Lesson } from '../../types'
import { waitePartThree, waitePartTwo } from './sources'

export const foolAdvancedLesson: Lesson = {
  id: 'fool-advanced',
  cardId: 'fool',
  level: 3,
  difficulty: 'advanced',
  eyebrow: 'Nivel 3 · Avanzado',
  title: 'Interpreta su lectura.',
  intro: 'Profundiza en los significados adivinatorios, las inversiones y la lectura simbólica de Waite.',
  estimatedMinutes: 3,
  completionTitle: 'El viaje del Loco continúa.',
  completionCopy: 'Has completado los tres niveles de El Loco. Vuelve a la lección siempre que quieras repasar sus símbolos.',
  questions: [
    {
      id: 'fool-advanced-1',
      prompt: '¿Qué significados adivinatorios da Waite al Loco al derecho?',
      choices: [
        { label: 'Éxito asegurado, recompensa y viaje', correct: false },
        { label: 'Esperanza, perspectivas favorables y renovación', correct: false },
        { label: 'Locura, manía, extravagancia, intoxicación, delirio y frenesí', correct: true },
      ],
      explanation: 'En su lista adivinatoria, Waite incluye locura, manía, extravagancia, intoxicación, delirio, frenesí y traición.',
      source: waitePartThree,
    },
    {
      id: 'fool-advanced-2',
      prompt: '¿Qué significados corresponden al Loco invertido?',
      choices: [
        { label: 'Negligencia, ausencia, descuido, apatía, nulidad y vanidad', correct: true },
        { label: 'Locura, manía y embriaguez', correct: false },
        { label: 'Éxito, recompensa y cambio de lugar', correct: false },
      ],
      explanation: 'Waite enumera para la carta invertida negligencia, ausencia, distribución, descuido, apatía, nulidad y vanidad.',
      source: waitePartThree,
    },
    {
      id: 'fool-advanced-3',
      prompt: '¿Cómo valora Waite la colocación del Cero en el lugar del veintiuno?',
      choices: [
        { label: 'La considera la única interpretación correcta', correct: false },
        { label: 'La considera ridícula en la superficie y errónea en el simbolismo', correct: true },
        { label: 'La considera indiferente para la adivinación', correct: false },
      ],
      explanation: 'Waite dice que el arreglo es ridículo en la superficie y también erróneo en el simbolismo.',
      source: waitePartTwo,
    },
    {
      id: 'fool-advanced-4',
      prompt: '¿Qué rango de estados puede indicar el Loco en una lectura?',
      choices: [
        { label: 'Solo el éxito material', correct: false },
        { label: 'Solo el fracaso seguro', correct: false },
        { label: 'Entre la mera excitación y la locura, según la tendencia de las cartas', correct: true },
      ],
      explanation: 'Waite explica que el Loco puede indicar todo el rango de fases mentales entre la excitación y la locura, y que debe juzgarse según la lectura completa y la intuición.',
      source: waitePartThree,
    },
    {
      id: 'fool-advanced-5',
      prompt: '¿Qué significa el Loco en el plano simbólico, según la conclusión de Waite?',
      choices: [
        { label: 'La culminación del viaje y su recompensa final', correct: false },
        { label: 'El viaje hacia afuera, la primera emanación y la pasividad del espíritu', correct: true },
        { label: 'El castigo por la vanidad y la negligencia', correct: false },
      ],
      explanation: 'Waite concluye que el Loco significa el viaje hacia afuera, el estado de la primera emanación y las gracias y la pasividad del espíritu.',
      source: waitePartTwo,
    },
  ],
}
