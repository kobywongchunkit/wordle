import { describe, it, expect } from 'vitest'
import { useGame } from './useGame'

const SOLUTION = 'crane'

describe('useGame', () => {
  it('addLetter appends a letter', () => {
    const game = useGame(SOLUTION)
    game.addLetter('c')
    game.addLetter('r')
    expect(game.currentGuess.value).toBe('cr')
  })

  it('addLetter lowercases input', () => {
    const game = useGame(SOLUTION)
    game.addLetter('C')
    expect(game.currentGuess.value).toBe('c')
  })

  it('addLetter does not exceed WORD_LENGTH (5)', () => {
    const game = useGame(SOLUTION)
    for (const ch of 'cranex') game.addLetter(ch)
    expect(game.currentGuess.value).toBe('crane')
  })

  it('deleteLetter removes the last letter', () => {
    const game = useGame(SOLUTION)
    game.addLetter('c')
    game.addLetter('r')
    game.deleteLetter()
    expect(game.currentGuess.value).toBe('c')
  })

  it('deleteLetter does nothing on empty', () => {
    const game = useGame(SOLUTION)
    game.deleteLetter()
    expect(game.currentGuess.value).toBe('')
  })

  it('submitGuess returns false for short word', () => {
    const game = useGame(SOLUTION)
    game.addLetter('c')
    game.addLetter('r')
    const result = game.submitGuess()
    expect(result).toBe(false)
    expect(game.turn.value).toBe(0)
  })

  it('submitGuess returns false for invalid word', () => {
    const game = useGame(SOLUTION)
    for (const ch of 'zzzzz') game.addLetter(ch)
    const result = game.submitGuess()
    expect(result).toBe(false)
    expect(game.turn.value).toBe(0)
  })

  it('submitGuess accepts valid word and increments turn', () => {
    const game = useGame(SOLUTION)
    for (const ch of 'crane') game.addLetter(ch)
    const result = game.submitGuess()
    expect(result).toBe(true)
    expect(game.turn.value).toBe(1)
    expect(game.guesses.value[0]).toBeDefined()
  })

  it('submitGuess detects correct answer', () => {
    const game = useGame(SOLUTION)
    for (const ch of SOLUTION) game.addLetter(ch)
    game.submitGuess()
    expect(game.isCorrect.value).toBe(true)
    expect(game.isGameOver.value).toBe(true)
  })

  it('submitGuess detects wrong answer', () => {
    const game = useGame(SOLUTION)
    for (const ch of 'world') game.addLetter(ch)
    game.submitGuess()
    expect(game.isCorrect.value).toBe(false)
    expect(game.isGameOver.value).toBe(false)
  })

  it('game ends after 6 wrong guesses', () => {
    const game = useGame(SOLUTION)
    for (let t = 0; t < 6; t++) {
      for (const ch of 'world') game.addLetter(ch)
      game.submitGuess()
    }
    expect(game.isGameOver.value).toBe(true)
    expect(game.turn.value).toBe(6)
  })

  it('keyboardStatuses aggregates correctly', () => {
    const game = useGame(SOLUTION)
    for (const ch of 'world') game.addLetter(ch)
    game.submitGuess()
    const statuses = game.keyboardStatuses.value
    expect(statuses.w).toBeDefined()
  })

  it('submitGuess returns false after game over', () => {
    const game = useGame(SOLUTION)
    for (const ch of SOLUTION) game.addLetter(ch)
    game.submitGuess()
    const result = game.submitGuess()
    expect(result).toBe(false)
  })
})
