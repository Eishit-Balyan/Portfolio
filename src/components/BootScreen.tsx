import { useEffect, useRef, useState } from 'react'
import { WINDOWS } from '../data/layout'
import { CONTACT_INFO } from '../data/contact'
import { Pixels } from './Pixels'
import { EB_MARK } from '../data/pixelArt'

const SEEN = 'eb-boot-seen'

const LINES: { text: string; ok?: boolean }[] = [
  { text: `EB-OS 1.0  (c) ${CONTACT_INFO.name}` },
  { text: 'mounting /home/eishit', ok: true },
  { text: `loading ${WINDOWS.length} windows`, ok: true },
  { text: 'third-party trackers: 0', ok: true },
  { text: 'login: guest (no password)' },
]
const STEP_MS = 380

function shouldBoot(): boolean {
  // The terminal boot sequence is part of the desktop workstation, not the mobile site.
  if (window.matchMedia('(max-width: 767px)').matches) return false
  try {
    if (sessionStorage.getItem(SEEN)) return false
  } catch {
    /* ignore */
  }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Short, skippable, once per tab. Any key, click or tap dismisses it. */
export function BootScreen() {
  const [show, setShow] = useState(shouldBoot)
  const [count, setCount] = useState(1)
  const [leaving, setLeaving] = useState(false)
  const done = useRef(false)

  const finish = () => {
    if (done.current) return
    done.current = true
    try {
      sessionStorage.setItem(SEEN, '1')
    } catch {
      /* ignore */
    }
    setLeaving(true)
    setTimeout(() => setShow(false), 220)
  }

  useEffect(() => {
    if (!show) return
    const timers = LINES.slice(1).map((_, i) => setTimeout(() => setCount(i + 2), (i + 1) * STEP_MS))
    timers.push(setTimeout(finish, LINES.length * STEP_MS + 450))
    const skip = () => finish()
    window.addEventListener('keydown', skip)
    document.body.style.overflow = 'hidden'
    return () => {
      timers.forEach(clearTimeout)
      window.removeEventListener('keydown', skip)
      document.body.style.overflow = ''
    }
    // finish only touches refs and setters
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show])

  if (!show) return null

  return (
    <div
      role="status"
      aria-label="Starting up"
      onPointerDown={finish}
      className={`fixed inset-0 z-[120] grid cursor-pointer place-items-center bg-bg px-6 transition-opacity duration-200 ${
        leaving ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-md font-mono text-xs leading-relaxed">
        <Pixels rows={EB_MARK} className="mb-5 h-7 w-auto text-accent" />
        {LINES.slice(0, count).map((l) => (
          <p key={l.text} className="flex justify-between gap-4 text-text-dim">
            <span className={l.text.startsWith('login') ? 'text-text' : undefined}>{l.text}</span>
            {l.ok && <span className="text-accent">[ ok ]</span>}
          </p>
        ))}
        <span className="cursor-block mt-1" aria-hidden="true" />
        <p className="mt-8 text-[10px] text-text-dim/70">any key to skip</p>
      </div>
    </div>
  )
}
