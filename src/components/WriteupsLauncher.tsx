import { useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, BookOpen } from 'lucide-react'
import { useSound } from '../audio/useSound'

const WRITEUPS_URL = '/docs/'

export function WriteupsLauncher() {
  const anchorRef = useRef<HTMLAnchorElement>(null)
  const [opening, setOpening] = useState(false)
  const [origin, setOrigin] = useState({ x: 0, y: 0 })
  const playSound = useSound()

  const openWriteups = (event: MouseEvent<HTMLAnchorElement>) => {
    // Preserve normal browser behaviour for open-in-new-tab and modified clicks.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (opening) return

    const rect = anchorRef.current?.getBoundingClientRect()
    if (rect) {
      setOrigin({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
    } else {
      setOrigin({ x: window.innerWidth / 2, y: 72 })
    }

    playSound('windowOpen')
    setOpening(true)
  }

  const revealStyle = {
    '--writeups-origin-x': `${origin.x}px`,
    '--writeups-origin-y': `${origin.y}px`,
  } as CSSProperties

  return createPortal(
    <>
      <a
        ref={anchorRef}
        href={WRITEUPS_URL}
        className="writeups-launcher"
        aria-label="Read My Writeups & Docs"
        onClick={openWriteups}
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
