import { describe, it, expect } from 'vitest'
import { formatGuess } from '../utils/wordUtils'

type GameAction =
  | { type: 'ADD_LETTER'; letter: string }
  | { type: 'DELETE_LETTER' }
  | { type: 'SUBMIT_GUESS'; formattedGuess: ReturnType<typeof formatGuess> }

interface GameState {
  turn: number
  currentGuess: string
  guesses: (ReturnType<typeof formatGuess> | null)[]
  history: string[]
  isCorrect: boolean
  isGameOver: boolean
  solution: string
}

const WORD_LENGTH = 5
const MAX_GUESSES = 6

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
    case 'ADD_LETTER':
      if (state.currentGuess.length >= WORD_LENGTH) return state
      return { ...state, currentGuess: state.currentGuess + action.letter }

    case 'DELETE_LETTER':
      return { ...state, currentGuess: state.currentGuess.slice(0, -1) }

    case 'SUBMIT_GUESS': {
      const newGuesses = [...state.guesses]
      newGuesses[state.turn] = action.formattedGuess
      const isCorrect = state.currentGuess === state.solution
      const nextTurn = state.turn + 1
      return {
        ...state,
        guesses: newGuesses,
        turn: nextTurn,
        history: [...state.history, state.currentGuess],
        currentGuess: '',
        isCorrect,
        isGameOver: isCorrect || nextTurn >= MAX_GUESSES,
      }
    }

    default:
      return state
  }
}

describe('gameReducer', () => {
  const solution = 'crane'

  it('adds letters up to WORD_LENGTH', () => {
    let state = createInitialState(solution)
    for (const char of 'cra') {
      state = gameReducer(state, { type: 'ADD_LETTER', letter: char })
    }
    expect(state.currentGuess).toBe('cra')
  })

  it('does not add beyond WORD_LENGTH', () => {
    let state = createInitialState(solution)
    for (const char of 'cranex') {
      state = gameReducer(state, { type: 'ADD_LETTER', letter: char })
    }
    expect(state.currentGuess).toBe('crane')
    expect(state.currentGuess.length).toBe(5)
  })

  it('deletes the last letter', () => {
    let state = createInitialState(solution)
    state = gameReducer(state, { type: 'ADD_LETTER', letter: 'c' })
    state = gameReducer(state, { type: 'ADD_LETTER', letter: 'r' })
    state = gameReducer(state, { type: 'DELETE_LETTER' })
    expect(state.currentGuess).toBe('c')
  })

  it('submits a guess and increments turn', () => {
    let state = createInitialState(solution)
    for (const char of 'crane') {
      state = gameReducer(state, { type: 'ADD_LETTER', letter: char })
    }
    const formatted = formatGuess(state.currentGuess, state.solution)
    state = gameReducer(state, { type: 'SUBMIT_GUESS', formattedGuess: formatted })
    expect(state.turn).toBe(1)
    expect(state.currentGuess).toBe('')
    expect(state.guesses[0]).toEqual(formatted)
    expect(state.isCorrect).toBe(true)
  })

  it('ends game after MAX_GUESSES', () => {
    let state = createInitialState(solution)
    for (let t = 0; t < MAX_GUESSES; t++) {
      state = gameReducer(state, { type: 'ADD_LETTER', letter: 'w' })
      state = gameReducer(state, { type: 'ADD_LETTER', letter: 'o' })
      state = gameReducer(state, { type: 'ADD_LETTER', letter: 'r' })
      state = gameReducer(state, { type: 'ADD_LETTER', letter: 'l' })
      state = gameReducer(state, { type: 'ADD_LETTER', letter: 'd' })
      const formatted = formatGuess(state.currentGuess, state.solution)
      state = gameReducer(state, { type: 'SUBMIT_GUESS', formattedGuess: formatted })
    }
    expect(state.isGameOver).toBe(true)
    expect(state.turn).toBe(6)
  })
})
