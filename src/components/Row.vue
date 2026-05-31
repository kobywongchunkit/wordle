<script setup lang="ts">
import type { GuessLetter } from '../types/game'
import { WORD_LENGTH } from '../constants/game'

defineProps<{
  guess: GuessLetter[] | null
  currentGuess?: string
  isCurrent: boolean
  isInvalid: boolean
}>()
</script>

<template>
  <div v-if="guess" :class="['flex gap-1.5', { 'animate-shake': isInvalid }]">
    <div
      v-for="(letter, i) in guess"
      :key="i"
      :class="[
        'flex size-14 items-center justify-center rounded font-bold text-2xl uppercase border-2',
        letter.status === 'green' ? 'bg-wordle-green text-white border-wordle-green' :
        letter.status === 'yellow' ? 'bg-wordle-yellow text-white border-wordle-yellow' :
        letter.status === 'grey' ? 'bg-wordle-grey text-white border-wordle-grey' :
        'border-wordle-lightgrey'
      ]"
      :style="{ animation: `flip 0.3s ease ${i * 0.1}s forwards` }"
      :aria-label="`${letter.key}, ${letter.status}`"
    >{{ letter.key }}</div>
  </div>

  <div v-else-if="isCurrent && currentGuess !== undefined" :class="['flex gap-1.5', { 'animate-shake': isInvalid }]">
    <div
      v-for="i in WORD_LENGTH"
      :key="i - 1"
      :class="[
        'flex size-14 items-center justify-center rounded font-bold text-2xl uppercase border-2',
        currentGuess[i - 1]
          ? 'border-wordle-grey text-black dark:text-white animate-pop'
          : 'border-wordle-lightgrey dark:border-wordle-darkgrey'
      ]"
    >{{ currentGuess[i - 1] || '' }}</div>
  </div>

  <div v-else class="flex gap-1.5">
    <div
      v-for="i in WORD_LENGTH"
      :key="i - 1"
      class="flex size-14 items-center justify-center rounded border-2 border-wordle-lightgrey dark:border-wordle-darkgrey"
    />
  </div>
</template>
