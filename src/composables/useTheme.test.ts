import { describe, it, expect, beforeEach, vi } from 'vitest'
import { nextTick } from 'vue'
import { useTheme } from './useTheme'

function getHtmlClass() {
  return document.documentElement.classList.contains('dark')
}

beforeEach(() => {
  document.documentElement.classList.remove('dark')
  localStorage.clear()
  vi.stubGlobal('matchMedia', () => ({ matches: false }))
})

describe('useTheme', () => {
  it('initializes from localStorage when set', () => {
    localStorage.setItem('wordle_theme', 'dark')
    const { dark } = useTheme()
    expect(dark.value).toBe(true)
    expect(getHtmlClass()).toBe(true)
  })

  it('initializes from localStorage as light', () => {
    localStorage.setItem('wordle_theme', 'light')
    const { dark } = useTheme()
    expect(dark.value).toBe(false)
    expect(getHtmlClass()).toBe(false)
  })

  it('defaults to light when no stored preference', () => {
    const { dark } = useTheme()
    expect(dark.value).toBe(false)
    expect(getHtmlClass()).toBe(false)
  })

  it('toggle flips the value', async () => {
    const { dark, toggle } = useTheme()
    expect(dark.value).toBe(false)

    toggle()
    await nextTick()
    expect(dark.value).toBe(true)
    expect(getHtmlClass()).toBe(true)
    expect(localStorage.getItem('wordle_theme')).toBe('dark')

    toggle()
    await nextTick()
    expect(dark.value).toBe(false)
    expect(getHtmlClass()).toBe(false)
    expect(localStorage.getItem('wordle_theme')).toBe('light')
  })

  it('persists to localStorage on toggle', async () => {
    const { dark, toggle } = useTheme()
    expect(dark.value).toBe(false)

    toggle()
    await nextTick()
    expect(localStorage.getItem('wordle_theme')).toBe('dark')

    toggle()
    await nextTick()
    expect(localStorage.getItem('wordle_theme')).toBe('light')
  })
})
