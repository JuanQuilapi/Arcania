import { cardsById, lexiconsById } from './cards/cardRegistry'
import type { CardExercise, Lesson, LessonDifficulty, LessonQuestion, TemporalPosition } from './types'

const temporalPositions: TemporalPosition[] = ['past', 'present', 'possible-future']
const positionNames: Record<TemporalPosition, string> = {
  past: 'pasado', present: 'presente', 'possible-future': 'futuro posible',
}
const celticPositions = [
  'situación central', 'desafío', 'raíz', 'pasado', 'objetivo consciente',
  'próximo desarrollo', 'postura personal', 'entorno', 'esperanzas o temores', 'resultado posible',
]
const celticLinkOptions: readonly (readonly (readonly [number, number])[])[] = [
  [[2, 3], [4, 5], [6, 7], [8, 10]], [[1, 6], [3, 7], [5, 8], [9, 10]],
  [[1, 4], [2, 5], [7, 8], [9, 10]], [[3, 5], [1, 6], [7, 9], [8, 10]],
  [[1, 4], [2, 6], [7, 9], [8, 10]], [[1, 7], [2, 4], [3, 5], [8, 10]],
  [[1, 8], [2, 6], [3, 9], [5, 10]], [[7, 1], [2, 6], [3, 5], [4, 10]],
  [[5, 6], [1, 7], [2, 8], [3, 10]], [[1, 6], [2, 7], [3, 8], [4, 9]],
]

const singleSituations = [
  ['Al iniciar un proyecto con información incompleta', '¿Qué primer paso expresa mejor la orientación de la carta?'],
  ['Al revisar un vínculo que está cambiando', '¿Qué lectura respeta tanto la conexión como la libertad de cada persona?'],
  ['Al decidir si aceptar una responsabilidad nueva', '¿Qué debería considerar antes de comprometerse?'],
  ['Al atravesar una pausa en un proceso creativo', '¿Qué corrección evita confundir la pausa con un fracaso?'],
  ['Al conversar sobre un desacuerdo familiar', '¿Qué respuesta ayuda a comprender la situación sin anticipar el resultado?'],
  ['Al evaluar una meta que exige constancia', '¿Qué actitud permite sostener el esfuerzo sin perder de vista sus límites?'],
  ['Al cerrar una etapa laboral', '¿Qué puede continuar después de que esta etapa concluya?'],
  ['Al recibir una propuesta inesperada', '¿Qué criterio ayuda a evaluar la propuesta antes de aceptarla?'],
  ['Al buscar claridad después de una tensión', '¿Qué acción ayuda a distinguir una impresión de una conclusión respaldada?'],
  ['Al sostener un compromiso compartido', '¿Qué detalle conviene conversar para que el acuerdo sea sostenible?'],
  ['Al notar que un plan dejó de funcionar', '¿Qué ajuste responde a la dificultad sin repetir el mismo enfoque?'],
  ['Al aprender una habilidad nueva', '¿Qué práctica representa una respuesta activa a la situación?'],
  ['Al elegir entre dos prioridades importantes', '¿Qué criterio de elección refleja una lectura consciente?'],
  ['Al recuperarse de una decepción', '¿Qué respuesta reconoce la dificultad y conserva la capacidad de actuar?'],
  ['Al considerar una transición significativa', '¿Qué opción reconoce el cambio sin presentarlo como un desenlace seguro?'],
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

const temporalFocus: Record<TemporalPosition, readonly string[]> = {
  past: [
    'el aprendizaje de la conversación', 'la decisión que condicionó el proyecto', 'el hábito que sigue influyendo',
    'el acuerdo que ayudó a la familia', 'la expectativa que ahora necesita revisión', 'los recursos de la iniciativa anterior',
    'la experiencia que cambió los límites', 'lo aprovechable del intento anterior', 'el cierre que abrió otra posibilidad',
    'la tensión que aún no se comprende',
  ],
  present: [
    'el reparto actual de responsabilidades', 'las prioridades en conflicto', 'la relación entre descanso y meta',
    'el malentendido que requiere aclaración', 'la información todavía incompleta', 'los límites de la colaboración',
    'los motivos para cambiar de rumbo', 'los avances y obstáculos vigentes', 'la urgencia ante una decisión',
    'los compromisos que guían la elección',
  ],
  'possible-future': [
    'la apertura de una etapa incierta', 'la transición que se está preparando', 'la conversación que podría retomarse',
    'el posible cambio de rutina', 'los pasos futuros hacia la meta', 'el cierre de un compromiso',
    'las condiciones para colaborar', 'la integración de lo vivido', 'una posibilidad aún no confirmada',
    'la conversación que podría abrir otra opción',
  ],
}

const celticFocus: Record<number, readonly string[]> = {
  1: ['el cambio de rumbo', 'la negociación estancada', 'las prioridades tras la mudanza', 'la decisión familiar'],
  2: ['la resistencia al avance', 'la diferencia de criterios', 'la duda entre actuar y esperar', 'la tensión del diálogo'],
  3: ['el origen de la inquietud', 'la necesidad detrás del proyecto', 'la causa del desacuerdo', 'el peso de la experiencia anterior'],
  4: ['la etapa que aún influye', 'el precedente del método actual', 'el compromiso que cambió', 'el aprendizaje familiar'],
  5: ['el propósito de la conversación', 'la meta de la negociación', 'el objetivo propio frente a decisiones ajenas', 'el cambio que la familia desea'],
  6: ['el siguiente paso posible', 'el asunto que requerirá atención', 'lo que podría desarrollarse', 'la conversación pendiente'],
  7: ['la postura ante la situación', 'la relación entre estrategia y valores', 'la actitud que puede ajustarse', 'la participación propia en el conflicto'],
  8: ['las condiciones del entorno', 'los apoyos y las presiones', 'la respuesta del contexto', 'las circunstancias externas'],
  9: ['la diferencia entre esperanza y temor', 'las expectativas no expresadas', 'el miedo a repetir un error', 'el deseo que influye en la lectura'],
  10: ['el resultado condicionado por las acciones', 'la dirección del enfoque actual', 'el aprendizaje que puede integrarse', 'el desenlace todavía abierto'],
}

function cardName(cardId: string) {
  const found = cardsById[cardId]
  if (!found) throw new Error(`Unknown Major Arcana card: ${cardId}`)
  return found.name
}
function source(cardId: string) {
  const number = cardsById[cardId]?.number
  if (!number) throw new Error(`Missing card number: ${cardId}`)
  const page = number.padStart(2, '0')
  return { title: `Significado de «${cardName(cardId)}» — Joan Bunning`, url: `https://www.learntarot.com/maj${page}.htm` }
}
function lexicon(cardId: string) {
  const found = lexiconsById[cardId]
  if (!found) throw new Error(`Missing exercise lexicon: ${cardId}`)
  return found
}
function compose(input: Omit<CardExercise, 'choices' | 'sources' | 'explanation'>, labels: readonly string[], correctIndex: number, interpretation: string, withCelticSource = false): CardExercise {
  const choices = labels.map((label, index) => ({ label, correct: index === correctIndex }))
  const correct = labels[correctIndex]!
  const rotation = [...input.id].reduce((sum, character) => sum + character.charCodeAt(0), 0) % 3
  const rotated = [...choices.slice(rotation), ...choices.slice(0, rotation)]
  const adjustedCorrectIndex = (correctIndex - rotation + choices.length) % choices.length
  const supportingCards = input.spread === 'celtic'
    ? input.cards.filter((card) => input.linkedPositions.includes(Number(card.position)))
    : input.spread === 'temporal' ? input.cards : []
  const supportingIds = [...new Set(supportingCards.map((card) => card.cardId))]
    .filter((id) => id !== input.targetCardId)
  return {
    ...input,
    choices: rotated.map((choice, index) => ({ ...choice, correct: index === adjustedCorrectIndex })),
    explanation: `${correct} ${interpretation}`,
    sources: [source(input.targetCardId), ...supportingIds.map(source), ...(withCelticSource ? [{ title: 'Las diez posiciones de la Cruz Celta — Joan Bunning', url: 'https://www.learntarot.com/chcc.htm' }] : [])],
  }
}
function temporalCards(cardId: string, index: number, target: TemporalPosition): CardExercise['cards'] {
  const pool = lexicon(cardId).companions.filter((id) => id !== cardId)
  const offset = index + temporalPositions.indexOf(target) * 3
  const others = pool.slice(offset % pool.length).concat(pool.slice(0, offset % pool.length)).slice(0, 2)
  const assigned = Object.fromEntries(temporalPositions.map((position) => [position, position === target ? cardId : others.shift()])) as Record<TemporalPosition, string>
  return temporalPositions.map((position) => ({ position, cardId: assigned[position] }))
}

function temporalNarrative(cards: CardExercise['cards'], facetIndex: number, targetCardId: string, wrongMode = 0) {
  const meanings = cards.map((card) => lexicon(card.cardId).facets[(facetIndex + cards.findIndex((item) => item.cardId === card.cardId)) % 6]!)
  if (wrongMode === 1) [meanings[0], meanings[2]] = [meanings[2]!, meanings[0]!]
  if (wrongMode === 2) {
    if (facetIndex % 2 === 1) {
      const targetIndex = cards.findIndex((card) => card.cardId === targetCardId)
      const contrast = lexicon(targetCardId).contrasts[0]
      meanings[targetIndex] = lexicon(contrast).facets[(facetIndex + targetIndex) % 6]!
    } else {
      [meanings[1], meanings[2]] = [meanings[2]!, meanings[1]!]
    }
  }
  const [past, present, future] = meanings
  const format = facetIndex % 3
  if (format === 0) return `El pasado invita a ${past}; hoy conviene ${present}; el futuro posible permite ${future}.`
  if (format === 1) return `De lo vivido se aprende a ${past}; en el presente toca ${present}; hacia adelante se podría ${future}.`
  return `El antecedente muestra cómo ${past}; el presente pide ${present}; la posibilidad futura permite ${future}.`
}

export function getSingleCardExercises(cardId: string): CardExercise[] {
  const own = lexicon(cardId)
  const ownLexicon = lexicon(cardId)
  return singleSituations.map(([context, question], index) => {
    const alternatives = alternativeCardIds(own, index)
    const contrast = lexicon(own.contrasts[0])
    let prompt = `${context}. ${question} ${cardName(cardId)} ocupa el centro de la lectura.`
    if (index === 3) {
      prompt = `${context}, una lectura propone ${contrast.facets[0]}. ¿Qué ajuste acerca la interpretación a ${cardName(cardId)}?`
    } else if (index === 8) {
      prompt = `${context}, la carta plantea: ${ownLexicon.reflection} ¿Qué respuesta sería coherente con ${cardName(cardId)}?`
    } else if (index === 12) {
      prompt = `${context}, compara ${cardName(cardId)} con ${cardName(own.contrasts[0])}, que invita a ${contrast.facets[0]}. ¿Qué decisión expresa mejor el matiz de la primera carta?`
    }
    const feedback = [
      `La imagen —${ownLexicon.symbol}— orienta esta lectura. El matiz es que ${ownLexicon.tension}.`,
      `La acción que propone la carta es ${ownLexicon.action}. Recuerda que ${ownLexicon.cautions[0]}.`,
      `La pregunta de fondo es: ${ownLexicon.reflection} Recuerda que ${ownLexicon.cautions[1]}.`,
    ][index % 3]!
    return compose({
      id: `${cardId}-single-${index + 1}`, scenarioId: `single-${index + 1}`, scopeId: `${cardId}-basic`, spread: 'single',
      targetCardId: cardId, targetPosition: 1, cards: [{ position: 1, cardId }], linkedPositions: [], prompt,
    }, [ownLexicon.singleAnswers[index]!, ...alternatives.map((id) => lexicon(id).singleAnswers[index]!)], 0, feedback)
  })
}

function alternativeCardIds(own: ReturnType<typeof lexicon>, index: number): [string, string] {
  const pool = [...new Set([...own.contrasts, ...own.companions])]
  const offset = (index * 2) % pool.length
  return [pool[offset]!, pool[(offset + 1) % pool.length]!]
}

function temporalChoiceLabels(cards: CardExercise['cards'], index: number, targetCardId: string): string[] {
  return [0, 1, 2].map((mode) => temporalNarrative(cards, index % 6, targetCardId, mode))
}

export function getTemporalExercises(cardId: string, targetPosition: TemporalPosition): CardExercise[] {
  lexicon(cardId)
  return temporalScenes[targetPosition].map((context, index) => {
    const cards = temporalCards(cardId, index, targetPosition)
    const linked = temporalPositions.filter((position) => position !== targetPosition)
    const labels = cards.map((item) => `${positionNames[item.position as TemporalPosition]}: ${cardName(item.cardId)}`).join(' · ')
    const targetFacetIndex = (index % 6 + temporalPositions.indexOf(targetPosition)) % 6
    const targetFacet = lexicon(cardId).facets[targetFacetIndex]!
    return compose({
      id: `${cardId}-temporal-${targetPosition}-${index + 1}`, scenarioId: `${targetPosition}-${index + 1}`, scopeId: `${cardId}-intermediate`,
      spread: 'temporal', targetCardId: cardId, targetPosition, cards, linkedPositions: linked.map((position) => temporalPositions.indexOf(position) + 1),
      prompt: `${context} Lectura: ${labels}. ¿Qué secuencia relaciona el antecedente, la situación actual y una posibilidad futura sin convertirla en certeza?`,
    }, temporalChoiceLabels(cards, index, cardId), 0,
    `Al considerar ${temporalFocus[targetPosition][index]}, la carta en la posición «${positionNames[targetPosition]}» orienta a ${targetFacet}. El matiz es que ${lexicon(cardId).tension}; el futuro no está fijado.`)
  })
}

export function getCelticExercises(cardId: string, targetPosition: number): CardExercise[] {
  if (!Number.isInteger(targetPosition) || targetPosition < 1 || targetPosition > 10) throw new Error(`Invalid Celtic position: ${targetPosition}`)
  const own = lexicon(cardId)
  const ownLexicon = lexicon(cardId)
  const usedLinkPairs = new Set<string>()
  return celticScenes[targetPosition]!.map((context, index) => {
    const availableCompanions = own.companions.filter((id) => id !== cardId)
    const linked = [...celticLinkOptions[targetPosition - 1]![index]!]
    const cards = createCelticSpread(cardId, targetPosition, availableCompanions, linked, index, usedLinkPairs)
    const targetFacet = ownLexicon.facets[index % ownLexicon.facets.length]!
    const linkedCards = linked.map((position) => cards[position - 1]!)
    const linkedFacets = linkedCards.map((item, facetIndex) => lexicon(item.cardId).facets[(index + facetIndex + 1) % 6]!)
    const answerVariants = [0, 1, 2].map((mode) => {
      const facets = [targetFacet, ...linkedFacets]
      if (mode === 1) [facets[1], facets[2]] = [facets[2]!, facets[1]!]
      if (mode === 2) {
        if (index % 2 === 1) facets[0] = lexicon(own.contrasts[0]).facets[index % 6]!
        else [facets[0], facets[1]] = [facets[1]!, facets[0]!]
      }
      if (index % 3 === 0) {
        return `En ${celticPositions[targetPosition - 1]}, la lectura invita a ${facets[0]}; ${cardName(linkedCards[0]!.cardId)} en ${celticPositions[linked[0]! - 1]} orienta a ${facets[1]}, y ${cardName(linkedCards[1]!.cardId)} en ${celticPositions[linked[1]! - 1]} invita a ${facets[2]}.`
      }
      if (index % 3 === 1) {
        return `La posición ${targetPosition} pide ${facets[0]}; al leer ${cardName(linkedCards[1]!.cardId)} en ${celticPositions[linked[1]! - 1]} aparece la posibilidad de ${facets[2]}, mientras ${cardName(linkedCards[0]!.cardId)} invita a ${facets[1]}.`
      }
      return `El papel de la carta en ${celticPositions[targetPosition - 1]} es invitar a ${facets[0]}; en ${celticPositions[linked[0]! - 1]}, ${cardName(linkedCards[0]!.cardId)} orienta a ${facets[1]}, en contraste con ${cardName(linkedCards[1]!.cardId)} en ${celticPositions[linked[1]! - 1]}, que invita a ${facets[2]}.`
    })
    const promptLinks = linked.map((position, linkIndex) => `${celticPositions[position - 1]}: ${cardName(linkedCards[linkIndex]!.cardId)}`).join(' y ')
    return compose({
      id: `${cardId}-celtic-${targetPosition}-${index + 1}`, scenarioId: `position-${targetPosition}-${index + 1}`, scopeId: `${cardId}-advanced`,
      spread: 'celtic', targetCardId: cardId, targetPosition, cards, linkedPositions: linked,
      prompt: `${context} En la Cruz Celta, la posición «${celticPositions[targetPosition - 1]}» muestra ${cardName(cardId)}; relaciónala con ${promptLinks} para precisar su papel en el caso.`,
    }, answerVariants, 0,
    `Al considerar ${celticFocus[targetPosition]![index]}, la imagen —${ownLexicon.symbol}— sitúa el aporte de «${celticPositions[targetPosition - 1]}». El matiz es que ${ownLexicon.tension}. Pregúntate: ${ownLexicon.reflection}`, true)
  })
}

function createCelticSpread(
  cardId: string,
  targetPosition: number,
  companions: readonly string[],
  linked: readonly number[],
  sceneIndex: number,
  usedLinkPairs: Set<string>,
): CardExercise['cards'] {
  if (new Set(companions).size !== 9) throw new Error(`Profile must provide nine distinct companions: ${cardId}`)
  for (let attempt = 0; attempt < companions.length; attempt += 1) {
    const offset = (sceneIndex * 2 + attempt) % companions.length
    const rotated = [...companions.slice(offset), ...companions.slice(0, offset)]
    let companionIndex = 0
    const cards = Array.from({ length: 10 }, (_, index) => ({
      position: index + 1,
      cardId: index + 1 === targetPosition ? cardId : rotated[companionIndex++]!,
    }))
    const pair = linked.map((position) => cards[position - 1]!.cardId).sort().join('|')
    if (!usedLinkPairs.has(pair)) {
      usedLinkPairs.add(pair)
      return cards
    }
  }
  throw new Error(`Could not vary Celtic links for ${cardId} at position ${targetPosition}`)
}

export function getLessonExerciseBank(cardId: string, difficulty: LessonDifficulty): CardExercise[] {
  if (difficulty === 'basic') return getSingleCardExercises(cardId)
  if (difficulty === 'intermediate') return temporalPositions.flatMap((position) => getTemporalExercises(cardId, position))
  return Array.from({ length: 10 }, (_, index) => index + 1).flatMap((position) => getCelticExercises(cardId, position))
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
