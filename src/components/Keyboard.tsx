import { KEYBOARD_ROWS } from '../constants/game'
import type { LetterStatus } from '../types/game'

interface Props {
  statuses: Record<string, LetterStatus>
  onLetter: (key: string) => void
  onEnter: () => void
  onDelete: () => void
}

const keyStyles: Record<string, string> = {
  green: 'bg-wordle-green text-white',
  yellow: 'bg-wordle-yellow text-white',
  grey: 'bg-wordle-darkgrey text-white',
}

export default function Keyboard({ statuses, onLetter, onEnter, onDelete }: Props) {
  function handleClick(key: string) {
    if (key === 'Enter') onEnter()
    else if (key === 'Backspace') onDelete()
    else onLetter(key)
  }

  return (
    <div className="flex flex-col gap-1.5 max-w-xl w-full px-2">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center gap-1.5">
          {row.map((key) => {
            const status = statuses[key]
            const base =
              'flex items-center justify-center rounded font-semibold text-sm h-14 cursor-pointer select-none uppercase transition-colors'
            const size = key === 'Enter' || key === 'Backspace' ? 'px-4 min-w-[65px]' : 'w-10'

            let style = 'bg-wordle-key-bg text-black dark:bg-wordle-key-bg-dark dark:text-white'

            if (status) style = keyStyles[status]

            return (
              <button
                key={key}
                className={`${base} ${size} ${style}`}
                onClick={() => handleClick(key)}
                aria-label={key}
                aria-pressed={!!status}
              >
                {key === 'Backspace' ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
                    <line x1="18" y1="9" x2="12" y2="15" />
                    <line x1="12" y1="9" x2="18" y2="15" />
                  </svg>
                ) : (
                  key
                )}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}
