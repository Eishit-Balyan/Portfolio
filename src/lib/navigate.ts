import { useWindowStore } from '../store/windowStore'

/** Opens a window (if hidden) and scrolls it into view. */
export function openWindow(id: string) {
  useWindowStore.getState().reopen(id)
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  setTimeout(() => {
    document
      .getElementById(`window-${id}`)
      ?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
  }, 30)
}
