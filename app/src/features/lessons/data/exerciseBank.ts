import { cardsById } from './cards/cardRegistry'
import { profilesById } from './cardExerciseProfiles'
import type { CardExercise, Lesson, LessonChoice, LessonDifficulty, LessonQuestion, TemporalPosition } from './types'

const temporalPositions: TemporalPosition[] = ['past', 'present', 'possible-future']
const positionNames: Record<TemporalPosition, string> = {
  past: 'antecedente', present: 'situación actual', 'possible-future': 'posibilidad futura',
}
const celticPositions = [
  'situación central', 'desafío', 'raíz', 'pasado', 'objetivo consciente',
  'próximo desarrollo', 'postura personal', 'entorno', 'esperanzas o temores', 'resultado posible',
]
const linkedPositions: number[][] = [[2, 3], [1, 6], [1, 4], [3, 5], [1, 4], [1, 7], [1, 8], [7, 1], [5, 6], [1, 6]]

const singleSituations = [
  ['Al iniciar un proyecto con información incompleta', '¿Qué actitud ayuda a leer esta carta sin confundir impulso con certeza?'],
  ['Al revisar un vínculo que está cambiando', '¿Qué aporta la carta al comprender el vínculo y sus límites?'],
  ['Al decidir si aceptar una responsabilidad nueva', '¿Qué aspecto de la decisión conviene reconocer primero?'],
  ['Al atravesar una pausa en un proceso creativo', '¿Qué lectura permite actuar sin forzar el ritmo?'],
  ['Al conversar sobre un desacuerdo familiar', '¿Qué perspectiva ofrece la carta sobre el intercambio?'],
  ['Al evaluar una meta que exige constancia', '¿Qué contribución personal señala la carta?'],
  ['Al cerrar una etapa laboral', '¿Qué cambio de perspectiva sugiere esta carta?'],
  ['Al recibir una propuesta inesperada', '¿Qué conviene ponderar antes de responder?'],
  ['Al buscar claridad después de una tensión', '¿Qué puede aportar la carta sin convertirlo en una predicción?'],
  ['Al sostener un compromiso compartido', '¿Qué cualidad ayuda a interpretar el compromiso?'],
  ['Al notar que un plan dejó de funcionar', '¿Qué invita a revisar esta carta?'],
  ['Al aprender una habilidad nueva', '¿Qué papel tiene la persona en este aprendizaje?'],
  ['Al elegir entre dos prioridades importantes', '¿Qué criterio de lectura orienta la elección?'],
  ['Al recuperarse de una decepción', '¿Qué recurso señala la carta para continuar?'],
  ['Al considerar una transición significativa', '¿Qué lectura mantiene atención al contexto y a la agencia personal?'],
] as const
const temporalScenes: Record<TemporalPosition, readonly string[]> = {
  past: [
    'Una persona revisa cómo llegó a una conversación difícil y qué aprendió de ella.',
    'Un equipo analiza qué decisión anterior condiciona su proyecto actual.',
    'Alguien observa qué hábito antiguo sigue influyendo en sus prioridades.',
    'Una familia recuerda qué acuerdo permitió superar una etapa de cambios.',
    'Una persona identifica qué expectativa pasada necesita revisar antes de elegir.',
    'Un grupo evalúa qué iniciativa previa dejó recursos útiles para el presente.',
    'Alguien reconoce qué experiencia modificó su forma de poner límites.',
    'Un equipo distingue qué parte de un intento anterior conviene conservar.',
    'Una persona considera qué cierre previo abrió espacio para otra posibilidad.',
    'Un grupo examina qué tensión pasada sigue sin comprenderse del todo.',
  ],
  present: [
    'Una persona debe conversar hoy sobre el reparto de responsabilidades.',
    'Un equipo enfrenta prioridades distintas antes de tomar una decisión conjunta.',
    'Alguien busca equilibrar descanso y una meta que considera importante.',
    'Una familia intenta aclarar un malentendido sin atribuir intenciones.',
    'Una persona quiere saber qué puede hacer frente a datos todavía incompletos.',
    'Un grupo necesita acordar límites para continuar colaborando.',
    'Alguien considera cambiar de rumbo, pero aún no ha definido sus motivos.',
    'Un equipo reconoce avances y también obstáculos que siguen activos.',
    'Una persona nota que está reaccionando con prisa ante una situación compleja.',
    'Un grupo valora qué decisión refleja mejor sus compromisos compartidos.',
  ],
  'possible-future': [
    'Una persona contempla iniciar una etapa distinta, sin saber cómo responderán los demás.',
    'Un equipo prepara una transición y quiere identificar qué puede influir en ella.',
    'Alguien considera retomar una conversación cuando haya más calma.',
    'Una familia explora cómo adaptarse a un cambio de rutina todavía no confirmado.',
    'Un grupo define pasos realistas para sostener una meta común.',
    'Una persona piensa en cerrar un compromiso que ya no encaja con sus valores.',
    'Un equipo estudia qué condiciones podrían facilitar una colaboración.',
    'Alguien se pregunta cómo integrar una experiencia reciente en sus decisiones.',
    'Una persona evalúa una posibilidad sin tomarla como un resultado garantizado.',
    'Un grupo considera qué conversación podría abrir una alternativa más clara.',
  ],
}
const celticScenes: Record<number, readonly string[]> = {
  1: ['Una persona está valorando un cambio de rumbo.', 'Un equipo intenta entender por qué una negociación se estancó.', 'Alguien busca ordenar sus prioridades tras una mudanza.', 'Una familia conversa sobre una decisión que afecta a todos.'],
  2: ['Una persona encuentra resistencia al intentar avanzar.', 'Un equipo debe afrontar una diferencia de criterios.', 'Alguien duda entre actuar y esperar más información.', 'Una familia intenta reconocer qué tensión está influyendo en el diálogo.'],
  3: ['Una persona quiere comprender el origen de una inquietud.', 'Un equipo revisa qué necesidad sostiene su proyecto.', 'Alguien busca una causa más profunda que el desacuerdo visible.', 'Una familia indaga qué experiencia anterior pesa en la situación.'],
  4: ['Una persona recuerda una etapa que aún influye en su elección.', 'Un equipo identifica qué precedente explica su método actual.', 'Alguien revisa un compromiso que ya cambió de significado.', 'Una familia considera qué aprendizaje del pasado sigue presente.'],
  5: ['Una persona define qué espera conseguir con una conversación.', 'Un equipo fija su propósito antes de negociar.', 'Alguien distingue su objetivo de lo que otras personas podrían decidir.', 'Una familia pone en palabras qué cambio desea promover.'],
  6: ['Una persona considera un próximo paso sin tratarlo como certeza.', 'Un equipo prevé qué asunto requerirá atención pronto.', 'Alguien explora qué podría desarrollarse si mantiene el rumbo.', 'Una familia prepara una conversación pendiente.'],
  7: ['Una persona examina desde qué postura está respondiendo.', 'Un equipo evalúa si su estrategia refleja sus valores.', 'Alguien reconoce qué actitud propia puede ajustar.', 'Una familia intenta escuchar su propia participación en el conflicto.'],
  8: ['Una persona evalúa las condiciones de su entorno.', 'Un equipo identifica qué apoyos o presiones rodean su iniciativa.', 'Alguien observa cómo responde el contexto a sus planes.', 'Una familia considera las circunstancias externas de su decisión.'],
  9: ['Una persona distingue esperanza de temor ante una elección.', 'Un equipo reconoce expectativas que no ha expresado.', 'Alguien teme repetir un error y busca nombrar esa inquietud.', 'Una familia revisa qué deseo influye en su interpretación.'],
  10: ['Una persona explora un resultado posible y qué dependería de sus acciones.', 'Un equipo valora hacia dónde puede conducir su enfoque actual.', 'Alguien pregunta qué aprendizaje podría integrar al cerrar esta etapa.', 'Una familia contempla un desenlace sin asumir que está decidido.'],
}

function profile(cardId: string) {
  const found = profilesById[cardId]
  if (!found) throw new Error(`Missing exercise profile: ${cardId}`)
  return found
}
function cardName(cardId: string) {
  const found = cardsById[cardId]
  if (!found) throw new Error(`Unknown Major Arcana card: ${cardId}`)
  return found.name
}
function source(cardId: string) {
  const number = Object.keys(cardsById).indexOf(cardId)
  const page = String(number).padStart(2, '0')
  return { title: `Significado de ${cardName(cardId)} — Joan Bunning`, url: `https://www.learntarot.com/maj${page}.htm` }
}
function choiceSet(cardId: string, index: number): LessonChoice[] {
  const own = profile(cardId)
  const pool = [...new Set([...own.contrasts, ...own.companions])].filter((id) => id !== cardId)
  const start = (index * 2) % pool.length
  const otherIds = [pool[start]!, pool[(start + 1) % pool.length]!]
  const labels = [own.reading, ...otherIds.map((id) => profile(id).reading)]
  const correctIndex = index % 3
  const choices = labels.map((label, item) => ({ label, correct: item === 0 }))
  const rotated = [...choices.slice(correctIndex), ...choices.slice(0, correctIndex)]
  return rotated
}
function compose(input: Omit<CardExercise, 'choices' | 'sources' | 'explanation'>, answerIndex: number, interpretation: string, withCelticSource = false): CardExercise {
  const own = profile(input.targetCardId)
  const choices = choiceSet(input.targetCardId, answerIndex)
  const correct = choices.find((choice) => choice.correct)?.label ?? own.reading
  return {
    ...input,
    choices,
    explanation: `${correct}. ${interpretation} ${own.nuance}`,
    sources: [source(input.targetCardId), ...(withCelticSource ? [{ title: 'Las diez posiciones de la Cruz Celta — Joan Bunning', url: 'https://www.learntarot.com/chcc.htm' }] : [])],
  }
}
function temporalCards(cardId: string, index: number, target: TemporalPosition): CardExercise['cards'] {
  const pool = profile(cardId).companions.filter((id) => id !== cardId)
  const others = pool.slice(index % pool.length).concat(pool.slice(0, index % pool.length)).slice(0, 2)
  const assigned = Object.fromEntries(temporalPositions.map((position) => [position, position === target ? cardId : others.shift()])) as Record<TemporalPosition, string>
  return temporalPositions.map((position) => ({ position, cardId: assigned[position] }))
}

export function getSingleCardExercises(cardId: string): CardExercise[] {
  profile(cardId)
  return singleSituations.map(([context, question], index) => compose({
    id: `${cardId}-single-${index + 1}`, scenarioId: `single-${index + 1}`, scopeId: `${cardId}-single`, spread: 'single',
    targetCardId: cardId, targetPosition: 1, cards: [{ position: 1, cardId }], linkedPositions: [],
    prompt: `${context}. ${question} ${cardName(cardId)} aparece como carta central.`,
  }, index, `En esta escena, la clave es ${profile(cardId).reading}; conviene aplicarla al contexto descrito, no tomarla como resultado seguro.`))
}

export function getTemporalExercises(cardId: string, targetPosition: TemporalPosition): CardExercise[] {
  profile(cardId)
  return temporalScenes[targetPosition].map((context, index) => {
    const cards = temporalCards(cardId, index, targetPosition)
    const linked = temporalPositions.filter((position) => position !== targetPosition)
    const labels = cards.map((item) => `${positionNames[item.position as TemporalPosition]}: ${cardName(item.cardId)}`).join('; ')
    return compose({
      id: `${cardId}-temporal-${targetPosition}-${index + 1}`, scenarioId: `${targetPosition}-${index + 1}`, scopeId: `${cardId}-temporal-${targetPosition}`,
      spread: 'temporal', targetCardId: cardId, targetPosition, cards, linkedPositions: linked.map((position) => temporalPositions.indexOf(position) + 1),
      prompt: `${context} Lectura: ${labels}. ¿Cómo influye ${cardName(cardId)} en la ${positionNames[targetPosition]} al relacionarla con las otras dos cartas?`,
    }, index + temporalPositions.indexOf(targetPosition), `Las cartas en ${positionNames[linked[0]!] } y ${positionNames[linked[1]!] } aportan ${profile(cards.find((item) => item.position === linked[0])!.cardId).reading} y ${profile(cards.find((item) => item.position === linked[1])!.cardId).reading}; juntas dan contexto a la ${positionNames[targetPosition]}.`)
  })
}

export function getCelticExercises(cardId: string, targetPosition: number): CardExercise[] {
  if (!Number.isInteger(targetPosition) || targetPosition < 1 || targetPosition > 10) throw new Error(`Invalid Celtic position: ${targetPosition}`)
  const own = profile(cardId)
  return celticScenes[targetPosition]!.map((context, index) => {
    const companionCards = own.companions.filter((id) => id !== cardId).slice(0, 9)
    if (companionCards.length !== 9) throw new Error(`Profile must provide nine distinct companions: ${cardId}`)
    let companionIndex = 0
    const cards = Array.from({ length: 10 }, (_, offset) => {
      const position = offset + 1
      return position === targetPosition
        ? { position, cardId }
        : { position, cardId: companionCards[companionIndex++]! }
    })
    const labels = cards.map((item) => `${item.position}. ${celticPositions[item.position - 1]}: ${cardName(item.cardId)}`).join(' | ')
    const linked = linkedPositions[targetPosition - 1]!
    return compose({
      id: `${cardId}-celtic-${targetPosition}-${index + 1}`, scenarioId: `position-${targetPosition}-${index + 1}`, scopeId: `${cardId}-celtic-${targetPosition}`,
      spread: 'celtic', targetCardId: cardId, targetPosition, cards, linkedPositions: linked,
      prompt: `${context} Cruz Celta: ${labels}. Interpreta ${cardName(cardId)} en ${celticPositions[targetPosition - 1]} y contrástala con las posiciones ${linked.join(' y ')} para responder al caso.`,
    }, index + targetPosition, `La relación con ${cardName(cards[linked[0]! - 1]!.cardId)} y ${cardName(cards[linked[1]! - 1]!.cardId)} matiza la posición: ${profile(cards[linked[0]! - 1]!.cardId).reading}; además, ${profile(cards[linked[1]! - 1]!.cardId).reading}.`, true)
  })
}

export function createCardLesson(cardId: string, difficulty: LessonDifficulty): Lesson {
  const level = difficulty === 'basic' ? 1 : difficulty === 'intermediate' ? 2 : 3
  const lesson: Lesson = {
    id: `${cardId}-${difficulty}`, cardId, level, difficulty,
    eyebrow: difficulty === 'basic' ? 'Una carta' : difficulty === 'intermediate' ? 'Lectura temporal' : 'Cruz Celta',
    title: '', intro: '', estimatedMinutes: 5, completionTitle: 'Práctica completada',
    completionCopy: 'Cada lectura es una invitación a observar, preguntar y considerar el contexto.', questions: [],
  }
  const titles: Record<LessonDifficulty, string> = {
    basic: cardId === 'fool' ? 'Reconoce el comienzo' : `Reconoce el sentido de ${cardName(cardId)}`,
    intermediate: cardId === 'magician' ? 'Pon la intención en práctica' : `Relaciona ${cardName(cardId)} con una situación`,
    advanced: cardId === 'fool' ? 'Sitúa su mensaje' : `Integra ${cardName(cardId)} en una lectura`,
  }
  lesson.title = titles[difficulty]
  lesson.intro = difficulty === 'basic' ? 'Interpreta el símbolo en una situación concreta, sin convertirlo en una predicción.' : difficulty === 'intermediate' ? 'Relaciona pasado, presente y posibilidad futura con atención al contexto.' : 'Lee una posición junto con otras dos cartas de una Cruz Celta completa.'
  Object.defineProperty(lesson, 'questions', {
    enumerable: true,
    get: () => {
      const bank = difficulty === 'basic'
        ? getSingleCardExercises(cardId).slice(0, 5)
        : difficulty === 'intermediate'
          ? getTemporalExercises(cardId, 'present').slice(0, 5)
          : [1, 2, 3, 4, 5].map((position) => getCelticExercises(cardId, position)[0]!)
      return bank.map((exercise): LessonQuestion => ({ id: exercise.id, prompt: exercise.prompt, choices: exercise.choices, explanation: exercise.explanation, source: exercise.sources[0]! }))
    },
  })
  return lesson
}
