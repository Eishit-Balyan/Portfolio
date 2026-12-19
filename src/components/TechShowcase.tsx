import { useCallback, useState, type MouseEvent } from 'react'
import { AnimatePresence, useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { TECHNOLOGIES, TECH_ROWS, getTechnology, type Technology } from '../data/technologies'
import { TechMarqueeRow } from './TechMarqueeRow'
import { TechPopup, type PopupAnchor } from './TechPopup'
import { TechTile } from './TechTile'
import type { PauseReason } from './useMarquee'

interface ActivePopup {
  tech: Technology
  anchor: PopupAnchor
  fromKeyboard: boolean
  trigger: HTMLElement
  /** window size when it opened; resizing the window moves every logo */
  large: boolean
}

const REASON_TEXT: Record<PauseReason, string> = {
  hover: 'paused (pointer)',
  focus: 'paused (keyboard)',
  drag: 'dragging',
}

export function TechShowcase({ large = false }: { large?: boolean }) {
  const reduced = useReducedMotion()
  const [opened, setOpened] = useState<ActivePopup | null>(null)
  // Maximising or restoring the window moves every logo, so that closes the popup.
  const active = opened && opened.large === large ? opened : null
  const [userPaused, setUserPaused] = useState(false)
  const [reasons, setReasons] = useState<Record<string, PauseReason | null>>({})

  const close = useCallback(() => setOpened(null), [])

  const select = useCallback(
    (tech: Technology, el: HTMLElement, e: MouseEvent<HTMLElement>) => {
      setOpened((current) => {
        if (current?.tech.id === tech.id && current.large === large) return null
        const r = el.getBoundingClientRect()
        return {
          tech,
          anchor: { left: r.left, top: r.top, width: r.width, height: r.height },
          // detail is 0 for keyboard activation and most screen readers
          fromKeyboard: e.detail === 0,
          trigger: el,
          large,
        }
      })
    },
    [large],
  )

  const setReason = useCallback((rowId: string, reason: PauseReason | null) => {
    setReasons((prev) => (prev[rowId] === reason ? prev : { ...prev, [rowId]: reason }))
  }, [])

  const current = Object.values(reasons)
  const reasonNow: PauseReason | null = current.includes('drag')
    ? 'drag'
    : current.includes('focus')
      ? 'focus'
      : current.includes('hover')
        ? 'hover'
        : null

  let status: string
  let running = false
  if (reduced) status = 'auto-scroll off (reduced motion)'
  else if (active) status = 'paused (details open)'
  else if (userPaused) status = 'paused'
  else if (reasonNow) status = REASON_TEXT[reasonNow]
  else {
    status = 'auto-scroll on'
    running = true
  }

  return (
    <div className="tech-showcase flex flex-col gap-3" data-size={large ? 'lg' : undefined}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-text-dim">Languages, frameworks and tools. Select a logo for details.</p>
        <span className="shrink-0 font-mono text-[11px] text-text-dim">{TECHNOLOGIES.length} technologies</span>
      </div>

      <div className="tech-frame">
        {reduced ? (
          <ul className="flex flex-wrap justify-center px-2 py-3">
            {TECH_ROWS.flatMap((row) => row.ids).map((id) => {
              const tech = getTechnology(id)
              return (
                <li key={id}>
                  <TechTile tech={tech} active={active?.tech.id === id} onSelect={select} />
                </li>
              )
            })}
          </ul>
        ) : (
          TECH_ROWS.map((row, i) => (
            <div key={row.id}>
              {i > 0 && <div className="tech-ruler" aria-hidden="true" />}
              <TechMarqueeRow
                row={row}
                activeId={active?.tech.id ?? null}
                paused={userPaused}
                frozen={active !== null}
                startAt={i === 0 ? 0 : 0.37}
                onSelect={select}
                onReasonChange={setReason}
              />
            </div>
          ))
        )}

        <div className="flex items-center justify-between border-t border-border px-3 py-1.5 font-mono text-[10px] text-text-dim">
          <span className="flex items-center gap-1.5" data-tech-status="">
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${running ? 'bg-accent' : 'border border-text-dim'}`}
            />
            {status}
          </span>
          {!reduced && (
            <button
              type="button"
              aria-pressed={userPaused}
              onClick={() => setUserPaused((p) => !p)}
              className="flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
            >
              {userPaused ? <Play size={10} aria-hidden="true" /> : <Pause size={10} aria-hidden="true" />}
              {userPaused ? 'play' : 'pause'}
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <TechPopup
            key={active.tech.id}
            tech={active.tech}
            anchor={active.anchor}
            fromKeyboard={active.fromKeyboard}
            returnFocusTo={active.trigger}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
