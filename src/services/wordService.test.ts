import { describe, it, expect } from 'vitest'
import { SOLUTION_LIST } from '../constants/wordList'
import { pickRandomWord } from './wordService'

describe('wordService', () => {
  it('returns a word from the solution list', () => {
    const word = pickRandomWord()
    expect(SOLUTION_LIST).toContain(word)
  })

  it('returns a 5-letter word', () => {
    const word = pickRandomWord()
    expect(word).toHaveLength(5)
  })

  it('returns different words over multiple calls', () => {
    const results = new Set(Array.from({ length: 50 }, () => pickRandomWord()))
    expect(results.size).toBeGreaterThan(1)
  })
})
