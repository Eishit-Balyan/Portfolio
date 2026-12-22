const SEEN = 'eb-intro-seen'
export const INTRO_MS = 5200

function shouldShow() {
  try {
    return !sessionStorage.getItem(SEEN)
  } catch {
    return true
  }
}

/** Decided once per page load, so other timers can wait for the intro. */
export const showIntro = shouldShow()
export const introDelay = showIntro ? INTRO_MS : 0

export function markIntroSeen() {
  try {
    sessionStorage.setItem(SEEN, '1')
  } catch {
    /* ignore */
  }
}
