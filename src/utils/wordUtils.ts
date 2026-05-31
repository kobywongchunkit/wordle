import type { GuessLetter, LetterStatus } from '../types/game'
import { WORD_LENGTH } from '../constants/game'
import { VALID_GUESSES } from '../constants/validGuesses'

export function formatGuess(currentGuess: string, solution: string): GuessLetter[] {
  const result: GuessLetter[] = []
  const solutionChars = solution.split('')
  const remaining = [...solutionChars]

  const letters = currentGuess.split('')

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (letters[i] === solutionChars[i]) {
      result[i] = { key: letters[i], status: 'green' }
      remaining[i] = ''
    }
  }

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i]) continue
    const idx = remaining.indexOf(letters[i])
    if (idx !== -1) {
      result[i] = { key: letters[i], status: 'yellow' }
      remaining[idx] = ''
    } else {
      result[i] = { key: letters[i], status: 'grey' }
    }
  }

  return result
}

export function isWordValid(word: string): boolean {
  return VALID_GUESSES.has(word)
}

export function getKeyboardStatuses(
  guesses: (GuessLetter[] | null)[],
  solution: string,
): Record<string, LetterStatus> {
  const statuses: Record<string, LetterStatus> = {}

  for (const guess of guesses) {
    if (!guess) continue
    for (const letter of guess) {
      const prev = statuses[letter.key]
      if (letter.status === 'green') {
        statuses[letter.key] = 'green'
      } else if (letter.status === 'yellow' && prev !== 'green') {
        statuses[letter.key] = 'yellow'
      } else if (!prev) {
        statuses[letter.key] = 'grey'
      }
    }
  }

  return statuses
}
