import { create } from 'zustand'

export type ThemeId = 'green' | 'amber' | 'ice'

export const THEMES: { id: ThemeId; label: string; color: string }[] = [
  { id: 'green', label: 'green', color: '#4d9e6d' },
  { id: 'amber', label: 'amber', color: '#cf9a3f' },
  { id: 'ice', label: 'ice', color: '#5fb0d4' },
]

const KEY = 'eb-theme'

function read(): ThemeId {
  try {
    const v = localStorage.getItem(KEY)
    if (v === 'green' || v === 'amber' || v === 'ice') return v
  } catch {
    /* storage can be blocked */
  }
  return 'green'
}

function apply(t: ThemeId) {
  document.documentElement.dataset.theme = t
}

interface ThemeStore {
  theme: ThemeId
  setTheme: (t: ThemeId) => void
}

export const useThemeStore = create<ThemeStore>((set) => {
  const initial = read()
  apply(initial)
  return {
    theme: initial,
    setTheme: (t) => {
      apply(t)
      try {
        localStorage.setItem(KEY, t)
      } catch {
        /* ignore */
      }
      set({ theme: t })
    },
  }
})
