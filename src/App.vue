<script setup lang="ts">
import Game from './components/Game.vue'
import { pickRandomWord } from './services/wordService'
import { ref } from 'vue'
import { useTheme } from './composables/useTheme'

const { dark, toggle } = useTheme()

const gameKey = ref(0)
const params = new URLSearchParams(window.location.search)
const solution = ref(params.get('solution') || pickRandomWord())

function newGame() {
  solution.value = pickRandomWord()
  gameKey.value++
}
</script>

<template>
  <div class="min-h-dvh bg-white dark:bg-wordle-bg-dark flex flex-col items-center">
    <header class="relative w-full border-b border-zinc-200 dark:border-zinc-700">
      <h1 class="text-3xl font-bold text-center py-4 tracking-wide text-black dark:text-white">
        Wordle
      </h1>
      <button
        @click="toggle"
        class="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        :aria-label="dark ? 'Switch to light mode' : 'Switch to dark mode'"
      >
        <svg v-if="dark" class="size-6 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="5" />
          <g stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="12" y1="1" x2="12" y2="4" />
            <line x1="12" y1="20" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="6.34" y2="6.34" />
            <line x1="17.66" y1="17.66" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="4" y2="12" />
            <line x1="20" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="6.34" y2="17.66" />
            <line x1="17.66" y1="6.34" x2="19.78" y2="4.22" />
          </g>
        </svg>
        <svg v-else class="size-6 text-zinc-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </button>
    </header>

    <main class="flex-1 flex items-center justify-center py-8">
      <Game :key="gameKey" :solution="solution" @new-game="newGame" />
    </main>
  </div>
</template>
