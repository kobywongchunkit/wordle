import { useEffect, useState, useCallback } from 'react'
import { useGame } from '../hooks/useGame'
import Grid from './Grid'
import Keyboard from './Keyboard'
import Modal from './Modal'
import { getKeyboardStatuses, isWordValid } from '../utils/wordUtils'
import { updateStats } from '../utils/storage'
import type { GameStats } from '../types/game'

interface Props {
  solution: string
  onNewGame: () => void
}

export default function Game({ solution, onNewGame }: Props) {
  const { state, addLetter, deleteLetter, submitGuess } =
    useGame(solution)
  const [showModal, setShowModal] = useState(false)
  const [stats, setStats] = useState<GameStats | null>(null)
  const [invalidShake, setInvalidShake] = useState(false)

  const handleSubmit = useCallback(() => {
    if (state.currentGuess.length !== 5) return
    if (!isWordValid(state.currentGuess)) {
      setInvalidShake(true)
      setTimeout(() => setInvalidShake(false), 500)
      return
    }
    submitGuess()
  }, [state.currentGuess, submitGuess])

  useEffect(() => {
    function onKeyup(e: KeyboardEvent) {
      if (state.isGameOver) return
      if (e.key === 'Enter') {
        handleSubmit()
        return
      }
      if (e.key === 'Backspace') {
        deleteLetter()
        return
      }
      if (/^[a-zA-Z]$/.test(e.key)) {
        addLetter(e.key)
      }
    }
    window.addEventListener('keyup', onKeyup)
    return () => window.removeEventListener('keyup', onKeyup)
  }, [state.isGameOver, addLetter, deleteLetter, handleSubmit])

  useEffect(() => {
    if (state.isGameOver) {
      setTimeout(() => {
        setStats(updateStats(state.isCorrect, state.turn))
        setShowModal(true)
      }, 1500)
    }
  }, [state.isGameOver, state.isCorrect, state.turn])

  const keyboardStatuses = getKeyboardStatuses(state.guesses, state.solution)

  return (
    <div className="flex flex-col items-center gap-4 select-none">
      <Grid
        guesses={state.guesses}
        currentGuess={state.currentGuess}
        turn={state.turn}
        invalidShake={invalidShake}
      />

      <Keyboard
        statuses={keyboardStatuses}
        onLetter={addLetter}
        onEnter={handleSubmit}
        onDelete={deleteLetter}
      />

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {state.isGameOver
          ? state.isCorrect
            ? `Correct! You guessed in ${state.turn} turns.`
            : `Game over. The word was ${state.solution}.`
          : `${state.turn + 1} of 6 guesses, ${state.currentGuess.length} letters typed`}
      </div>

      {showModal && stats && (
        <Modal
          isCorrect={state.isCorrect}
          turn={state.turn}
          solution={state.solution}
          stats={stats}
          onPlayAgain={onNewGame}
        />
      )}
    </div>
  )
}
