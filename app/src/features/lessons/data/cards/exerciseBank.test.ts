import { describe, expect, it } from 'vitest'
import { cards, lexiconsById } from './cardRegistry'
import { createPracticeState, recordPracticeRound, selectPracticeExercises } from '../../domain/smartPractice'
import {
  createCardLesson,
  getLessonExerciseBank,
  getCelticExercises,
  getSingleCardExercises,
  getTemporalExercises,
} from '../exerciseBank'

const targetPositions = ['past', 'present', 'possible-future'] as const

function expectValidExercise(exercise: ReturnType<typeof getSingleCardExercises>[number], cardIds: Set<string>) {
  expect(exercise.id).toBeTruthy()
  expect(exercise.scenarioId).toBeTruthy()
  expect(exercise.choices).toHaveLength(3)
  expect(new Set(exercise.choices.map((choice) => choice.label)).size).toBe(3)
  expect(exercise.choices.filter((choice) => choice.correct)).toHaveLength(1)
  expect(exercise.choices.map((choice) => choice.label).every(Boolean)).toBe(true)
  expect(exercise.sources.length).toBeGreaterThan(0)
  expect(exercise.sources.every((source) => source.url.startsWith('https://'))).toBe(true)
  expect(exercise.cards.length).toBeGreaterThan(0)
  expect(exercise.cards.every((item) => cardIds.has(item.cardId))).toBe(true)
  expect(exercise.cards.some((item) => item.cardId === exercise.targetCardId)).toBe(true)
  expect(exercise.choices.every((choice) => !/copas|espadas|bastos|oros|paje|caballero|reina|rey/i.test(choice.label))).toBe(true)
  const prose = [exercise.context, exercise.question, ...exercise.choices.map((choice) => choice.label), ...exercise.sources.map((source) => source.title)].join(' ')
  expect(prose).not.toMatch(/\b(?:copas|espadas|bastos|oros|paje|caballero|reina|rey)\b/i)
  if (exercise.spread === 'single') expect(exercise.choices.filter((choice) => choice.correct).every((choice) => !choice.label.includes(cardNameFor(exercise.targetCardId)))).toBe(true)
}

function cardNameFor(cardId: string) {
  return cards.find((card) => card.id === cardId)?.name ?? cardId
}

describe('Major Arcana exercise banks', () => {
  const cardIds = new Set(cards.map((card) => card.id))

  it('registers card-owned learning content and links sources by the printed number', () => {
    expect(Object.keys(lexiconsById).sort()).toEqual([...cardIds].sort())
    for (const card of cards) {
      expect(lexiconsById[card.id]?.singleAnswers).toHaveLength(15)
      const source = getSingleCardExercises(card.id)[0]!.sources[0]!
      expect(source.url).toBe(`https://www.learntarot.com/maj${card.number.padStart(2, '0')}.htm`)
    }
  })

  it('composes 15 unique single-card exercises per Major', () => {
    for (const card of cards) {
      const bank = getSingleCardExercises(card.id)
      expect(bank).toHaveLength(15)
      expect(new Set(bank.map((exercise) => exercise.id)).size).toBe(15)
      expect(new Set(bank.map((exercise) => exercise.scenarioId)).size).toBe(15)
      expect(bank.every((exercise) => exercise.spread === 'single' && exercise.targetCardId === card.id)).toBe(true)
      expect(new Set(bank.map((exercise) => exercise.choices.find((choice) => choice.correct)?.label)).size).toBe(15)
      bank.forEach((exercise) => expectValidExercise(exercise, cardIds))
    }
  })

  it('composes ten integrated temporal readings for every target position', () => {
    for (const card of cards) {
      for (const targetPosition of targetPositions) {
        const bank = getTemporalExercises(card.id, targetPosition)
        expect(bank).toHaveLength(10)
        expect(new Set(bank.map((exercise) => exercise.scenarioId)).size).toBe(10)
        expect(bank.every((exercise) => exercise.cards.length === 3)).toBe(true)
        expect(bank.every((exercise) => exercise.targetPosition === targetPosition)).toBe(true)
        for (const exercise of bank) {
          expect(exercise.cards).toHaveLength(3)
          expect(new Set(exercise.cards.map((item) => item.cardId)).size).toBe(3)
          expect(exercise.cards.find((item) => item.position === targetPosition)?.cardId).toBe(card.id)
          expectValidExercise(exercise, cardIds)
        }
      }
    }
  })

  it('composes four ten-card Celtic readings for each named target position', () => {
    for (const card of cards) {
      for (let targetPosition = 1; targetPosition <= 10; targetPosition += 1) {
        const bank = getCelticExercises(card.id, targetPosition)
        expect(bank).toHaveLength(4)
        expect(new Set(bank.map((exercise) => exercise.scenarioId)).size).toBe(4)
        expect(new Set(bank.map((exercise) => exercise.cards.map(({ cardId }) => cardId).join('|'))).size).toBe(4)
        expect(new Set(bank.map((exercise) => exercise.linkedPositions.join('|'))).size).toBe(4)
        expect(new Set(bank.map((exercise) => exercise.linkedPositions.map((position) =>
          exercise.cards.find((card) => card.position === position)?.cardId,
        ).join('|'))).size).toBe(4)
        for (const exercise of bank) {
          expect(exercise.cards).toHaveLength(10)
          expect(new Set(exercise.cards.map((item) => item.cardId)).size).toBe(10)
          expect(exercise.cards.find((item) => item.position === targetPosition)?.cardId).toBe(card.id)
          expect(exercise.linkedPositions).toHaveLength(2)
          expect(exercise.linkedPositions.every((position) => position >= 1 && position <= 10 && position !== targetPosition)).toBe(true)
          expect(exercise.sources.some((source) => /chcc\.htm/i.test(source.url))).toBe(true)
          expectValidExercise(exercise, cardIds)
        }
      }
    }
  })

  it('separates each situation and direct question and attaches feedback to each choice', () => {
    for (const card of cards) {
      for (const difficulty of ['basic', 'intermediate', 'advanced'] as const) {
        for (const exercise of getLessonExerciseBank(card.id, difficulty)) {
          expect(exercise.context).toBeTruthy()
          expect(exercise.question).toMatch(/^¿[^¿]+\?$/)
          expect(exercise.context).not.toMatch(/[¿?]/)
          expect(exercise.context).not.toContain('ocupa el centro')
          expect(exercise.choices.every((choice) => Boolean(choice.rationale?.trim()))).toBe(true)
          expect(new Set(exercise.choices.map((choice) => choice.rationale)).size).toBe(3)
        }
      }
    }
  })

  it('uses authored situation-specific single answers and varies contrasting cards', () => {
    for (const card of cards) {
      const bank = getSingleCardExercises(card.id)
      expect(bank.map((exercise) => exercise.format).sort()).toEqual([
        ...Array(4).fill('direct'), ...Array(4).fill('consultation'),
        ...Array(4).fill('decision'), ...Array(3).fill('reader'),
      ].sort())
      const contrasts = new Set<string>()
      for (const [index, exercise] of bank.entries()) {
        const own = lexiconsById[card.id]!.singleAnswers[index]!
        expect(own).toEqual(expect.objectContaining({ label: expect.any(String), rationale: expect.any(String) }))
        expect(exercise.choices.find((choice) => choice.correct)?.label).toBe(own.label)
        expect(exercise.choices.find((choice) => choice.correct)?.rationale).toContain(own.rationale)
        for (const choice of exercise.choices.filter((item) => !item.correct)) {
          expect(choice.rationale).toMatch(/«.+»/)
          contrasts.add(choice.rationale!.split('»')[0]!)
        }
      }
      expect(contrasts.size).toBeGreaterThan(4)
    }
  })

  it('uses distinct Chariot, Hermit and Temperance responses to a rejected application', () => {
    const exercise = getSingleCardExercises('chariot')[13]!
    expect(exercise.context).toContain('Sofía')
    expect(exercise.question).toBe('¿Qué le aconseja esta carta a Sofía tras el rechazo?')
    expect(exercise.choices.find((choice) => choice.correct)?.label).toMatch(/estrategia|meta/)
    expect(exercise.choices.filter((choice) => !choice.correct).map((choice) => choice.rationale).join(' ')).toMatch(/Ermitaño/)
    expect(exercise.choices.filter((choice) => !choice.correct).map((choice) => choice.rationale).join(' ')).toMatch(/Templanza/)
  })

  it('keeps generated exercise identities stable across repeated requests', () => {
    expect(getSingleCardExercises('fool').map((exercise) => exercise.id)).toEqual(
      getSingleCardExercises('fool').map((exercise) => exercise.id),
    )
    expect(getTemporalExercises('moon', 'possible-future')[3]?.id).toBe(
      getTemporalExercises('moon', 'possible-future')[3]?.id,
    )
  })

  it('keeps lesson metadata independent from exercise generation', () => {
    const lesson = createCardLesson('fool', 'intermediate')
    expect(lesson).not.toHaveProperty('questions')
    expect(getLessonExerciseBank(lesson.cardId, lesson.difficulty)).toHaveLength(45)
  })

  it('provides five-question sampling pools through one stable lesson scope', () => {
    for (const card of cards) {
      for (const [difficulty, expectedCount, spread] of [
        ['basic', 20, 'single'],
        ['intermediate', 45, 'temporal'],
        ['advanced', 40, 'celtic'],
      ] as const) {
        const lesson = createCardLesson(card.id, difficulty)
        const bank = getLessonExerciseBank(card.id, difficulty)
        expect(bank).toHaveLength(expectedCount)
        expect(new Set(bank.map((exercise) => exercise.scopeId))).toEqual(new Set([lesson.id]))
        expect(bank.every((exercise) => exercise.spread === spread)).toBe(true)
      }
    }
  })

  it('teaches 85 distinct correct interpretations per Major', () => {
    for (const card of cards) {
      const exercises = (['basic', 'intermediate', 'advanced'] as const)
        .flatMap((difficulty) => getLessonExerciseBank(card.id, difficulty))
      const correct = exercises.map((exercise) => exercise.choices.find((choice) => choice.correct)?.label)
      expect(new Set(correct).size).toBe(105)
    }
  })

  it('uses scene-specific questions and narrative readings across multi-card banks', () => {
    for (const card of cards) {
      for (const difficulty of ['intermediate', 'advanced'] as const) {
        const bank = getLessonExerciseBank(card.id, difficulty)
        expect(new Set(bank.map((exercise) => exercise.format))).toEqual(new Set(['direct', 'consultation', 'decision', 'reader']))
        for (const exercise of bank) {
          expect(exercise.question).not.toMatch(/tres momentos|relación temporal|estas posiciones|cartas vinculadas/i)
          for (const choice of exercise.choices) {
            expect(choice.label).not.toMatch(/pasado \(|presente \(|futuro posible \(/i)
            expect(choice.rationale).toBeTruthy()
            expect(choice.rationale!.length).toBeLessThan(450)
            expect(choice.rationale).not.toBe(choice.label)
            if (!choice.correct) {
              const namedCards = exercise.cards.filter((item) => choice.rationale!.includes(cardNameFor(item.cardId)))
              expect(namedCards.length).toBeGreaterThanOrEqual(2)
            }
          }
        }
      }
    }
  })

  it('asks about the drawn card and distinguishes the focus in every answer', () => {
    for (const card of cards) {
      for (const exercise of getSingleCardExercises(card.id)) {
        expect(exercise.question).toMatch(/carta|lectura/i)
      }
      const reading = lexiconsById[card.id]!.reading
      for (const position of targetPositions) {
        const focus = position === 'past' ? reading.past : position === 'present' ? reading.present : reading.future
        for (const exercise of getTemporalExercises(card.id, position)) {
          for (const choice of exercise.choices) {
            const clause = choice.label.split(/; |\. (?=Más adelante)/)[targetPositions.indexOf(position)]
            expect(clause?.includes(focus)).toBe(choice.correct)
          }
        }
      }
      for (let position = 1; position <= 10; position += 1) {
        const focus = position === 2 ? reading.challenge : position === 4 ? reading.past
          : position === 6 || position === 10 ? reading.future
          : position === 5 || position === 7 || position === 9 ? reading.resource : reading.theme
        for (const exercise of getCelticExercises(card.id, position)) {
          for (const choice of exercise.choices) {
            const clause = choice.label.split('. A la vez,')[0]
            expect(clause?.includes(focus)).toBe(choice.correct)
            expect(choice.label).not.toMatch(/se busca los|se desea los/i)
          }
        }
      }
    }
  })

  it('assigns interpretations to the actual temporal and Celtic positions', () => {
    const temporal = getTemporalExercises('fool', 'past')[0]!
    const temporalAnswer = temporal.choices.find((choice) => choice.correct)!.label
    expect(temporalAnswer).toContain('hubo un comienzo sin garantías')
    expect(temporalAnswer).toContain('una habilidad concreta puede ponerse en práctica')

    const celtic = getCelticExercises('justice', 2)[0]!
    const celticAnswer = celtic.choices.find((choice) => choice.correct)!.label
    expect(celticAnswer).toContain('el reto es ponderar los hechos sin perder de vista el contexto')
    expect(celtic.linkedPositions).toEqual([1, 6])
  })

  it('supports practice and two disjoint qualifying rounds for every lesson', () => {
    for (const card of cards) {
      for (const difficulty of ['basic', 'intermediate', 'advanced'] as const) {
        const scopeId = `${card.id}-${difficulty}`
        const exercises = getLessonExerciseBank(card.id, difficulty)
        let state = createPracticeState()
        for (const [index, roundType] of (['practice', 'qualification', 'qualification'] as const).entries()) {
          const selected = selectPracticeExercises({ exercises, state, scopeId, roundType, now: index, random: () => 0.5 })
          expect(selected).toHaveLength(5)
          const result = recordPracticeRound(state, {
            roundId: `round-${index}`, scopeId, roundType, now: index,
            answers: selected.map((exercise) => ({ exerciseId: exercise.id, scenarioId: exercise.scenarioId, correct: true })),
          })
          state = result.state
        }
        expect(state.scopes[scopeId]?.masteredAt).toBe(2)
      }
    }
  })
})
