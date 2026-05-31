<script setup lang="ts">
import type { GuessLetter } from '../types/game'
import { MAX_GUESSES } from '../constants/game'
import Row from './Row.vue'

defineProps<{
  guesses: (GuessLetter[] | null)[]
  currentGuess: string
  turn: number
  invalidShake: boolean
}>()
</script>

<template>
  <div class="grid grid-rows-6 gap-1.5">
    <Row
      v-for="i in MAX_GUESSES"
      :key="i - 1"
      :guess="guesses[i - 1]"
      :current-guess="i - 1 === turn ? currentGuess : undefined"
      :is-current="i - 1 === turn"
      :is-invalid="i - 1 === turn && invalidShake"
    />
  </div>
</template>
