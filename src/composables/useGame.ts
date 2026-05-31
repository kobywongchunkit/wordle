import { ref, computed } from 'vue'
import type { GuessLetter } from '../types/game'
import { WORD_LENGTH, MAX_GUESSES } from '../constants/game'
import { formatGuess, isWordValid } from '../utils/wordUtils'

export function useGame(solution: string) {
  const turn = ref(0)
  const currentGuess = ref('')
  const guesses = ref<(GuessLetter[] | null)[]>(Array(MAX_GUESSES).fill(null))
  const history = ref<string[]>([])
  const isCorrect = ref(false)
  const isGameOver = ref(false)

  const keyboardStatuses = computed(() => {
    const statuses: Record<string, string> = {}
    for (const g of guesses.value) {
      if (!g) continue
      for (const l of g) {
        const prev = statuses[l.key]
        if (l.status === 'green') statuses[l.key] = 'green'
        else if (l.status === 'yellow' && prev !== 'green') statuses[l.key] = 'yellow'
        else if (!prev) statuses[l.key] = 'grey'
      }
    }
    return statuses
  })

  function addLetter(letter: string) {
    if (currentGuess.value.length >= WORD_LENGTH) return
    currentGuess.value += letter.toLowerCase()
  }

  function deleteLetter() {
    if (currentGuess.value.length === 0) return
    currentGuess.value = currentGuess.value.slice(0, -1)
  }

  function submitGuess() {
    if (
      currentGuess.value.length !== WORD_LENGTH ||
      !isWordValid(currentGuess.value) ||
      isGameOver.value
    ) {
      return false
    }

    const formatted = formatGuess(currentGuess.value, solution)
    guesses.value[turn.value] = formatted
    isCorrect.value = currentGuess.value === solution
    history.value.push(currentGuess.value)
    currentGuess.value = ''
    turn.value++
    isGameOver.value = isCorrect.value || turn.value >= MAX_GUESSES
    return true
  }

  return {
    turn,
    currentGuess,
    guesses,
    history,
    isCorrect,
    isGameOver,
    keyboardStatuses,
    addLetter,
    deleteLetter,
    submitGuess,
  }
}
