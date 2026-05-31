<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import type { GameStats } from '../types/game'

const props = defineProps<{
  isCorrect: boolean
  turn: number
  solution: string
  stats: GameStats
}>()

const emit = defineEmits<{ 'play-again': [] }>()

const overlay = ref<HTMLElement | null>(null)
const playBtn = ref<HTMLElement | null>(null)

onMounted(() => {
  nextTick(() => playBtn.value?.focus())
  window.addEventListener('keydown', handleEscape)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleEscape)
})

function handleEscape(e: KeyboardEvent) {
  if (e.key === 'Escape') emit('play-again')
}

function handleKeyDown(e: KeyboardEvent) {
  if (e.key !== 'Tab' || !overlay.value) return
  const focusable = overlay.value.querySelectorAll<HTMLElement>(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  )
  if (focusable.length === 0) return
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  if (e.shiftKey) {
    if (document.activeElement === first) { e.preventDefault(); last.focus() }
  } else {
    if (document.activeElement === last) { e.preventDefault(); first.focus() }
  }
}

function buildShareText(): string {
  const lines = [`Wordle ${props.isCorrect ? props.turn : 'X'}/6`, '']
  for (let i = 0; i < (props.isCorrect ? props.turn : 6); i++) {
    lines.push('⬛'.repeat(5))
  }
  return lines.join('\n')
}

function handleShare() {
  navigator.clipboard.writeText(buildShareText())
}
</script>

<template>
  <div
    ref="overlay"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-title"
    @keydown="handleKeyDown"
  >
    <div class="bg-white dark:bg-zinc-800 rounded-lg p-8 max-w-sm w-full mx-4 shadow-xl text-center">
      <h2 id="modal-title" class="text-3xl font-bold mb-2 dark:text-white">
        {{ isCorrect ? 'You Won!' : 'Game Over' }}
      </h2>
      <p class="text-lg mb-6 dark:text-zinc-300">
        {{ isCorrect ? `Guessed in ${turn} turn${turn !== 1 ? 's' : ''}` : `The word was ${solution}` }}
      </p>

      <div class="grid grid-cols-5 gap-1 mb-6 text-sm dark:text-zinc-400">
        <div class="col-span-5 text-left font-semibold mb-1 dark:text-zinc-300">Statistics</div>
        <div class="flex flex-col items-center">
          <span class="text-2xl font-bold dark:text-white">{{ stats.gamesPlayed }}</span>
          <span>Played</span>
        </div>
        <div class="flex flex-col items-center">
          <span class="text-2xl font-bold dark:text-white">
            {{ stats.gamesPlayed > 0 ? Math.round((stats.wins / stats.gamesPlayed) * 100) : 0 }}%
          </span>
          <span>Win %</span>
        </div>
        <div class="flex flex-col items-center">
          <span class="text-2xl font-bold dark:text-white">{{ stats.currentStreak }}</span>
          <span>Streak</span>
        </div>
        <div class="flex flex-col items-center">
          <span class="text-2xl font-bold dark:text-white">{{ stats.maxStreak }}</span>
          <span>Max</span>
        </div>
      </div>

      <div class="flex gap-3 justify-center">
        <button
          ref="playBtn"
          @click="emit('play-again')"
          class="px-6 py-3 bg-wordle-green text-white rounded font-semibold hover:brightness-110 transition-all"
        >
          Play Again
        </button>
        <button
          @click="handleShare"
          class="px-6 py-3 bg-wordle-grey text-white rounded font-semibold hover:brightness-110 transition-all"
        >
          Share
        </button>
      </div>
    </div>
  </div>
</template>
