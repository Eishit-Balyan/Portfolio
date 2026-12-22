import { useEffect, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, BookOpen } from 'lucide-react'
import { useSound } from '../audio/useSound'
import { introDelay } from '../lib/intro'

const WRITEUPS_URL = '/docs/'

// Matches the breakpoint where App swaps the desktop workstation for the mobile layout.
const MOBILE_QUERY = '(max-width: 767px)'
const FADE_START_MS = 5800
const FADE_MS = 600

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches)

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY)
    const onChange = () => setIsMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return isMobile
}

export function WriteupsLauncher() {
  const [opening, setOpening] = useState(false)
  const [origin, setOrigin] = useState({ x: 0, y: 0 })
  const playSound = useSound()
  const isMobile = useIsMobile()
  const [phase, setPhase] = useState<'shown' | 'leaving' | 'gone'>('shown')

  // Mobile only: show the pill for 5 seconds, fade it out, then remove it.
  // Desktop keeps the pill permanently.
  useEffect(() => {
    if (!isMobile || opening) return

    const delay = Math.max(0, FADE_START_MS + introDelay - performance.now())
    const fadeTimer = window.setTimeout(
      () => setPhase((current) => current === 'shown' ? 'leaving' : current),
      delay,
    )
    const removeTimer = window.setTimeout(
      () => setPhase('gone'),
      delay + FADE_MS + 40,
    )

    return () => {
      window.clearTimeout(fadeTimer)
      window.clearTimeout(removeTimer)
    }
  }, [isMobile, opening])

  // Pressing Back restores the page from cache: clear the overlay so it isn't stuck.
  useEffect(() => {
    const reset = () => setOpening(false)
    window.addEventListener('pageshow', reset)
    return () => window.removeEventListener('pageshow', reset)
  }, [])

  const showPill = !isMobile || phase !== 'gone'
  const leaving = isMobile && phase === 'leaving'

  // One handler for every /docs/ link, including the mobile dossier button.
  useEffect(() => {
    const openWriteups = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const link = target.closest<HTMLAnchorElement>(`a[href="${WRITEUPS_URL}"]`)
      if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      event.preventDefault()
      const rect = link.getBoundingClientRect()
      setOrigin({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
      playSound('windowOpen')
      setOpening(true)
    }

    document.addEventListener('click', openWriteups, true)
    return () => document.removeEventListener('click', openWriteups, true)
  }, [playSound])

  const revealStyle = {
    '--writeups-origin-x': `${origin.x}px`,
    '--writeups-origin-y': `${origin.y}px`,
  } as CSSProperties

  return createPortal(
    <>
      {showPill && (
        <a
          href={WRITEUPS_URL}
          className={leaving ? 'writeups-launcher writeups-launcher--leaving' : 'writeups-launcher'}
          aria-label="Read My Writeups & Docs"
        >
          <span className="writeups-launcher__icon" aria-hidden="true">
            <BookOpen size={18} strokeWidth={1.8} />
          </span>
          <span className="writeups-launcher__copy">
            <span className="writeups-launcher__title">Read My Writeups &amp; Docs</span>
            <span className="writeups-launcher__subtitle">Technical Notes <i>·</i> Project Docs <i>·</i> Manuals</span>
          </span>
          <span className="writeups-launcher__arrow" aria-hidden="true">
            <ArrowUpRight size={17} strokeWidth={2} />
          </span>
        </a>
      )}

      {opening && (
        <div
          className="writeups-reveal"
          style={revealStyle}
          aria-hidden="true"
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && event.animationName === 'writeups-circle-reveal') {
              window.location.assign(WRITEUPS_URL)
            }
          }}
        />
      )}
    </>,
    document.body,
  )
}
