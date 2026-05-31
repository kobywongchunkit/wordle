export type LetterStatus = 'green' | 'yellow' | 'grey' | 'empty'

export interface GuessLetter {
  key: string
  status: LetterStatus
}

export interface GameState {
  turn: number
  currentGuess: string
  guesses: (GuessLetter[] | null)[]
  history: string[]
  isCorrect: boolean
  isGameOver: boolean
  solution: string
}

export type GameAction =
  | { type: 'ADD_LETTER'; letter: string }
  | { type: 'DELETE_LETTER' }
  | { type: 'SUBMIT_GUESS'; formattedGuess: GuessLetter[] }
  | { type: 'SET_SOLUTION'; solution: string }

export interface GameStats {
  gamesPlayed: number
  wins: number
  currentStreak: number
  maxStreak: number
  guessDistribution: number[]
}
