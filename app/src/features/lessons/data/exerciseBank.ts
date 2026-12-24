import { singleScenes } from './exerciseScenes'
import { temporalScenes, celticScenes } from './spreadScenes'
import { cardsById, lexiconsById, reversedPracticeById } from './cards/cardRegistry'
import { reversedSingleScenes, reversedTemporalScenes } from './reversedScenes'
import type { CardExercise, CardReading, ExerciseFormat, Lesson, LessonDifficulty, TemporalPosition } from './types'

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
type ExerciseInput = Omit<CardExercise, 'choices' | 'sources'>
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
    choices: [...choices.slice(rotation), ...choices.slice(0, rotation)],
    sources: [source(input.targetCardId), ...supportingIds.map(source), ...(input.orientation === 'reversed' ? [{ title: 'Lecturas de cartas invertidas — Labyrinthos', url: 'https://labyrinthos.co/blogs/learn-tarot-with-labyrinthos-academy/how-to-interpret-reversed-tarot-cards' }] : []), ...(input.spread === 'celtic' ? [{ title: 'Las diez posiciones de la Cruz Celta — Joan Bunning', url: 'https://www.learntarot.com/chcc.htm' }] : [])],
  }
}

// Four teaching formats are deliberately distributed 4/4/4/3 in each basic bank.
const singleFormats: readonly ExerciseFormat[] = [
  'direct', 'consultation', 'decision', 'reader', 'direct',
  'consultation', 'decision', 'reader', 'direct', 'consultation',
  'decision', 'reader', 'direct', 'consultation', 'decision',
]

const singleQuestions = [
  '¿Qué orientación ofrece la carta para empezar el huerto?',
  '¿Qué consejo darías a la pareja a partir de esta carta?',
  '¿Qué paso sugiere la carta a Marta antes de aceptar?',
  '¿Qué mensaje de la carta transmitirías a Iván?',
  '¿Qué lectura propone la carta para el desacuerdo?',
  '¿Qué consejo ofrece la carta a Elena para sostener la preparación?',
  '¿Qué acción sugiere la carta a Raúl al terminar el contrato?',
  '¿Qué mensaje de la carta transmitirías a Nora?',
  '¿Qué orientación ofrece la carta ante el mensaje?',
  '¿Qué consejo darías a los compañeros según la carta?',
  '¿Qué paso sugiere la carta al grupo tras perder el local?',
  '¿Qué mensaje de la carta transmitirías a Clara?',
  '¿Qué criterio destaca la carta para la decisión?',
  '¿Qué le aconseja esta carta a Sofía tras el rechazo?',
  '¿Qué paso sugiere la carta a Valeria antes de la mudanza?',
]

// Rotate the contrasting archetypes across scenes rather than repeating one pair.
// The first pair is the card's curated contrast; companions broaden later comparisons.
const contrastOffsets = [0, 2, 4, 6, 8, 1, 3, 5, 7, 2, 4, 6, 0, 0, 3]

export function getSingleCardExercises(cardId: string): CardExercise[] {
  const own = lexicon(cardId)
  const pool = [...new Set([...own.contrasts, ...own.companions])].filter((id) => id !== cardId)
  return singleScenes.map((scene, index) => {
    const answer = own.singleAnswers[index]!
    const offset = contrastOffsets[index]! % pool.length
    const alternatives = [pool[offset]!, pool[(offset + 1) % pool.length]!].map((id) => {
      const other = lexicon(id).singleAnswers[index]!
      return {
        label: other.label,
        rationale: `«${cardName(id)}» pone el acento en ${reading(id).theme}; «${cardName(cardId)}», en ${own.reading.theme}. ${other.rationale}`,
      }
    })
    return compose({
      id: `${cardId}-single-${index + 1}`, scenarioId: `single-${index + 1}`, scopeId: `${cardId}-basic`, spread: 'single',
      targetCardId: cardId, targetPosition: 1, cards: [{ position: 1, cardId }], linkedPositions: [],
      context: `${scene} En la lectura aparece ${cardName(cardId)}.`,
      question: singleQuestions[index]!, format: singleFormats[index]!,
    }, [answer, ...alternatives])
  })
}

function temporalCards(cardId: string, index: number, target: TemporalPosition): CardExercise['cards'] {
  const pool = lexicon(cardId).companions.filter((id) => id !== cardId)
  const offset = index + temporalPositions.indexOf(target) * 3
  const first = offset % pool.length
  const second = (first + 1 + Math.floor(index / pool.length)) % pool.length
  const others = [pool[first]!, pool[second]!]
  const assigned = Object.fromEntries(temporalPositions.map((position) => [position, position === target ? cardId : others.shift()])) as Record<TemporalPosition, string>
  return temporalPositions.map((position) => ({ position, cardId: assigned[position] }))
}

type ReadingPosition = { position: string; cardId: string; role: number }

function reading(cardId: string): CardReading {
  return lexicon(cardId).reading
}

// A position changes the question asked of a card: an obstacle is not a prediction.
function celticClause(role: number, cardId: string): string {
  const { theme, resource, risk, past, future, challenge } = reading(cardId)
  switch (role) {
    case 1: return `La situación se centra en ${theme}`
    case 2: return `El reto es ${challenge}`
    case 3: return `La raíz apunta hacia ${theme}`
    case 4: return `Antes, ${past}`
    case 5: return `El objetivo prioriza ${resource}`
    case 6: return `En el próximo paso, ${future}`
    case 7: return `La postura prioriza ${resource}`
    case 8: return `El entorno pone el foco en ${theme}`
    case 9: return `La esperanza se centra en ${resource}, pero preocupa ${risk}`
    default: return `Como resultado posible, ${future}`
  }
}

function temporalClause(role: number, cardId: string): string {
  const meaning = reading(cardId)
  if (role === 0) return `Lo vivido indica que ${meaning.past}`
  if (role === 1) return `Hoy, ${meaning.present}`
  return `Más adelante, ${meaning.future}`
}

function lowerFirst(sentence: string) {
  return sentence.charAt(0).toLocaleLowerCase('es') + sentence.slice(1)
}

function narrativeAnswers(positions: ReadingPosition[], spread: 'temporal' | 'celtic', targetIndex: number, topic: string): Answer[] {
  const otherIndices = positions.map((_, i) => i).filter((i) => i !== targetIndex)
  const render = (role: number, id: string) => spread === 'temporal' ? temporalClause(role, id) : celticClause(role, id)
  return [0, 1, 2].map((mode) => {
    const assigned = positions.map((item) => item.cardId)
    const swap = mode === 0 ? [] : [targetIndex, otherIndices[mode - 1]!]
    if (swap.length) {
      const [a, b] = swap as [number, number]
      ;[assigned[a], assigned[b]] = [assigned[b]!, assigned[a]!]
    }
    const clauses = positions.map((item, i) => render(item.role, assigned[i]!))
    const label = spread === 'temporal'
      ? `En ${topic}, ${lowerFirst(clauses[0]!)}; ${lowerFirst(clauses[1]!)}. ${clauses[2]}.`
      : `En ${topic}, ${lowerFirst(clauses[0]!)}. A la vez, ${lowerFirst(clauses[1]!)}. ${clauses[2]}.`
    let rationale: string
    if (mode === 0) {
      if (spread === 'temporal') {
        const focus = positions[targetIndex]!
        const adjacent = targetIndex === 0 ? 1 : 0
        const purpose = [
          'El pasado aporta un antecedente, no una causa inevitable',
          'El presente describe lo que está activo, no un resultado',
          'El futuro señala una posibilidad, no una certeza',
        ][focus.role]
        const linked = positions[adjacent]!
        rationale = `${purpose}. «${cardName(focus.cardId)}» pone el foco en ${reading(focus.cardId).theme}; «${cardName(linked.cardId)}» añade ${reading(linked.cardId).theme}.`
      } else {
        const focus = positions[targetIndex]!
        const { theme, resource, risk, past, future, challenge } = reading(focus.cardId)
        const purpose = [
          '', `La situación actual se centra en ${theme}`,
          `El desafío pide ${challenge}`,
          `La raíz sitúa ${theme} en el origen`,
          `Lo anterior aporta un antecedente: ${past}`,
          `El objetivo prioriza ${resource}`,
          `El desarrollo es posible, no seguro: ${future}`,
          `La postura prioriza ${resource}`,
          `El entorno destaca ${theme}`,
          `La expectativa combina ${resource} con la inquietud por ${risk}`,
          `El resultado no está fijado: ${future}`,
        ][focus.role]
        const linked = positions[otherIndices[0]!]!
        rationale = `${purpose}. «${cardName(linked.cardId)}» matiza la lectura desde «${linked.position}»: ${reading(linked.cardId).theme}.`
      }
    } else {
      const focus = positions[targetIndex]!
      const misplaced = positions.find((item) => item.cardId === assigned[targetIndex])!
      rationale = `«${cardName(misplaced.cardId)}» está en «${misplaced.position}»; en «${focus.position}» está «${cardName(focus.cardId)}». ${render(focus.role, focus.cardId)}.`
    }
    return { label, rationale }
  })
}

export function getTemporalExercises(cardId: string, targetPosition: TemporalPosition): CardExercise[] {
  lexicon(cardId)
  return temporalScenes[targetPosition].map((scene, index) => {
    const cards = temporalCards(cardId, index, targetPosition)
    const targetIndex = temporalPositions.indexOf(targetPosition)
    const positions = cards.map((card, role) => ({
      position: positionNames[card.position as TemporalPosition], cardId: card.cardId, role,
    }))
    return compose({
      id: `${cardId}-temporal-${targetPosition}-${index + 1}`, scenarioId: `${targetPosition}-${index + 1}`, scopeId: `${cardId}-intermediate`,
      spread: 'temporal', targetCardId: cardId, targetPosition, cards,
      linkedPositions: temporalPositions.filter((position) => position !== targetPosition).map((position) => temporalPositions.indexOf(position) + 1),
      context: `${scene.context} En «${positionNames[targetPosition]}» aparece ${cardName(cardId)}.`,
      question: scene.question, format: scene.format,
    }, narrativeAnswers(positions, 'temporal', targetIndex, scene.topic))
  })
}

export function getCelticExercises(cardId: string, targetPosition: number): CardExercise[] {
  if (!Number.isInteger(targetPosition) || targetPosition < 1 || targetPosition > 10) throw new Error(`Invalid Celtic position: ${targetPosition}`)
  const own = lexicon(cardId)
  const usedLinkPairs = new Set<string>()
  return celticScenes[targetPosition]!.map((scene, index) => {
    const linked = [...celticLinkOptions[targetPosition - 1]![index]!]
    const cards = createCelticSpread(cardId, targetPosition, own.companions.filter((id) => id !== cardId), linked, index, usedLinkPairs)
    const positions = [targetPosition, ...linked].map((role) => ({
      position: celticPositions[role - 1]!, cardId: cards[role - 1]!.cardId, role,
    }))
    return compose({
      id: `${cardId}-celtic-${targetPosition}-${index + 1}`, scenarioId: `position-${targetPosition}-${index + 1}`, scopeId: `${cardId}-advanced`,
      spread: 'celtic', targetCardId: cardId, targetPosition, cards, linkedPositions: linked,
      context: `${scene.context} En «${celticPositions[targetPosition - 1]}» aparece ${cardName(cardId)}.`,
      question: scene.question, format: scene.format,
    }, narrativeAnswers(positions, 'celtic', 0, scene.topic))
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

function reversedProfile(cardId: string) {
  const profile = reversedPracticeById[cardId]
  if (!profile) throw new Error(`Missing reversed practice profile: ${cardId}`)
  return profile
}

function reversedSingles(cardId: string): CardExercise[] {
  const profile = reversedProfile(cardId)
  const pool = [...new Set([...lexicon(cardId).contrasts, ...lexicon(cardId).companions])].filter((id) => id !== cardId)
  return reversedSingleScenes.map((scene, index) => {
    const alternatives = [pool[index % pool.length]!, pool[(index + 1) % pool.length]!].map((id) => {
      const other = reversedProfile(id).answers[index]!
      return { label: other.label, rationale: `Esta lectura pone el foco en «${cardName(id)}»: ${other.rationale} Para la carta invertida, ${lowerFirst(profile.answers[index]!.rationale)}` }
    })
    return compose({
      id: `${cardId}-single-reversed-${index + 1}`, scenarioId: `single-reversed-${index + 1}`,
      scopeId: `${cardId}-basic`, spread: 'single', targetCardId: cardId, orientation: 'reversed',
      targetPosition: 1, cards: [{ position: 1, cardId, orientation: 'reversed' }], linkedPositions: [],
      context: `${scene.context} En la lectura aparece la carta «${cardName(cardId)}» invertida.`,
      question: scene.question, format: scene.format,
    }, [profile.answers[index]!, ...alternatives])
  })
}

function reversedTemporal(cardId: string, target: TemporalPosition): CardExercise[] {
  const profile = reversedProfile(cardId)
  return reversedTemporalScenes[target].map((scene, index) => {
    const cards = temporalCards(cardId, index, target).map((card) => card.cardId === cardId ? { ...card, orientation: 'reversed' as const } : card)
    const targetIndex = temporalPositions.indexOf(target)
    const ids = cards.map((card) => card.cardId)
    const others = ids.map((_, i) => i).filter((i) => i !== targetIndex)
    const render = (role: number, id: string) => {
      const value = id === cardId ? profile : reading(id)
      return role === 0 ? `Lo vivido indica que ${value.past}` : role === 1 ? `Hoy, ${value.present}` : `Más adelante, ${value.future}`
    }
    const answers = [0, 1, 2].map((mode) => {
      const assigned = [...ids]
      if (mode > 0) {
        const other = others[mode - 1]!
        ;[assigned[targetIndex], assigned[other]] = [assigned[other]!, assigned[targetIndex]!]
      }
      const clauses = assigned.map((id, role) => render(role, id))
      const label = `${clauses[0]}; ${lowerFirst(clauses[1]!)}. ${clauses[2]}.`
      const misplaced = ids.indexOf(assigned[targetIndex]!)
      const rationale = mode === 0
        ? `En «${positionNames[target]}», la carta «${cardName(cardId)}» invertida señala que ${profile[target === 'past' ? 'past' : target === 'present' ? 'present' : 'future']}. Las otras cartas aportan contexto, no sustituyen esa posición.`
        : `«${cardName(assigned[targetIndex]!)}» está en «${positionNames[temporalPositions[misplaced]!]}»; la carta «${cardName(cardId)}» invertida está en «${positionNames[target]}». ${render(targetIndex, cardId)}.`
      return { label, rationale }
    })
    return compose({
      id: `${cardId}-temporal-${target}-reversed-${index + 1}`, scenarioId: `${target}-reversed-${index + 1}`,
      scopeId: `${cardId}-intermediate`, spread: 'temporal', targetCardId: cardId, orientation: 'reversed',
      targetPosition: target, cards, linkedPositions: others.map((i) => i + 1),
      context: `${scene.context} En «${positionNames[target]}» aparece ${cardName(cardId)} invertida.`,
      question: scene.question, format: scene.format,
    }, answers)
  })
}

export function getLessonExerciseBank(cardId: string, difficulty: LessonDifficulty): CardExercise[] {
  if (difficulty === 'basic') return [...getSingleCardExercises(cardId), ...reversedSingles(cardId)]
  if (difficulty === 'intermediate') return temporalPositions.flatMap((position) => [...getTemporalExercises(cardId, position), ...reversedTemporal(cardId, position)])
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
