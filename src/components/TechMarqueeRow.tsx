import { ChevronsLeft, ChevronsRight } from 'lucide-react'
import { getTechnology, type Technology, type TechRow } from '../data/technologies'
import { useMarquee, type PauseReason } from './useMarquee'
import { TechTile } from './TechTile'

interface Props {
  row: TechRow
  activeId: string | null
  paused: boolean
  frozen: boolean
  startAt: number
  onSelect: (tech: Technology, el: HTMLElement, e: React.MouseEvent<HTMLElement>) => void
  onReasonChange: (rowId: string, reason: PauseReason | null) => void
}

/** Pixels per second. Slow enough to read, fast enough to notice. */
const SPEED = 34

export function TechMarqueeRow({
  row,
  activeId,
  paused,
  frozen,
  startAt,
  onSelect,
  onReasonChange,
}: Props) {
  const goesLeft = row.direction === 'left'
  const { viewportRef, stripRef, trackRef, repeat, bind } = useMarquee({
    direction: goesLeft ? 1 : -1,
    speed: SPEED,
    paused,
    frozen,
    startAt,
    onReasonChange: (reason) => onReasonChange(row.id, reason),
  })

  const techs = row.ids.map(getTechnology)
  const Arrow = goesLeft ? ChevronsLeft : ChevronsRight

  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-1.5 px-3 pt-2.5 font-mono text-[10px] text-text-dim">
        <Arrow size={11} strokeWidth={1.75} aria-hidden="true" className="text-accent-dim" />
        <span>{row.label}</span>
      </div>

      <div
        ref={viewportRef}
        role="group"
        aria-label={`${row.label}. Scrolling list of technologies; drag or swipe to move it.`}
        className="tech-viewport"
        {...bind}
      >
        <div ref={stripRef} className="tech-strip">
          {[0, 1].map((trackIndex) => (
            <ul
              key={trackIndex}
              ref={trackIndex === 0 ? trackRef : undefined}
              className="tech-track"
              aria-hidden={trackIndex === 1 ? true : undefined}
            >
              {Array.from({ length: repeat }, (_, copy) =>
                techs.map((tech) => (
                  <li key={`${copy}-${tech.id}`} aria-hidden={copy > 0 ? true : undefined}>
                    <TechTile
                      tech={tech}
                      active={activeId === tech.id}
                      primary={trackIndex === 0 && copy === 0}
                      onSelect={onSelect}
                    />
                  </li>
                )),
              )}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}
