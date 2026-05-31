import Row from './Row'
import type { GuessLetter } from '../types/game'
import { MAX_GUESSES } from '../constants/game'

interface Props {
  guesses: (GuessLetter[] | null)[]
  currentGuess: string
  turn: number
  invalidShake: boolean
}

export default function Grid({
  guesses,
  currentGuess,
  turn,
  invalidShake,
}: Props) {
  return (
    <div className="grid grid-rows-6 gap-1.5">
      {Array.from({ length: MAX_GUESSES }, (_, i) => (
        <Row
          key={i}
          guess={guesses[i]}
          currentGuess={i === turn ? currentGuess : undefined}
          isCurrent={i === turn}
          isInvalid={i === turn && invalidShake}
        />
      ))}
    </div>
  )
}
