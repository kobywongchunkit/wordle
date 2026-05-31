import Game from './components/Game'
import { pickRandomWord } from './services/wordService'
import { useState, useCallback } from 'react'

export default function App() {
  const [solution, setSolution] = useState(pickRandomWord)
  const [gameId, setGameId] = useState(0)

  const handleNewGame = useCallback(() => {
    setSolution(pickRandomWord())
    setGameId((id) => id + 1)
  }, [])

  return (
    <div className="min-h-dvh bg-white dark:bg-wordle-bg-dark flex flex-col items-center">
      <header className="w-full border-b border-zinc-200 dark:border-zinc-700">
        <h1 className="text-3xl font-bold text-center py-4 tracking-wide text-black dark:text-white">
          Wordle
        </h1>
      </header>

      <main className="flex-1 flex items-center justify-center py-8">
        <Game key={gameId} solution={solution} onNewGame={handleNewGame} />
      </main>
    </div>
  )
}
