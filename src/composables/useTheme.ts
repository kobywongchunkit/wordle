import { ref, watch } from 'vue'

function getInitialTheme(): boolean {
  const stored = localStorage.getItem('wordle_theme')
  if (stored) return stored === 'dark'
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function useTheme() {
  const dark = ref(getInitialTheme())

  watch(dark, (val) => {
    document.documentElement.classList.toggle('dark', val)
    localStorage.setItem('wordle_theme', val ? 'dark' : 'light')
  }, { immediate: true })

  function toggle() {
    dark.value = !dark.value
  }

  return { dark, toggle }
}
