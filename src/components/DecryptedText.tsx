import { useCallback, useEffect, useMemo, useRef, useState, type HTMLAttributes } from 'react'

type DecryptedTextProps = Omit<HTMLAttributes<HTMLSpanElement>, 'onAnimationStart'> & {
  text: string
  speed?: number
  maxIterations?: number
  sequential?: boolean
  revealDirection?: 'start' | 'end' | 'center' | 'random'
  useOriginalCharsOnly?: boolean
  characters?: string
  className?: string
  parentClassName?: string
  encryptedClassName?: string
  animateOn?: 'hover' | 'click' | 'view' | 'inViewHover'
  clickMode?: 'once' | 'toggle'
  effect?: 'scramble' | 'fade' | 'flip'
  scrambleColor?: string
  loop?: boolean
  loopDelay?: number
  hoverRadius?: number
}

/** Small, dependency-free decrypted-text reveal used by the first-load intro. */
export default function DecryptedText({
  text,
  speed = 50,
  maxIterations = 10,
  sequential = false,
  revealDirection = 'start',
  useOriginalCharsOnly = false,
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+',
  className = '',
  parentClassName = '',
  encryptedClassName = '',
  animateOn = 'hover',
  clickMode = 'once',
  effect = 'scramble',
  scrambleColor = '#2bb673',
  loop = false,
  loopDelay = 2000,
  hoverRadius = 0,
  ...spanProps
}: DecryptedTextProps) {
  const chars = useMemo(() => Array.from(text), [text])
  const pool = useMemo(() => {
    const letters = chars.filter((char) => !/\s/.test(char))
    const source = useOriginalCharsOnly ? Array.from(new Set(letters)) : Array.from(characters)
    return source.length ? source : letters
  }, [chars, characters, useOriginalCharsOnly])
  const startsHidden = animateOn === 'click' || animateOn === 'view' || animateOn === 'inViewHover'
  const reduced = typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true
  const [revealed, setRevealed] = useState(() => chars.map((char) => !startsHidden || /\s/.test(char)))
  const [scrambled, setScrambled] = useState(() =>
    chars.map((char, index) => /\s/.test(char) ? char : (pool[index % Math.max(1, pool.length)] ?? char)),
  )
  const containerRef = useRef<HTMLSpanElement | null>(null)
  const timerRef = useRef<number | null>(null)
  const startedRef = useRef(false)
  const targetRef = useRef(false)

  const makeOrder = useCallback(() => {
    const order = chars.map((char, index) => /\s/.test(char) ? -1 : index).filter((index) => index >= 0)
    if (revealDirection === 'end') return order.reverse()
    if (revealDirection === 'center') {
      const middle = (chars.length - 1) / 2
      return order.sort((a, b) => Math.abs(a - middle) - Math.abs(b - middle))
    }
    if (revealDirection === 'random') {
      for (let i = order.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[order[i], order[j]] = [order[j], order[i]]
      }
    }
    return order
  }, [chars, revealDirection])

  const start = useCallback((forceRestart = false) => {
    if (reduced) {
      setRevealed(chars.map(() => true))
      setScrambled(chars)
      startedRef.current = true
      return
    }
    if (startedRef.current && !forceRestart) return
    startedRef.current = true
    window.clearInterval(timerRef.current ?? undefined)

    const order = makeOrder()
    const mask = chars.map((char) => /\s/.test(char))
    let cursor = 0
    let iteration = 0
    const interval = Math.max(24, speed)

    setRevealed(mask)
    targetRef.current = true
    timerRef.current = window.setInterval(() => {
      iteration += 1
      setScrambled(chars.map((char, index) => {
        if (mask[index] || /\s/.test(char)) return char
        return pool[Math.floor(Math.random() * pool.length)] ?? char
      }))

      if (sequential) {
        const next = order[cursor]
        if (next !== undefined) mask[next] = true
        cursor += 1
      } else if (iteration >= Math.max(1, maxIterations)) {
        order.forEach((index) => { mask[index] = true })
        cursor = order.length
      }

      setRevealed(mask.slice())
      if (cursor >= order.length) {
        window.clearInterval(timerRef.current ?? undefined)
        timerRef.current = null
        setScrambled(chars)
        if (loop) {
          window.setTimeout(() => {
            startedRef.current = false
            start(true)
          }, Math.max(0, loopDelay))
        }
      }
    }, interval)
  }, [chars, loop, loopDelay, makeOrder, maxIterations, pool, reduced, sequential, speed])

  useEffect(() => {
    if (animateOn === 'view' || animateOn === 'inViewHover') {
      const node = containerRef.current
      if (!node || typeof IntersectionObserver === 'undefined') {
        start()
        return
      }
      const observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          start()
          observer.disconnect()
        }
      }, { threshold: 0.1 })
      observer.observe(node)
      return () => observer.disconnect()
    }
  }, [animateOn, start])

  useEffect(() => () => {
    window.clearInterval(timerRef.current ?? undefined)
  }, [])

  const handleHover = () => {
    if (animateOn === 'hover' || animateOn === 'inViewHover') start(animateOn === 'hover')
  }
  const handleClick = () => {
    if (animateOn !== 'click') return
    if (clickMode === 'toggle' && targetRef.current) {
      startedRef.current = false
      setRevealed(chars.map((char) => /\s/.test(char)))
      targetRef.current = false
      return
    }
    start()
  }

  // These options are part of the upstream component API; the intro uses a
  // single sequential pass, so local hover tracking and flip modes are not needed.
  void effect
  void hoverRadius

  return (
    <span
      ref={containerRef}
      className={parentClassName}
      aria-label={text}
      {...spanProps}
      onMouseEnter={(event) => {
        handleHover()
        spanProps.onMouseEnter?.(event)
      }}
      onClick={(event) => {
        handleClick()
        spanProps.onClick?.(event)
      }}
    >
      <span aria-hidden="true">
        {chars.map((char, index) => {
          const shown = revealed[index]
          return (
            <span
              key={index}
              className={shown ? className : encryptedClassName}
              style={{
                color: shown ? undefined : scrambleColor,
                opacity: shown ? 1 : 0.62,
                transition: 'color .35s ease, opacity .35s ease',
                display: 'inline-block',
              }}
            >
              {shown ? char : (scrambled[index] ?? char)}
            </span>
          )
        })}
      </span>
    </span>
  )
}
