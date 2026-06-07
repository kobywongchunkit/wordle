import { ref, watch } from 'vue'

function getInitialTheme(): boolean {
  try {
    const stored = localStorage.getItem('wordle_theme')
    if (stored) return stored === 'dark'
  } catch {}
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function useTheme() {
  const dark = ref(getInitialTheme())

  watch(dark, (val) => {
    document.documentElement.classList.toggle('dark', val)
    try {
      localStorage.setItem('wordle_theme', val ? 'dark' : 'light')
    } catch {}
  }, { immediate: true })

  function toggle() {
    dark.value = !dark.value
  }

  return { dark, toggle }
}
