import { useState, useEffect } from 'react'

function getInitialTheme(): boolean {
  const stored = localStorage.getItem('wordle_theme')
  if (stored) return stored === 'dark'
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function useTheme() {
  const [dark, setDark] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('wordle_theme', dark ? 'dark' : 'light')
  }, [dark])

  function toggle() {
    setDark((d) => !d)
  }

  return { dark, toggle }
}
