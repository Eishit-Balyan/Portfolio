import { useState, useRef, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, BookOpen } from 'lucide-react'
import { useSound } from '../audio/useSound'

const FULL_TITLE = 'Read My Writeups & Docs'
const SUBTITLE = 'Technical Notes · Project Docs · Manuals'

interface RevealOrigin {
  x: number
  y: number
}

export function FloatingDocsPopup() {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [visible, setVisible] = useState(false)
  const [typedCount, setTypedCount] = useState(0)
  const [revealOrigin, setRevealOrigin] = useState<RevealOrigin | null>(null)
  const prefersReducedMotion = useReducedMotion()
  const playSound = useSound()

  // 3-second delay before the popup drops in
  useEffect(() => {
    const delay = prefersReducedMotion ? 100 : 3000
    const showTimer = setTimeout(() => {
      setVisible(true)
    }, delay)
    return () => clearTimeout(showTimer)
  }, [prefersReducedMotion])

  // Typewriter effect after the pill settles (down then up)
  useEffect(() => {
    if (!visible || prefersReducedMotion) return

    let intervalId: ReturnType<typeof setInterval> | null = null
    const startTyping = setTimeout(() => {
      intervalId = setInterval(() => {
        setTypedCount((prev) => {
          if (prev >= FULL_TITLE.length) {
            if (intervalId) clearInterval(intervalId)
            return prev
          }
          return prev + 1
        })
      }, 42)
    }, 650)

    return () => {
      clearTimeout(startTyping)
      if (intervalId) clearInterval(intervalId)
    }
  }, [visible, prefersReducedMotion])

  const handleOpen = () => {
    if (revealOrigin) return

    playSound('windowOpen')

    const rect = buttonRef.current?.getBoundingClientRect()
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 48
    const y = rect ? rect.top + rect.height / 2 : 72

    setRevealOrigin({ x, y })

    const delay = prefersReducedMotion ? 100 : 1800
    setTimeout(() => {
      window.location.assign('/docs/')
    }, delay)
  }

  if (!visible) return null

  const effectiveCount = prefersReducedMotion ? FULL_TITLE.length : typedCount
  const typedTitle = FULL_TITLE.slice(0, effectiveCount)
  const typingDone = effectiveCount >= FULL_TITLE.length

  return (
    <>
      <div className="pointer-events-none fixed top-[64px] right-4 sm:right-6 lg:right-8 z-40 flex justify-end">
        <motion.button
          ref={buttonRef}
          type="button"
          onClick={handleOpen}
          disabled={Boolean(revealOrigin)}
          aria-label={FULL_TITLE}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { y: -80, opacity: 0, scale: 0.96 }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { y: [-80, 12, 0], opacity: [0, 1, 1], scale: [0.96, 1.01, 1] }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0.2 }
              : { duration: 0.85, times: [0, 0.65, 1], ease: [0.22, 1, 0.36, 1] }
          }
          whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          className="pointer-events-auto inline-flex items-center gap-3 rounded-full border border-[#d9d2c3] bg-[#f8f5ee] px-4 py-2.5 text-left text-[#1d1c18] shadow-[0_14px_34px_-8px_rgba(0,0,0,0.5),0_2px_6px_-1px_rgba(0,0,0,0.2)] transition-colors hover:bg-[#fdfcf9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer disabled:cursor-wait"
        >
          {/* Left icon with soft sage wash */}
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2f6b4c]/12 text-[#2f6b4c]">
            <BookOpen size={17} strokeWidth={1.9} />
          </span>

          <span className="h-7 w-px shrink-0 bg-[#dcd5c7]" aria-hidden="true" />

          {/* Typed title + subtitle */}
          <span className="flex flex-col pr-1">
            <span className="font-mono text-[13px] font-medium tracking-[-0.02em] text-[#1d1c18] min-w-[205px] sm:min-w-[220px]">
              {typedTitle}
              {!typingDone && (
                <span className="ml-0.5 inline-block h-3.5 w-[2px] align-middle bg-[#2f6b4c]" />
              )}
            </span>
            <span
              className={`font-mono text-[10px] text-[#6b665c] transition-opacity duration-500 ${
                typingDone ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {SUBTITLE}
            </span>
          </span>

          {/* Right circular action indicator */}
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2f523a] text-[#f9f7f2]">
            <ArrowUpRight size={15} strokeWidth={2.2} />
          </span>
        </motion.button>
      </div>

      {/* Slow, smooth circular CSS reveal expanding from the popup's position */}
      {revealOrigin && (
        <motion.div
          aria-hidden="true"
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { clipPath: `circle(0px at ${revealOrigin.x}px ${revealOrigin.y}px)` }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { clipPath: `circle(165vmax at ${revealOrigin.x}px ${revealOrigin.y}px)` }
          }
          transition={{
            duration: prefersReducedMotion ? 0.1 : 1.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed inset-0 z-[100] bg-[#f9f7f2]"
        />
      )}
    </>
  )
}
