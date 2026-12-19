import type { MouseEvent } from 'react'
import { getTechIcon } from '../data/technologyIcons'
import type { Technology } from '../data/technologies'

export function TechLogo({ tech }: { tech: Technology }) {
  const icon = getTechIcon(tech.id)
  return (
    <span className="tech-logo-box" data-plate={icon.plate ? '' : undefined}>
      <img
        src={icon.src}
        alt=""
        width={64}
        height={64}
        draggable={false}
        decoding="async"
        className="tech-logo"
      />
    </span>
  )
}

interface TileProps {
  tech: Technology
  active: boolean
  /**
   * The marquee repeats every logo to fill the track. Only one copy is a real
   * control; the rest are decorative so keyboard and screen-reader users meet
   * each technology once. They still respond to pointer and touch.
   */
  primary?: boolean
  onSelect: (tech: Technology, el: HTMLElement, e: MouseEvent<HTMLElement>) => void
}

export function TechTile({ tech, active, primary = true, onSelect }: TileProps) {
  return (
    <button
      type="button"
      className="tech-tile"
      data-tech-id={tech.id}
      data-active={active ? '' : undefined}
      tabIndex={primary ? 0 : -1}
      aria-hidden={primary ? undefined : true}
      aria-haspopup={primary ? 'dialog' : undefined}
      aria-expanded={primary ? active : undefined}
      aria-label={primary ? `${tech.name}, ${tech.category}. Show details` : undefined}
      onClick={(e) => onSelect(tech, e.currentTarget, e)}
    >
      <TechLogo tech={tech} />
      <span className="tech-caption">{tech.name}</span>
    </button>
  )
}
