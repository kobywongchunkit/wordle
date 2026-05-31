import { describe, it, expect, beforeEach } from 'vitest'
import { loadStats, saveStats, updateStats } from './storage'
import { MAX_GUESSES } from '../constants/game'
import type { GameStats } from '../types/game'

const defaultStats: GameStats = {
  gamesPlayed: 0,
  wins: 0,
  currentStreak: 0,
  maxStreak: 0,
  guessDistribution: Array(MAX_GUESSES).fill(0),
}

beforeEach(() => {
  localStorage.clear()
})

describe('loadStats', () => {
  it('returns default stats when nothing is stored', () => {
    expect(loadStats()).toEqual(defaultStats)
  })

  it('returns parsed stats from localStorage', () => {
    const stats: GameStats = {
      gamesPlayed: 5,
      wins: 3,
      currentStreak: 2,
      maxStreak: 4,
      guessDistribution: [1, 0, 0, 1, 0, 1],
    }
    localStorage.setItem('wordle_stats', JSON.stringify(stats))
    expect(loadStats()).toEqual(stats)
  })

  it('returns defaults on corrupt data', () => {
    localStorage.setItem('wordle_stats', '{bad json')
    expect(loadStats()).toEqual(defaultStats)
  })
})

describe('saveStats', () => {
  it('persists stats to localStorage', () => {
    const stats: GameStats = {
      gamesPlayed: 1,
      wins: 1,
      currentStreak: 1,
      maxStreak: 1,
      guessDistribution: [0, 1, 0, 0, 0, 0],
    }
    saveStats(stats)
    expect(JSON.parse(localStorage.getItem('wordle_stats')!)).toEqual(stats)
  })
})

describe('updateStats', () => {
  it('increments gamesPlayed on loss', () => {
    const result = updateStats(false, 6)
    expect(result.gamesPlayed).toBe(1)
    expect(result.wins).toBe(0)
    expect(result.currentStreak).toBe(0)
  })

  it('increments wins and streak on win', () => {
    const result = updateStats(true, 3)
    expect(result.gamesPlayed).toBe(1)
    expect(result.wins).toBe(1)
    expect(result.currentStreak).toBe(1)
    expect(result.maxStreak).toBe(1)
  })

  it('updates guess distribution on win', () => {
    expect(loadStats()).toEqual(defaultStats)
    updateStats(true, 3)
    const stats = loadStats()
    expect(stats.guessDistribution[2]).toBe(1)
  })

  it('tracks maxStreak correctly across multiple wins', () => {
    updateStats(true, 3)
    updateStats(true, 4)
    const stats = updateStats(true, 2)
    expect(stats.currentStreak).toBe(3)
    expect(stats.maxStreak).toBe(3)
  })

  it('resets streak on loss', () => {
    updateStats(true, 3)
    updateStats(true, 4)
    const result = updateStats(false, 6)
    expect(result.currentStreak).toBe(0)
    expect(result.maxStreak).toBe(2)
  })

  it('persists updated stats to localStorage', () => {
    updateStats(true, 2)
    const stored = loadStats()
    expect(stored.gamesPlayed).toBe(1)
    expect(stored.wins).toBe(1)
  })
})
