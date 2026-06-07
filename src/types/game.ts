export type LetterStatus = 'green' | 'yellow' | 'grey' | 'empty'

export interface GuessLetter {
  key: string
  status: LetterStatus
}

export interface GameState {
  turn: number
  currentGuess: string
  guesses: (GuessLetter[] | null)[]
  isCorrect: boolean
  isGameOver: boolean
  solution: string
}

export interface GameStats {
  gamesPlayed: number
  wins: number
  currentStreak: number
  maxStreak: number
  guessDistribution: number[]
}
