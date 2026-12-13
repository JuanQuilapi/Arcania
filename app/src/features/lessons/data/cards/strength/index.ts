import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const strengthLesson = createBasicLesson('strength', 'La Fuerza', [
  {
    id: 'strength-basic-1',
    prompt: '¿Qué hace la mujer de la carta?',
    choices: [
      { label: 'Cierra las fauces de un león', correct: true },
      { label: 'Sostiene una balanza y una espada', correct: false },
      { label: 'Vierte agua de dos jarras', correct: false },
    ],
    explanation: 'Una mujer, con el mismo símbolo de la vida sobre la cabeza, está cerrando las fauces de un león.',
    source: waitePartTwo,
  },
  {
    id: 'strength-basic-2',
    prompt: '¿Cómo conduce al león?',
    choices: [
      { label: 'Con una cadena de hierro', correct: false },
      { label: 'Con una cadena de flores', correct: true },
      { label: 'Con una correa de cuero', correct: false },
    ],
    explanation:
      'Su benévola fortaleza ya ha sometido al león, que es conducido por una cadena de flores.',
    source: waitePartTwo,
  },
  {
    id: 'strength-basic-3',
    prompt: '¿Qué significa la cadena de flores según Waite?',
    choices: [
      { label: 'El yugo suave y la carga ligera de la Ley Divina', correct: true },
      { label: 'La esclavitud de las pasiones', correct: false },
      { label: 'El premio de la victoria militar', correct: false },
    ],
    explanation:
      'La cadena de flores significa, entre otras cosas, el yugo suave y la carga ligera de la Ley Divina cuando se ha acogido en el corazón.',
    source: waitePartTwo,
  },
  {
    id: 'strength-basic-4',
    prompt: '¿Qué significados adivinatorios tiene La Fuerza al derecho?',
    choices: [
      { label: 'Poder, energía, acción, coraje, magnanimidad y éxito completo', correct: true },
      { label: 'Muerte, fracaso y desesperación', correct: false },
      { label: 'Secretos, misterio y silencio', correct: false },
    ],
    explanation:
      'Waite enumera poder, energía, acción, coraje y magnanimidad; también éxito completo y honores.',
    source: waitePartThree,
  },
  {
    id: 'strength-basic-5',
    prompt: '¿Qué significados corresponden a La Fuerza invertida?',
    choices: [
      { label: 'Auxilio, providencia y triunfo', correct: false },
      { label: 'Despotismo, abuso de poder, debilidad, discordia y a veces desgracia', correct: true },
      { label: 'Fertilidad, acción e iniciativa', correct: false },
    ],
    explanation:
      'Para la carta invertida, Waite indica despotismo, abuso de poder, debilidad, discordia y, a veces, desgracia.',
    source: waitePartThree,
  },
])
