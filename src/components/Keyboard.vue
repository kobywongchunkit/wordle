<script setup lang="ts">
import { KEYBOARD_ROWS } from '../constants/game'

defineProps<{
  statuses: Record<string, string>
}>()

const emit = defineEmits<{
  letter: [key: string]
  enter: []
  delete: []
}>()

function handleClick(key: string) {
  if (key === 'Enter') emit('enter')
  else if (key === 'Backspace') emit('delete')
  else emit('letter', key)
}
</script>

<template>
  <div class="flex flex-col gap-1.5 max-w-xl w-full px-2">
    <div
      v-for="(row, ri) in KEYBOARD_ROWS"
      :key="ri"
      class="flex justify-center gap-1.5"
    >
      <button
        v-for="key in row"
        :key="key"
        :class="[
          'flex items-center justify-center rounded font-semibold text-sm h-14 cursor-pointer select-none uppercase transition-colors',
          key === 'Enter' || key === 'Backspace' ? 'px-4 min-w-[65px]' : 'w-10',
          statuses[key]
            ? statuses[key] === 'green' ? 'bg-wordle-green text-white'
              : statuses[key] === 'yellow' ? 'bg-wordle-yellow text-white'
              : 'bg-wordle-darkgrey text-white'
            : 'bg-wordle-key-bg text-black dark:bg-wordle-key-bg-dark dark:text-white'
        ]"
        @click="handleClick(key)"
        :aria-label="key"
        :aria-pressed="!!statuses[key]"
      >
        <svg v-if="key === 'Backspace'" xmlns="http://www.w3.org/2000/svg" class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
          <line x1="18" y1="9" x2="12" y2="15" />
          <line x1="12" y1="9" x2="18" y2="15" />
        </svg>
        <template v-else>{{ key }}</template>
      </button>
    </div>
  </div>
</template>
