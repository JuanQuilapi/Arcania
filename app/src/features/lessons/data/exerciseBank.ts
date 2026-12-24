import { singleScenes, temporalScenes, celticScenes } from './exerciseScenes'
import { cardsById, lexiconsById } from './cards/cardRegistry'
import type { CardExercise, Lesson, LessonDifficulty, TemporalPosition } from './types'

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
function directedCardName(cardId: string) {
  return ('a ' + cardName(cardId)).replace(/^a El /, 'al ').replace(/^a La /, 'a la ')
}
function lexicon(cardId: string) {
  const found = lexiconsById[cardId]
  if (!found) throw new Error(`Missing exercise lexicon: ${cardId}`)
  return found
}
type ExerciseInput = Omit<CardExercise, 'choices' | 'sources' | 'explanation' | 'prompt'>
type Answer = { label: string; rationale: string }

function compose(input: ExerciseInput, answers: Answer[]): CardExercise {
  const rotation = [...input.id].reduce((sum, character) => sum + character.charCodeAt(0), 0) % answers.length
  const choices = answers.map((answer, index) => ({ ...answer, correct: index === 0 }))
  const supportingCards = input.spread === 'celtic'
    ? input.cards.filter((card) => input.linkedPositions.includes(Number(card.position)))
    : input.spread === 'temporal' ? input.cards : []
  const supportingIds = [...new Set(supportingCards.map((card) => card.cardId))]
    .filter((id) => id !== input.targetCardId)
  return {
    ...input,
    prompt: `${input.context} ${input.question}`,
    choices: [...choices.slice(rotation), ...choices.slice(0, rotation)],
    explanation: answers[0]!.rationale,
    sources: [source(input.targetCardId), ...supportingIds.map(source), ...(input.spread === 'celtic' ? [{ title: 'Las diez posiciones de la Cruz Celta — Joan Bunning', url: 'https://www.learntarot.com/chcc.htm' }] : [])],
  }
}

function questionFor(index: number, name: string): string {
  return [
    `¿Qué respuesta refleja mejor la orientación de «${name}»?`,
    `¿Qué consejo darías en la consulta con «${name}»?`,
    `¿Qué paso concreto sugiere «${name}» antes de aceptar?`,
    `¿Qué orientación explicarías como tarotista con «${name}»?`,
    `¿Cómo leerías el desacuerdo desde «${name}»?`,
    `¿Qué consejo darías para sostener la meta con «${name}»?`,
    `¿Qué acción sugiere «${name}» al cerrar esta etapa?`,
    `¿Cómo explicarías la propuesta a la luz de «${name}»?`,
    `¿Qué señala «${name}» antes de interpretar el mensaje?`,
    `¿Qué consejo darías para revisar el compromiso con «${name}»?`,
    `¿Qué cambio concreto propone «${name}» para el taller?`,
    `¿Cómo explicarías el aprendizaje desde «${name}»?`,
    `¿Qué criterio destaca «${name}» para elegir?`,
    '¿Qué consejo darías para afrontar la decepción?',
    `¿Qué orientación explicarías ante la mudanza con «${name}»?`,
  ][index]!
}

export function getSingleCardExercises(cardId: string): CardExercise[] {
  const own = lexicon(cardId)
  const name = cardName(cardId)
  return singleScenes.map((scene, index) => {
    const alternativeIds = cardId === 'chariot' && index === 13
      ? ['hermit', 'temperance'] : [...own.contrasts]
    const isChariotRecovery = cardId === 'chariot' && index === 13
    const context = `${scene} En la lectura aparece ${name}.`
    const question = isChariotRecovery ? '¿Cómo puede Sofía recuperar su rumbo?' : questionFor(index, name)
    const correct = isChariotRecovery
      ? 'Elegiría una meta concreta para la próxima solicitud y ajustaría su estrategia según lo aprendido.'
      : own.singleAnswers[index]!
    const correctRationale = isChariotRecovery
      ? 'El Carro destaca la dirección elegida: Sofía puede orientar su siguiente intento sin controlar la contratación.'
      : `${name} destaca ${own.facets[index % 6]}; ${own.tension}.`
    const alternatives = alternativeIds.map((id, alternativeIndex) => {
      const other = lexicon(id)
      const label = isChariotRecovery
        ? ['Tomaría tiempo para revisar a solas qué aprendió del rechazo.', 'Ajustaría el ritmo de búsqueda para equilibrar descanso y esfuerzo.'][alternativeIndex]!
        : other.singleAnswers[index]!
      const contrast = isChariotRecovery
        ? ['El Ermitaño pone el acento en la reflexión y la orientación interior.', 'La Templanza busca equilibrio mediante ajustes graduales.'][alternativeIndex]!
        : `${cardName(id)} destaca ${other.facets[index % 6]}.`
      return {
        label,
        rationale: isChariotRecovery
          ? `${contrast} Aquí el foco es elegir la dirección de la próxima solicitud, no ${alternativeIndex === 0 ? 'hacer una pausa para reflexionar' : 'regular el ritmo de búsqueda'}.`
          : `${contrast} Esa no es la orientación principal aquí: ${name} destaca ${own.facets[index % 6]}.`,
      }
    })
    return compose({
      id: `${cardId}-single-${index + 1}`, scenarioId: `single-${index + 1}`, scopeId: `${cardId}-basic`, spread: 'single',
      targetCardId: cardId, targetPosition: 1, cards: [{ position: 1, cardId }], linkedPositions: [], context, question,
    }, [{ label: correct, rationale: correctRationale }, ...alternatives])
  })
}

function temporalCards(cardId: string, index: number, target: TemporalPosition): CardExercise['cards'] {
  const pool = lexicon(cardId).companions.filter((id) => id !== cardId)
  const offset = index + temporalPositions.indexOf(target) * 3
  const others = pool.slice(offset % pool.length).concat(pool.slice(0, offset % pool.length)).slice(0, 2)
  const assigned = Object.fromEntries(temporalPositions.map((position) => [position, position === target ? cardId : others.shift()])) as Record<TemporalPosition, string>
  return temporalPositions.map((position) => ({ position, cardId: assigned[position] }))
}

type Meaning = { cardId: string; facet: string }
type PositionedMeaning = { position: string; meaning: Meaning }

function meaning(cardId: string, index: number): Meaning {
  return { cardId, facet: lexicon(cardId).facets[index % 6]! }
}

function variants(original: PositionedMeaning[], targetIndex: number, contrastId: string, index: number): Answer[] {
  return [0, 1, 2].map((mode) => {
    const assigned = original.map((item) => ({ ...item }))
    const firstOther = (targetIndex + 1) % 3
    const secondOther = (targetIndex + 2) % 3
    if (mode === 1) {
      [assigned[firstOther]!.meaning, assigned[secondOther]!.meaning] =
        [assigned[secondOther]!.meaning, assigned[firstOther]!.meaning]
    }
    if (mode === 2) {
      if (index % 2) assigned[targetIndex]!.meaning = meaning(contrastId, index + targetIndex)
      else [assigned[targetIndex]!.meaning, assigned[firstOther]!.meaning] =
        [assigned[firstOther]!.meaning, assigned[targetIndex]!.meaning]
    }
    const label = assigned.map(({ position, meaning: facet }, i) => `${position} (${cardName(original[i]!.meaning.cardId)}): ${facet.facet}`).join('; ') + '.'
    const differences = assigned.flatMap(({ position, meaning: proposed }, i) => {
      const actual = original[i]!.meaning
      if (proposed.cardId === actual.cardId) return []
      return [`En «${position}», ${proposed.facet} corresponde ${directedCardName(proposed.cardId)}; la carta real, ${cardName(actual.cardId)}, invita a ${actual.facet}.`]
    })
    const rationale = mode === 0
      ? original.map(({ position, meaning: facet }) => `${cardName(facet.cardId)} en ${position} invita a ${facet.facet}.`).join(' ')
      : differences.join(' ')
    return { label, rationale }
  })
}

export function getTemporalExercises(cardId: string, targetPosition: TemporalPosition): CardExercise[] {
  const own = lexicon(cardId)
  return temporalScenes[targetPosition].map((scene, index) => {
    const cards = temporalCards(cardId, index, targetPosition)
    const targetIndex = temporalPositions.indexOf(targetPosition)
    const original = cards.map((card, i) => ({
      position: positionNames[card.position as TemporalPosition],
      meaning: meaning(card.cardId, index + i + targetIndex),
    }))
    const context = `${scene} En el ${positionNames[targetPosition]} aparece ${cardName(cardId)}.`
    const focus = temporalFocus[targetPosition][index]!
    const question = [
      `¿Qué lectura conecta los tres momentos al valorar ${focus}?`,
      `¿Qué consejo ofrecerías sobre ${focus} al relacionar las tres cartas?`,
      `¿Qué secuencia ayudaría a comprender ${focus} sin dar por seguro el futuro?`,
      `¿Cómo explicarías la relación temporal en torno a ${focus}?`,
    ][index % 4]!
    return compose({
      id: `${cardId}-temporal-${targetPosition}-${index + 1}`, scenarioId: `${targetPosition}-${index + 1}`, scopeId: `${cardId}-intermediate`,
      spread: 'temporal', targetCardId: cardId, targetPosition, cards,
      linkedPositions: temporalPositions.filter((position) => position !== targetPosition).map((position) => temporalPositions.indexOf(position) + 1),
      context, question,
    }, variants(original, targetIndex, own.contrasts[0], index))
  })
}

export function getCelticExercises(cardId: string, targetPosition: number): CardExercise[] {
  if (!Number.isInteger(targetPosition) || targetPosition < 1 || targetPosition > 10) throw new Error(`Invalid Celtic position: ${targetPosition}`)
  const own = lexicon(cardId)
  const usedLinkPairs = new Set<string>()
  return celticScenes[targetPosition]!.map((scene, index) => {
    const linked = [...celticLinkOptions[targetPosition - 1]![index]!]
    const cards = createCelticSpread(cardId, targetPosition, own.companions.filter((id) => id !== cardId), linked, index, usedLinkPairs)
    const original = [targetPosition, ...linked].map((position, i) => ({
      position: celticPositions[position - 1]!,
      meaning: meaning(cards[position - 1]!.cardId, index + (i === 0 ? 0 : i)),
    }))
    const context = `${scene} En la Cruz Celta, ${cardName(cardId)} aparece en «${celticPositions[targetPosition - 1]}».`
    const focus = celticFocus[targetPosition]![index]!
    const question = [
      `¿Cómo aclaran las cartas vinculadas ${focus}?`,
      `¿Qué consejo darías sobre ${focus} al relacionar estas posiciones?`,
      `¿Qué lectura ayuda a comprender ${focus} en este caso?`,
      `¿Cómo explicarías el papel de esta carta al valorar ${focus}?`,
    ][index]!
    return compose({
      id: `${cardId}-celtic-${targetPosition}-${index + 1}`, scenarioId: `position-${targetPosition}-${index + 1}`, scopeId: `${cardId}-advanced`,
      spread: 'celtic', targetCardId: cardId, targetPosition, cards, linkedPositions: linked, context, question,
    }, variants(original, 0, own.contrasts[0], index))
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
    title: '', intro: '', estimatedMinutes: 5,
  }
  const titles: Record<LessonDifficulty, string> = {
    basic: cardId === 'fool' ? 'Reconoce el comienzo' : `Reconoce el sentido de ${cardName(cardId)}`,
    intermediate: cardId === 'magician' ? 'Pon la intención en práctica' : `Relaciona ${cardName(cardId)} con una situación`,
    advanced: cardId === 'fool' ? 'Sitúa su mensaje' : `Integra ${cardName(cardId)} en una lectura`,
  }
  lesson.title = titles[difficulty]
  lesson.intro = difficulty === 'basic' ? 'Interpreta el símbolo en una situación concreta, sin convertirlo en una predicción.' : difficulty === 'intermediate' ? 'Relaciona pasado, presente y posibilidad futura con atención al contexto.' : 'Lee una posición junto con otras dos cartas de una Cruz Celta completa.'
  return lesson
}
