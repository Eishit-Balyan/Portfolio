import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { BANNER, complete, run, type Line, type Tone } from '../terminal/engine'
import { openWindow } from '../lib/navigate'
import { useThemeStore } from '../store/themeStore'

interface Entry {
  id: number
  cmd?: string
  lines: Line[]
}

const TONE: Record<Tone, string> = {
  dim: 'text-text-dim',
  accent: 'text-accent',
  warn: 'text-warn',
  err: 'text-danger',
}

const QUICK = ['help', 'ls', 'projects', 'whoami']

/**
 * A small fake shell. It only prints text from the site's own data files; no
 * HTML is ever injected, and links are built from structured segments.
 */
export function TerminalWindow() {
  const setTheme = useThemeStore((s) => s.setTheme)
  const [entries, setEntries] = useState<Entry[]>(() => [
    { id: 0, lines: BANNER },
    // start with `help` already run so the window is never an empty box
    { id: 1, cmd: 'help', lines: run('help', { openWindow, setTheme: () => {}, history: [] }).lines },
  ])
  const [value, setValue] = useState('')
  const [past, setPast] = useState<string[]>([])
  const [cursor, setCursor] = useState(-1)
  const nextId = useRef(2)
  const inputRef = useRef<HTMLInputElement>(null)
  const logRef = useRef<HTMLDivElement>(null)

  // Scroll the log itself, never the page.
  useEffect(() => {
    const el = logRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [entries])

  const submit = useCallback(
    (raw: string) => {
      const text = raw.trim()
      if (!text) return
      const result = run(text, { openWindow, setTheme, history: past })
      setPast((p) => [...p, text].slice(-50))
      setCursor(-1)
      setValue('')
      if (result.clear) {
        setEntries([])
        return
      }
      setEntries((prev) => [...prev, { id: nextId.current++, cmd: text, lines: result.lines }].slice(-60))
    },
    [past, setTheme],
  )

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      submit(value)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (!past.length) return
      const i = cursor === -1 ? past.length - 1 : Math.max(0, cursor - 1)
      setCursor(i)
      setValue(past[i])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (cursor === -1) return
      const i = cursor + 1
      if (i >= past.length) {
        setCursor(-1)
        setValue('')
      } else {
        setCursor(i)
        setValue(past[i])
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      setValue((v) => complete(v))
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault()
      setEntries([])
    }
  }

  return (
    <div
      className="flex h-full min-h-[300px] flex-col gap-2 font-mono text-xs"
      onClick={(e) => {
        const target = e.target as HTMLElement
        if (target.closest('a,button')) return
        if (window.getSelection()?.toString()) return
        inputRef.current?.focus({ preventScroll: true })
      }}
    >
      <div
        ref={logRef}
        role="log"
        aria-label="Terminal output"
        className="h-[250px] flex-1 overflow-y-auto pr-1 leading-relaxed"
      >
        {entries.map((en) => (
          <div key={en.id} className="mb-1.5">
            {en.cmd !== undefined && (
              <p className="break-all">
                <span className="text-accent">guest@eishit-os</span>
                <span className="text-text-dim">:~$ </span>
                {en.cmd}
              </p>
            )}
            {en.lines.map((line, i) => (
              <p key={i} className="min-h-[1.25em] whitespace-pre-wrap break-words">
                {line.map((seg, j) =>
                  seg.href ? (
                    <a
                      key={j}
                      className="link"
                      href={seg.href}
                      target={seg.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                    >
                      {seg.text}
                    </a>
                  ) : (
                    <span key={j} className={seg.tone ? TONE[seg.tone] : 'text-text'}>
                      {seg.text}
                    </span>
                  ),
                )}
              </p>
            ))}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5" aria-label="Quick commands">
        {QUICK.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => submit(q)}
            className="tag cursor-pointer transition-colors hover:border-accent hover:text-text"
          >
            {q}
          </button>
        ))}
      </div>

      <label className="flex items-center gap-2 border-t border-dashed border-border-strong pt-2">
        <span className="shrink-0 text-accent">
          guest@eishit-os<span className="text-text-dim">:~$</span>
        </span>
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Terminal command"
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          maxLength={200}
          className="min-w-0 flex-1 bg-transparent text-text caret-accent outline-none"
        />
      </label>
    </div>
  )
}
