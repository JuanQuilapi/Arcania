import { waitePartThree, waitePartTwo } from '../../sources'
import { createBasicLesson } from '../createBasicLesson'

export const devilLesson = createBasicLesson('devil', 'El Diablo', [
  {
    id: 'devil-basic-1',
    prompt: '¿Qué figura está de pie sobre el altar?',
    choices: [
      { label: 'El Macho Cabrío Cornudo de Mendes, con alas de murciélago', correct: true },
      { label: 'Un ángel con alas extendidas', correct: false },
      { label: 'Un esqueleto con una guadaña', correct: false },
    ],
    explanation:
      'El Macho Cabrío Cornudo de Mendes, con alas como las de un murciélago, está de pie sobre un altar.',
    source: waitePartTwo,
  },
  {
    id: 'devil-basic-2',
    prompt: '¿Qué signo lleva en la frente?',
    choices: [
      { label: 'Un pentagrama invertido', correct: true },
      { label: 'El signo del sol', correct: false },
      { label: 'Una cruz ansada', correct: false },
    ],
    explanation: 'Un pentagrama invertido está en su frente.',
    source: waitePartTwo,
  },
  {
    id: 'devil-basic-3',
    prompt: '¿A quién están encadenadas las dos figuras humanas?',
    choices: [
      { label: 'Al anillo que hay delante del altar', correct: true },
      { label: 'A las columnas del templo', correct: false },
      { label: 'Al trono del Emperador', correct: false },
    ],
    explanation:
      'Un anillo delante del altar envía dos cadenas a los cuellos de las figuras masculina y femenina, como Adán y Eva tras la Caída.',
    source: waitePartTwo,
  },
  {
    id: 'devil-basic-4',
    prompt: '¿Qué significados adivinatorios tiene El Diablo al derecho?',
    choices: [
      { label: 'Devastación, violencia, vehemencia, fuerza y fatalidad', correct: true },
      { label: 'Economía, moderación y frugalidad', correct: false },
      { label: 'Equidad, rectitud y probidad', correct: false },
    ],
    explanation:
      'Waite enumera devastación, violencia, vehemencia, esfuerzos extraordinarios, fuerza y fatalidad; lo predestinado, que no es por ello malo.',
    source: waitePartThree,
  },
  {
    id: 'devil-basic-5',
    prompt: '¿Qué significados corresponden a El Diablo invertido?',
    choices: [
      { label: 'Éxito, recompensa y viaje', correct: false },
      { label: 'Fatalidad maligna, debilidad, mezquindad y ceguera', correct: true },
      { label: 'Secretos, misterio y silencio', correct: false },
    ],
    explanation: 'Para la carta invertida, Waite indica fatalidad maligna, debilidad, mezquindad y ceguera.',
    source: waitePartThree,
  },
])
