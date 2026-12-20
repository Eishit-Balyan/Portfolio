import { useRef, type CSSProperties, type FocusEvent } from 'react'
import { ChevronsLeft, ChevronsRight } from 'lucide-react'
import { getTechnology, type Technology, type TechRow } from '../data/technologies'
import { TechTile } from './TechTile'

interface Props {
  row: TechRow
  /** how many times the row's logos repeat inside one track */
  copies: number
  activeId: string | null
  onSelect: (tech: Technology, el: HTMLElement, e: React.MouseEvent<HTMLElement>) => void
}

/** Seconds for one copy of a row to pass by. Higher is slower. */
const SECONDS_PER_COPY = 26

/**
 * One looping row. Two identical tracks sit side by side and the strip slides
 * left by exactly one track (-50%) per cycle, then restarts. The restart is
 * invisible because the second track looks the same as the first. This is a
 * pure CSS animation: no measuring, no per-frame JavaScript.
 *
 * Only one copy of each logo (the middle copy of the first track) is a real
 * keyboard stop; the others are decorative but still clickable.
 */
export function TechMarqueeRow({ row, copies, activeId, onSelect }: Props) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)
  const goesLeft = row.direction === 'left'
  const Arrow = goesLeft ? ChevronsLeft : ChevronsRight
  const techs = row.ids.map(getTechnology)
  const realCopy = 1 // always exists: copies is at least 2

  // Keyboard focus lands on a real tile that may be off-screen. The strip is
  // paused by then, so jump the animation to where that tile is centred.
  const reveal = (e: FocusEvent<HTMLDivElement>) => {
    const strip = stripRef.current
    const viewport = viewportRef.current
    const tile = e.target as HTMLElement
    const anim = strip?.getAnimations?.()[0]
    if (!strip || !viewport || !anim) return
    const vp = viewport.getBoundingClientRect()
    const t = tile.getBoundingClientRect()
    if (t.left >= vp.left + 24 && t.right <= vp.right - 24) return
    const duration = Number(anim.effect?.getComputedTiming().duration)
    const trackWidth = strip.scrollWidth / 2
    if (!duration || !trackWidth) return
    const shift = (t.left + t.width / 2 - (vp.left + vp.width / 2)) / trackWidth
    const now = (Number(anim.currentTime) % duration) / duration
    const next = goesLeft ? now + shift : now - shift
    anim.currentTime = (((next % 1) + 1) % 1) * duration
  }

  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-1.5 px-3 pt-2.5 font-mono text-[10px] text-text-dim">
        <Arrow size={11} strokeWidth={1.75} aria-hidden="true" className="text-accent-dim" />
        <span>{row.label}</span>
      </div>

      <div
        ref={viewportRef}
        role="group"
        aria-label={`${row.label}. Scrolling list of technologies.`}
        className="tech-viewport"
        onFocusCapture={reveal}
      >
        <div
          ref={stripRef}
          className="tech-strip"
          data-reverse={goesLeft ? undefined : ''}
          style={{ '--tech-dur': `${SECONDS_PER_COPY * copies}s` } as CSSProperties}
        >
          {[0, 1].map((trackIndex) => (
            <ul
              key={trackIndex}
              className="tech-track"
              data-dup={trackIndex === 1 ? '' : undefined}
              aria-hidden={trackIndex === 1 ? true : undefined}
            >
              {Array.from({ length: copies }, (_, copy) =>
                techs.map((tech) => {
                  const primary = trackIndex === 0 && copy === realCopy
                  return (
                    <li key={`${copy}-${tech.id}`} data-dup={primary ? undefined : ''}>
                      <TechTile
                        tech={tech}
                        active={activeId === tech.id}
                        primary={primary}
                        onSelect={onSelect}
                      />
                    </li>
                  )
                }),
              )}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}
