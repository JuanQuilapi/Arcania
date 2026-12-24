import { useCallback, useRef, useState } from 'react'
import {
  loadPracticeState,
  persistPracticeState,
  recordPracticeRound,
  type PracticeAnswer,
  type PracticeRoundType,
} from './domain/smartPractice'

export function useSmartPractice() {
  const [state, setState] = useState(loadPracticeState)
  const current = useRef(state)

  const record = useCallback((round: {
    roundId: string
    scopeId: string
    roundType: PracticeRoundType
    answers: PracticeAnswer[]
  }) => {
    const result = recordPracticeRound(current.current, { ...round, now: Date.now() })
    if (!result.duplicate && result.state !== current.current) {
      current.current = result.state
      persistPracticeState(result.state)
      setState(result.state)
    }
    return result
  }, [])

  return { state, record }
}
