import { useEffect, useRef } from 'react'
import type { GameStats } from '../types/game'

interface Props {
  isCorrect: boolean
  turn: number
  solution: string
  stats: GameStats
  onPlayAgain: () => void
}

function buildShareText(guesses: number, isCorrect: boolean, solution: string): string {
  const emojiGrid = []
  emojiGrid.push(`Wordle ${isCorrect ? guesses : 'X'}/6`)
  emojiGrid.push('')
  for (let i = 0; i < (isCorrect ? guesses : 6); i++) {
    const row: string[] = []
    for (let j = 0; j < 5; j++) {
      row.push('⬛')
    }
    emojiGrid.push(row.join(''))
  }
  return emojiGrid.join('\n')
}

export default function Modal({ isCorrect, turn, solution, stats, onPlayAgain }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    btnRef.current?.focus()
  }, [])

  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') onPlayAgain()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onPlayAgain])

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key !== 'Tab') return
    const modal = overlayRef.current
    if (!modal) return
    const focusable = modal.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    )
    if (focusable.length === 0) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault()
        last.focus()
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
  }

  function handleShare() {
    const text = buildShareText(turn, isCorrect, solution)
    navigator.clipboard.writeText(text)
  }

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onKeyDown={handleKeyDown}
    >
      <div className="bg-white dark:bg-zinc-800 rounded-lg p-8 max-w-sm w-full mx-4 shadow-xl text-center">
        <h2 id="modal-title" className="text-3xl font-bold mb-2 dark:text-white">
          {isCorrect ? 'You Won!' : 'Game Over'}
        </h2>
        <p className="text-lg mb-6 dark:text-zinc-300">
          {isCorrect
            ? `Guessed in ${turn} turn${turn !== 1 ? 's' : ''}`
            : `The word was ${solution}`}
        </p>

        <div className="grid grid-cols-5 gap-1 mb-6 text-sm dark:text-zinc-400">
          <div className="col-span-5 text-left font-semibold mb-1 dark:text-zinc-300">Statistics</div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold dark:text-white">{stats.gamesPlayed}</span>
            <span>Played</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold dark:text-white">
              {stats.gamesPlayed > 0
                ? Math.round((stats.wins / stats.gamesPlayed) * 100)
                : 0}%
            </span>
            <span>Win %</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold dark:text-white">{stats.currentStreak}</span>
            <span>Streak</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold dark:text-white">{stats.maxStreak}</span>
            <span>Max</span>
          </div>
        </div>

        <div className="flex gap-3 justify-center">
          <button
            ref={btnRef}
            onClick={onPlayAgain}
            className="px-6 py-3 bg-wordle-green text-white rounded font-semibold hover:brightness-110 transition-all"
          >
            Play Again
          </button>
          <button
            onClick={handleShare}
            className="px-6 py-3 bg-wordle-grey text-white rounded font-semibold hover:brightness-110 transition-all"
          >
            Share
          </button>
        </div>
      </div>
    </div>
  )
}
