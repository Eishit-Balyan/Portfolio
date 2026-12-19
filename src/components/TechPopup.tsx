import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { resolveUsage, type Technology } from '../data/technologies'
import { TechLogo } from './TechTile'

export interface PopupAnchor {
  left: number
  top: number
  width: number
  height: number
}

interface Props {
  tech: Technology
  anchor: PopupAnchor
  /** opened from the keyboard or an assistive technology, so move focus in */
  fromKeyboard: boolean
  /** element to give focus back to on close (keyboard only) */
  returnFocusTo: HTMLElement | null
  onClose: () => void
}

const MARGIN = 12
const GAP = 10

interface Placement {
  left: number
  top: number
  below: boolean
  originX: number
}

export function TechPopup({ tech, anchor, fromKeyboard, returnFocusTo, onClose }: Props) {
  const reduced = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const [sheet] = useState(() => window.matchMedia('(max-width: 639px)').matches)
  const [placement, setPlacement] = useState<Placement | null>(null)
  const usage = resolveUsage(tech)
  const titleId = `tech-popup-title-${tech.id}`

  // Place the popup next to the logo, flipping above it when there is no room
  // below and keeping it inside the viewport. Small screens use a bottom sheet.
  useLayoutEffect(() => {
    if (sheet) return
    const el = dialogRef.current
    if (!el) return
    const w = el.offsetWidth
    const h = el.offsetHeight
    const vw = window.innerWidth
    const vh = window.innerHeight
    const centre = anchor.left + anchor.width / 2
    const left = Math.min(Math.max(MARGIN, centre - w / 2), vw - w - MARGIN)
    const spaceBelow = vh - (anchor.top + anchor.height) - GAP - MARGIN
    const spaceAbove = anchor.top - GAP - MARGIN
    const below = spaceBelow >= h || spaceBelow >= spaceAbove
    const rawTop = below ? anchor.top + anchor.height + GAP : anchor.top - GAP - h
    const top = Math.min(Math.max(MARGIN, rawTop), vh - h - MARGIN)
    setPlacement({ left, top, below, originX: centre - left })
  }, [anchor, sheet])

  useEffect(() => {
    if (fromKeyboard) dialogRef.current?.focus()
  }, [fromKeyboard])

  useEffect(() => {
    const close = () => {
      onClose()
      if (fromKeyboard) returnFocusTo?.focus()
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        close()
      } else if (e.key === 'Tab') {
        // The popup is small and has a single control. For keyboard users,
        // keep focus inside it until it is dismissed.
        if (fromKeyboard || dialogRef.current?.contains(document.activeElement)) {
          e.preventDefault()
          closeRef.current?.focus()
        }
      }
    }
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Element | null
      if (!target) return
      if (dialogRef.current?.contains(target)) return
      // A logo handles its own click, so clicking the open one toggles it.
      if (target.closest('[data-tech-id]')) return
      onClose()
    }
    const dismiss = () => onClose()
    document.addEventListener('keydown', onKeyDown, true)
    document.addEventListener('pointerdown', onPointerDown, true)
    window.addEventListener('resize', dismiss)
    // The page or a window underneath moved, so the anchor is stale.
    window.addEventListener('scroll', dismiss, true)
    return () => {
      document.removeEventListener('keydown', onKeyDown, true)
      document.removeEventListener('pointerdown', onPointerDown, true)
      window.removeEventListener('resize', dismiss)
      window.removeEventListener('scroll', dismiss, true)
    }
  }, [onClose, fromKeyboard, returnFocusTo])

  const ready = sheet || placement !== null
  const style = sheet
    ? { left: MARGIN, right: MARGIN, bottom: MARGIN, width: 'auto', transformOrigin: '50% 100%' }
    : {
        left: placement?.left ?? 0,
        top: placement?.top ?? 0,
        transformOrigin: placement ? `${placement.originX}px ${placement.below ? '0%' : '100%'}` : '0 0',
      }

  const linked = usage.length

  return createPortal(
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      tabIndex={-1}
      className="tech-popup"
      style={style}
      initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      animate={
        ready
          ? reduced
            ? { opacity: 1 }
            : { opacity: 1, scale: 1 }
          : reduced
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.96 }
      }
      exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, transition: { duration: 0.1 } }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="tech-corner tech-corner-tl" aria-hidden="true" />
      <span className="tech-corner tech-corner-br" aria-hidden="true" />

      <div className="relative flex items-start gap-3 p-4 pb-3">
        <div className="shrink-0" style={{ ['--tech-logo' as string]: '40px' }}>
          <TechLogo tech={tech} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 id={titleId} className="truncate text-[15px] font-medium leading-tight text-text">
            {tech.name}
          </h3>
          <p className="mt-1 font-mono text-[11px] text-accent">[{tech.category}]</p>
        </div>
        <button
          ref={closeRef}
          type="button"
          aria-label={`Close ${tech.name} details`}
          onClick={() => {
            onClose()
            if (fromKeyboard) returnFocusTo?.focus()
          }}
          className="-mr-1 -mt-1 grid size-7 shrink-0 cursor-pointer place-items-center rounded text-text-dim transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
        >
          <X size={14} aria-hidden="true" />
        </button>
      </div>

      <div className="tech-ruler mx-4" aria-hidden="true" />

      <div className="relative px-4 pt-3 pb-4">
        <p className="text-[13px] leading-relaxed text-text/90">{tech.description}</p>

        <p className="mt-4 mb-1.5 font-mono text-[10px] text-text-dim">used in</p>
        {usage.length > 0 ? (
          <ul className="flex flex-col gap-1.5">
            {usage.map((u) => (
              <li key={u.key} className="flex items-baseline gap-2 text-xs">
                <span className="shrink-0 rounded-[3px] border border-border-strong px-1 py-px font-mono text-[10px] leading-none text-text-dim">
                  {u.kind}
                </span>
                <span className="min-w-0 flex-1 text-text">
                  {u.label}
                  {u.detail && <span className="ml-1.5 font-mono text-[10px] text-text-dim">{u.detail}</span>}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-text-dim">No linked work yet.</p>
        )}
      </div>

      <div className="relative flex items-center justify-between border-t border-border px-4 py-2 font-mono text-[10px] text-text-dim">
        <span className="flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className={`size-1.5 rounded-full ${linked > 0 ? 'bg-accent' : 'border border-text-dim'}`}
          />
          {linked > 0 ? `${linked} linked ${linked === 1 ? 'entry' : 'entries'}` : 'no linked entries'}
        </span>
        <span>tech/{tech.id}</span>
      </div>
    </motion.div>,
    document.body,
  )
}
