<script setup lang="ts">
import { onMounted } from 'vue'
import {
  isDark,
  initializeTheme,
  beginThemeTransition,
  endThemeTransition,
  setTheme,
} from '../themeState'

type Variant = 'diamond'

withDefaults(defineProps<{
  variant?: Variant
  duration?: number
}>(), {
  variant: 'diamond',
  duration: 520,
})

onMounted(initializeTheme)

function toggleTheme(event: MouseEvent, duration: number) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  if (beginThemeTransition()) return

  const nextTheme = isDark.value ? 'light' : 'dark'
  const button = event.currentTarget as HTMLButtonElement
  const rect = button.getBoundingClientRect()
  const x = rect.left + rect.width / 2
  const y = rect.top + rect.height / 2
  const root = document.documentElement
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const viewDocument = document as Document & {
    startViewTransition?: (callback: () => void) => {
      ready: Promise<void>
      finished: Promise<void>
    }
  }

  const apply = () => setTheme(nextTheme)

  if (reduceMotion || !viewDocument.startViewTransition) {
    apply()
    endThemeTransition()
    return
  }

  const farthestCorner = Math.max(
    Math.hypot(x, y),
    Math.hypot(window.innerWidth - x, y),
    Math.hypot(x, window.innerHeight - y),
    Math.hypot(window.innerWidth - x, window.innerHeight - y),
  )
  const radius = Math.ceil(farthestCorner * 1.25)
  const collapsed = `polygon(${x}px ${y}px, ${x}px ${y}px, ${x}px ${y}px, ${x}px ${y}px)`
  const diamond = `polygon(${x}px ${y - radius}px, ${x + radius}px ${y}px, ${x}px ${y + radius}px, ${x - radius}px ${y}px)`

  root.dataset.magicuiThemeVt = 'active'
  root.style.setProperty('--magicui-theme-toggle-vt-duration', `${duration}ms`)

  try {
    const transition = viewDocument.startViewTransition(apply)
    transition.ready.then(() => {
      root.animate(
        { clipPath: [collapsed, diamond] },
        {
          duration,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'both',
          pseudoElement: '::view-transition-new(root)',
        } as KeyframeAnimationOptions,
      )
    }).catch(() => {
      /* The theme is already applied; unsupported transition animation is harmless. */
    })

    transition.finished.finally(endThemeTransition).catch(endThemeTransition)
  } catch {
    apply()
    endThemeTransition()
  }
}
</script>

<template>
  <button
    type="button"
    class="fn-theme-toggle"
    :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
    :aria-pressed="isDark"
    :title="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
    @click="toggleTheme($event, duration)"
  >
    <svg v-if="isDark" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
    <svg v-else viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.985 12.486A9 9 0 1 1 11.516 3.03a7 7 0 0 0 9.469 9.456Z" />
    </svg>
    <span class="fn-sr-only">{{ isDark ? 'Light theme' : 'Dark theme' }}</span>
  </button>
</template>
