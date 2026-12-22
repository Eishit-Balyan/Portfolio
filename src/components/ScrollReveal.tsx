import { useEffect } from 'react'

const TARGETS = '[id^="window-"], .dossier-profile, .dossier-featured-resume, .dossier-index-heading, .dossier-tab, .dossier-record, .dossier-footer'

/** Fades blocks in each time they enter the viewport, scrolling down or back up. */
export function ScrollReveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement
          if (e.intersectionRatio >= 0.08) el.dataset.reveal = 'in'
          else if (!e.isIntersecting) el.dataset.reveal = 'out'
        }
      },
      { threshold: [0, 0.08] },
    )
    const scan = () => document.querySelectorAll(TARGETS).forEach((el) => io.observe(el))
    scan()
    // Windows and dossier records mount later, so watch for them.
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
  return null
}
