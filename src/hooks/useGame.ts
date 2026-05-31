import { useReducer, useCallback } from 'react'
import type { GameState, GameAction } from '../types/game'
import { WORD_LENGTH, MAX_GUESSES } from '../constants/game'
import { formatGuess, isWordValid } from '../utils/wordUtils'

function createInitialState(solution: string): GameState {
  return {
    turn: 0,
    currentGuess: '',
    guesses: Array(MAX_GUESSES).fill(null),
    history: [],
    isCorrect: false,
    isGameOver: false,
    solution,
  }
}

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'ADD_LETTER': {
      if (state.currentGuess.length >= WORD_LENGTH) return state
      return {
        ...state,
        currentGuess: state.currentGuess + action.letter.toLowerCase(),
      }
    }

    case 'DELETE_LETTER': {
      if (state.currentGuess.length === 0) return state
      return {
        ...state,
        currentGuess: state.currentGuess.slice(0, -1),
      }
    }

    case 'SUBMIT_GUESS': {
      if (
        state.currentGuess.length !== WORD_LENGTH ||
        !isWordValid(state.currentGuess) ||
        state.isGameOver
      ) {
        return state
      }

      const formatted = action.formattedGuess
      const newGuesses = [...state.guesses]
      newGuesses[state.turn] = formatted

      const isCorrect = state.currentGuess === state.solution
      const nextTurn = state.turn + 1
      const isGameOver = isCorrect || nextTurn >= MAX_GUESSES

      return {
        ...state,
        guesses: newGuesses,
        turn: nextTurn,
        history: [...state.history, state.currentGuess],
        currentGuess: '',
        isCorrect,
        isGameOver,
      }
    }

    case 'SET_SOLUTION': {
      return createInitialState(action.solution)
    }

    default:
      return state
  }
}

export function useGame(solution: string) {
  const [state, dispatch] = useReducer(
    gameReducer,
    solution,
    createInitialState,
  )

  const addLetter = useCallback((letter: string) => {
    dispatch({ type: 'ADD_LETTER', letter })
  }, [])

  const deleteLetter = useCallback(() => {
    dispatch({ type: 'DELETE_LETTER' })
  }, [])

  const submitGuess = useCallback(() => {
    const formatted = formatGuess(state.currentGuess, state.solution)
    dispatch({ type: 'SUBMIT_GUESS', formattedGuess: formatted })
  }, [state.currentGuess, state.solution])

  const handleKeyup = useCallback(
    (e: KeyboardEvent) => {
      if (state.isGameOver) return

      if (e.key === 'Enter') {
        submitGuess()
        return
      }

      if (e.key === 'Backspace') {
        deleteLetter()
        return
      }

      if (/^[a-zA-Z]$/.test(e.key)) {
        addLetter(e.key)
      }
    },
    [state.isGameOver, submitGuess, deleteLetter, addLetter],
  )

  return {
    state,
    addLetter,
    deleteLetter,
    submitGuess,
    handleKeyup,
  }
}
