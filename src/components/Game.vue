<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useGame } from '../composables/useGame'
import { isWordValid } from '../utils/wordUtils'
import { WORD_LENGTH } from '../constants/game'
import { updateStats } from '../utils/storage'
import Grid from './Grid.vue'
import Keyboard from './Keyboard.vue'
import Modal from './Modal.vue'

const props = defineProps<{ solution: string }>()
const emit = defineEmits<{ 'new-game': [] }>()

const game = useGame(props.solution)
const showModal = ref(false)
const stats = ref<ReturnType<typeof updateStats> | null>(null)
const invalidShake = ref(false)

function onKeyup(e: KeyboardEvent) {
  if (showModal.value) return
  if (e.key === 'Escape') { emit('new-game'); return }
  if (game.isGameOver.value) return
  if (e.key === 'Enter') { handleSubmit(); return }
  if (e.key === 'Backspace') { game.deleteLetter(); return }
  if (/^[a-zA-Z]$/.test(e.key)) game.addLetter(e.key)
}

function handleSubmit() {
  if (game.currentGuess.value.length !== WORD_LENGTH) return
  if (!isWordValid(game.currentGuess.value)) {
    invalidShake.value = true
    setTimeout(() => invalidShake.value = false, 500)
    return
  }
  game.submitGuess()
}

watch(() => game.isGameOver.value, (over) => {
  if (over) {
    setTimeout(() => {
      stats.value = updateStats(game.isCorrect.value, game.turn.value)
      showModal.value = true
    }, 1500)
  }
})

onMounted(() => window.addEventListener('keyup', onKeyup))
onUnmounted(() => window.removeEventListener('keyup', onKeyup))
</script>

<template>
  <div class="flex flex-col items-center gap-4 select-none">
    <Grid
      :guesses="game.guesses.value"
      :current-guess="game.currentGuess.value"
      :turn="game.turn.value"
      :invalid-shake="invalidShake"
    />

    <Keyboard
      :statuses="game.keyboardStatuses.value"
      @letter="game.addLetter"
      @enter="handleSubmit"
      @delete="game.deleteLetter"
    />

    <div class="sr-only" aria-live="polite" aria-atomic="true">
      {{ game.isGameOver.value
        ? game.isCorrect.value
          ? `Correct! You guessed in ${game.turn.value} turns.`
          : `Game over. The word was ${solution}.`
        : `${game.turn.value + 1} of 6 guesses, ${game.currentGuess.value.length} letters typed`
      }}
    </div>

    <Modal
      v-if="showModal && stats"
      :is-correct="game.isCorrect.value"
      :turn="game.turn.value"
      :solution="solution"
      :stats="stats"
      :guesses="game.guesses.value"
      @play-again="emit('new-game')"
    />
  </div>
</template>
