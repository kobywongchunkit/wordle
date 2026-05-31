import { describe, it, expect } from 'vitest'
import { formatGuess, isWordValid, getKeyboardStatuses } from './wordUtils'

describe('formatGuess', () => {
  it('marks exact matches as green', () => {
    const result = formatGuess('crane', 'crane')
    expect(result.every((l) => l.status === 'green')).toBe(true)
  })

  it('marks no matches as grey', () => {
    const result = formatGuess('xxxxx', 'crane')
    expect(result.every((l) => l.status === 'grey')).toBe(true)
  })

  it('marks letters in wrong position as yellow', () => {
    const result = formatGuess('crane', 'ranet')
    expect(result[0].status).toBe('grey')
    expect(result[1].status).toBe('yellow')
    expect(result[2].status).toBe('yellow')
    expect(result[3].status).toBe('yellow')
    expect(result[4].status).toBe('yellow')
  })

  it('handles duplicate letters correctly', () => {
    const result = formatGuess('eerie', 'sheep')
    expect(result[0].status).toBe('yellow')
    expect(result[1].status).toBe('yellow')
    expect(result[2].status).toBe('grey')
    expect(result[3].status).toBe('grey')
    expect(result[4].status).toBe('grey')
  })

  it('returns correct length', () => {
    const result = formatGuess('hello', 'world')
    expect(result).toHaveLength(5)
  })
})

describe('isWordValid', () => {
  it('accepts words from solution list', () => {
    expect(isWordValid('crane')).toBe(true)
  })

  it('accepts words from additional valid list', () => {
    expect(isWordValid('aahed')).toBe(true)
  })

  it('rejects gibberish', () => {
    expect(isWordValid('zzzzz')).toBe(false)
  })

  it('rejects empty string', () => {
    expect(isWordValid('')).toBe(false)
  })
})

describe('getKeyboardStatuses', () => {
  it('returns empty object with no guesses', () => {
    expect(getKeyboardStatuses([], 'crane')).toEqual({})
  })

  it('aggregates statuses across guesses', () => {
    const guesses = [
      [
        { key: 'c', status: 'grey' as const },
        { key: 'r', status: 'yellow' as const },
        { key: 'a', status: 'grey' as const },
        { key: 'n', status: 'green' as const },
        { key: 'e', status: 'yellow' as const },
      ],
    ]
    const result = getKeyboardStatuses(guesses, 'crane')
    expect(result.c).toBe('grey')
    expect(result.r).toBe('yellow')
    expect(result.n).toBe('green')
  })

  it('green overrides yellow and grey', () => {
    const guesses = [
      [
        { key: 'a', status: 'yellow' as const },
        { key: 'b', status: 'grey' as const },
        { key: 'c', status: 'grey' as const },
        { key: 'd', status: 'grey' as const },
        { key: 'e', status: 'grey' as const },
      ],
      [
        { key: 'a', status: 'green' as const },
        { key: 'b', status: 'grey' as const },
        { key: 'c', status: 'grey' as const },
        { key: 'd', status: 'grey' as const },
        { key: 'e', status: 'grey' as const },
      ],
    ]
    const result = getKeyboardStatuses(guesses, 'crane')
    expect(result.a).toBe('green')
  })
})
