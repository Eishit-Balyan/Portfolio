import { useEffect, useState } from 'react'
import { Mail } from 'lucide-react'
import { useSound } from '../audio/useSound'

const SOCIALS = [
  { label: 'GH', href: '#', name: 'GitHub' },
  { label: 'IN', href: '#', name: 'LinkedIn' },
  { label: 'TW', href: '#', name: 'Twitter' },
]

const WORDS = ['Eishit', 'a Developer', 'a Cyber Enthusiast', 'a Problem Solver']

export function HeroWindow() {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const playSound = useSound()

  useEffect(() => {
    if (text && !isDeleting) {
      playSound('typeTick')
    }
  }, [text, isDeleting, playSound])

  useEffect(() => {
    const currentWord = WORDS[wordIndex % WORDS.length]

    if (!isDeleting && text === currentWord) {
      const pauseTimer = setTimeout(() => setIsDeleting(true), 1200)
      return () => clearTimeout(pauseTimer)
    }

    if (isDeleting && text === '') {
      setIsDeleting(false)
      setWordIndex((i) => (i + 1) % WORDS.length)
      return
    }

    const timer = setTimeout(
      () => {
        setText((prev) =>
          isDeleting
            ? currentWord.slice(0, prev.length - 1)
            : currentWord.slice(0, prev.length + 1),
        )
      },
      isDeleting ? 45 : 85,
    )

    return () => clearTimeout(timer)
  }, [text, isDeleting, wordIndex])

  return (
    <div className="flex h-full flex-col justify-center gap-6 py-2">
      <p className="text-xs text-accent crt-text-glow font-mono">// hello, world! [SYSTEM_READY]</p>

      <h1
        style={{ fontFamily: 'var(--font-display)' }}
        className="text-4xl leading-[1.05] text-text md:text-6xl crt-text-glow"
      >
        I'm
        <br />
        <span className="inline-block">
          {text}
          <span className="crt-cursor ml-1" />
        </span>
      </h1>

      <p className="text-accent crt-text-glow font-mono text-sm">&gt; software developer</p>

      <p className="max-w-md text-sm leading-relaxed text-text-dim">
        I build scalable web applications and turn ideas into impactful
        products with clean, efficient code.
      </p>

      <div className="flex flex-wrap gap-3 pt-1">
        <button className="border border-accent bg-accent/15 px-4 py-2 text-xs text-accent shadow-[0_0_12px_var(--color-phosphor-glow)] transition-all hover:bg-accent/30 hover:scale-[1.02]">
          &gt;[ VIEW MY WORK ]
        </button>
        <button className="border border-border bg-panel/40 px-4 py-2 text-xs text-text-dim transition-all hover:border-accent hover:text-accent hover:shadow-[0_0_10px_var(--color-phosphor-glow)]">
          [ DOWNLOAD RESUME ↓ ]
        </button>
      </div>

      <div className="flex gap-3 pt-2">
        {SOCIALS.map(({ label, href, name }) => (
          <a
            key={name}
            href={href}
            aria-label={name}
            className="flex h-9 w-9 items-center justify-center border border-border text-[10px] text-text-dim transition-all hover:border-accent hover:text-accent hover:shadow-[0_0_10px_var(--color-phosphor-glow)]"
          >
            {label}
          </a>
        ))}
        <a
          href="mailto:hello@example.com"
          aria-label="Email"
          className="flex h-9 w-9 items-center justify-center border border-border text-text-dim transition-all hover:border-accent hover:text-accent hover:shadow-[0_0_10px_var(--color-phosphor-glow)]"
        >
          <Mail size={16} />
        </a>
      </div>
    </div>
  )
}


