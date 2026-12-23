import { ref } from 'vue'

export type FieldNotesTheme = 'light' | 'dark'

export const isDark = ref(false)

let initialized = false
let transitionInProgress = false

export function initializeTheme() {
  if (initialized || typeof document === 'undefined') return
  initialized = true

  let theme: FieldNotesTheme = 'light'
  try {
    theme = localStorage.getItem('field-notes-theme') === 'dark' ? 'dark' : 'light'
  } catch {
    /* Private browsing can block localStorage; default to light. */
  }

  setTheme(theme, false)
}

export function setTheme(theme: FieldNotesTheme, persist = true) {
  isDark.value = theme === 'dark'
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', isDark.value)
    document.documentElement.style.colorScheme = theme
  }
  if (persist) {
    try {
      localStorage.setItem('field-notes-theme', theme)
    } catch {
      /* Theme remains active for the current page if storage is unavailable. */
    }
  }
}

export function beginThemeTransition() {
  if (transitionInProgress) return true
  transitionInProgress = true
  return false
}

export function endThemeTransition() {
  transitionInProgress = false
  const root = document.documentElement
  delete root.dataset.magicuiThemeVt
  root.style.removeProperty('--magicui-theme-toggle-vt-duration')
}
