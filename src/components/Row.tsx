import type { GuessLetter } from '../types/game'
import { WORD_LENGTH } from '../constants/game'

interface Props {
  guess: GuessLetter[] | null
  currentGuess?: string
  isCurrent: boolean
  isInvalid: boolean
}

const statusStyles: Record<string, string> = {
  green: 'bg-wordle-green text-white border-wordle-green',
  yellow: 'bg-wordle-yellow text-white border-wordle-yellow',
  grey: 'bg-wordle-grey text-white border-wordle-grey',
  empty: 'border-wordle-lightgrey',
}

export default function Row({ guess, currentGuess, isCurrent, isInvalid }: Props) {
  if (guess) {
    return (
      <div className={`flex gap-1.5 ${isInvalid ? 'animate-shake' : ''}`}>
        {guess.map((letter, i) => (
          <div
            key={i}
            className={`flex size-14 items-center justify-center rounded font-bold text-2xl uppercase border-2 ${statusStyles[letter.status]}`}
            style={{ animation: `flip 0.3s ease ${i * 0.1}s forwards` }}
            aria-label={`${letter.key}, ${letter.status}`}
          >
            {letter.key}
          </div>
        ))}
      </div>
    )
  }

  if (isCurrent && currentGuess !== undefined) {
    return (
      <div className={`flex gap-1.5 ${isInvalid ? 'animate-shake' : ''}`}>
        {Array.from({ length: WORD_LENGTH }, (_, i) => {
          const letter = currentGuess[i] || ''
          return (
            <div
              key={i}
              className={`flex size-14 items-center justify-center rounded font-bold text-2xl uppercase border-2 ${
                letter
                  ? 'border-wordle-grey text-black dark:text-white animate-pop'
                  : 'border-wordle-lightgrey dark:border-wordle-darkgrey'
              }`}
            >
              {letter}
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div className="flex gap-1.5">
      {Array.from({ length: WORD_LENGTH }, (_, i) => (
        <div
          key={i}
          className="flex size-14 items-center justify-center rounded border-2 border-wordle-lightgrey dark:border-wordle-darkgrey"
        />
      ))}
    </div>
  )
}
