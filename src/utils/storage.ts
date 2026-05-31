import type { GameStats } from '../types/game'
import { MAX_GUESSES } from '../constants/game'

const STORAGE_KEY = 'wordle_stats'

const defaultStats: GameStats = {
  gamesPlayed: 0,
  wins: 0,
  currentStreak: 0,
  maxStreak: 0,
  guessDistribution: Array(MAX_GUESSES).fill(0),
}

export function loadStats(): GameStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...defaultStats, guessDistribution: [...defaultStats.guessDistribution] }
    return JSON.parse(raw) as GameStats
  } catch {
    return { ...defaultStats, guessDistribution: [...defaultStats.guessDistribution] }
  }
}

export function saveStats(stats: GameStats): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats))
}

export function updateStats(won: boolean, guessesUsed: number): GameStats {
  const stats = loadStats()
  stats.gamesPlayed++
  if (won) {
    stats.wins++
    stats.currentStreak++
    stats.maxStreak = Math.max(stats.maxStreak, stats.currentStreak)
    stats.guessDistribution[guessesUsed - 1]++
  } else {
    stats.currentStreak = 0
  }
  saveStats(stats)
  return stats
}
