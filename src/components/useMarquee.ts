import { useEffect, useMemo, useRef, useState } from 'react'
import type {
  FocusEvent as ReactFocusEvent,
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
} from 'react'

/**
 * Drives one horizontally looping row.
 *
 * Layout contract (see TechMarqueeRow): a viewport (overflow hidden) holds a
 * strip, and the strip holds two identical tracks side by side. The strip is
 * moved with a single `translate3d`, so each frame only writes one transform.
 * When the offset passes one track width it wraps back, which is invisible
 * because the second track is identical. That is what makes the loop seamless.
 *
 * Speed changes are eased, never switched: pausing decelerates, resuming
 * accelerates. Nothing resets the position, so there are no jumps.
 */

export type PauseReason = 'hover' | 'focus' | 'drag'

interface Options {
  /** 1 moves content to the left, -1 moves it to the right */
  direction: 1 | -1
  /** auto-scroll speed in px per second */
  speed: number
  /** eased pause, used by the play/pause toggle */
  paused: boolean
  /** immediate stop, used while a popup is anchored to a logo */
  frozen: boolean
  /** initial offset as a fraction of one track width */
  startAt?: number
  /** called only when the reason for the pointer/keyboard pause changes */
  onReasonChange?: (reason: PauseReason | null) => void
}

const DRAG_THRESHOLD = 6 // px before a press becomes a drag
const MAX_FLING = 1800 // px/s
const RATE_TAU = 0.28 // s, easing of the auto-scroll speed
const FLING_TAU = 0.45 // s, decay of swipe momentum
const GLIDE_TAU = 0.14 // s, easing of programmatic shifts (wheel, focus reveal)
const REVEAL_PAD = 16 // px kept clear of the viewport edge when revealing

export function useMarquee({
  direction,
  speed,
  paused,
  frozen,
  startAt = 0,
  onReasonChange,
}: Options) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const [repeat, setRepeat] = useState(1)
  const repeatRef = useRef(1)

  const opts = useRef({ direction, speed, paused, frozen, onReasonChange })
  useEffect(() => {
    opts.current = { direction, speed, paused, frozen, onReasonChange }
  })

  const state = useRef({
    x: 0, // offset in px, always within [0, W)
    W: 0, // width of one track
    rate: 0, // 0..1 multiplier on the auto-scroll speed
    fling: 0, // px/s of swipe momentum
    glide: 0, // px still to travel for wheel / focus shifts
    last: 0,
    raf: 0,
    hover: false,
    focus: false,
    dragging: false,
    visible: true,
    measured: false,
    pointerId: -1,
    startClientX: 0,
    startX: 0,
    lastClientX: 0,
    lastT: 0,
    vel: 0,
    moved: false,
    suppressClick: false,
    reason: null as PauseReason | null,
  })

  const wake = useRef<() => void>(() => {})
  const commit = useRef<() => void>(() => {})

  useEffect(() => {
    const viewport = viewportRef.current
    const strip = stripRef.current
    const track = trackRef.current
    if (!viewport || !strip || !track) return
    const s = state.current

    const apply = () => {
      if (s.W <= 0) return
      s.x = ((s.x % s.W) + s.W) % s.W
      strip.style.transform = `translate3d(${-s.x}px,0,0)`
    }
    commit.current = apply

    const held = () => {
      const o = opts.current
      return s.hover || s.focus || s.dragging || o.paused || o.frozen
    }

    const tick = (now: number) => {
      s.raf = 0
      if (!s.visible || document.hidden) {
        s.last = 0
        return
      }
      const o = opts.current
      const dt = s.last ? Math.min(0.05, (now - s.last) / 1000) : 1 / 60
      s.last = now

      const isHeld = held()
      if (o.frozen) {
        s.rate = 0
        s.fling = 0
        s.glide = 0
      }
      s.rate += ((isHeld ? 0 : 1) - s.rate) * (1 - Math.exp(-dt / RATE_TAU))
      if (isHeld && s.rate < 0.01) s.rate = 0

      let dx = 0
      if (!s.dragging) {
        dx += o.direction * o.speed * s.rate * dt
        dx += s.fling * dt
        s.fling *= Math.exp(-dt / FLING_TAU)
        if (Math.abs(s.fling) < 2) s.fling = 0
      }
      const g = s.glide * (1 - Math.exp(-dt / GLIDE_TAU))
      s.glide -= g
      dx += g
      if (Math.abs(s.glide) < 0.3) {
        dx += s.glide
        s.glide = 0
      }

      if (dx !== 0) {
        s.x += dx
        apply()
      }

      const idle = isHeld && s.rate === 0 && s.fling === 0 && s.glide === 0
      if (idle) s.last = 0
      else schedule()
    }

    function schedule() {
      if (!s.raf && s.visible && !document.hidden) s.raf = requestAnimationFrame(tick)
    }
    wake.current = schedule

    const measure = () => {
      const cw = viewport.clientWidth
      const W = track.offsetWidth
      if (!W || !cw) return
      // One copy of the row's items is W / repeat wide. Repeat it until a
      // single track is at least as wide as the viewport.
      const base = W / repeatRef.current
      const needed = Math.max(1, Math.ceil(cw / base))
      if (needed !== repeatRef.current) {
        repeatRef.current = needed
        setRepeat(needed)
      }
      if (!s.measured) {
        s.x = startAt * W
        s.measured = true
      } else if (s.W && W !== s.W) {
        s.x = s.x * (W / s.W)
      }
      s.W = W
      apply()
      schedule()
    }

    const ro = new ResizeObserver(measure)
    ro.observe(viewport)
    ro.observe(track)
    measure()

    const io = new IntersectionObserver(([entry]) => {
      s.visible = entry.isIntersecting
      if (s.visible) schedule()
    })
    io.observe(viewport)

    const onVisibility = () => {
      if (!document.hidden) schedule()
    }
    document.addEventListener('visibilitychange', onVisibility)

    // Native listener so a horizontal trackpad swipe can be claimed without
    // also triggering browser back/forward navigation.
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      s.glide += e.deltaX
      schedule()
    }
    viewport.addEventListener('wheel', onWheel, { passive: false })

    return () => {
      cancelAnimationFrame(s.raf)
      s.raf = 0
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      viewport.removeEventListener('wheel', onWheel)
      wake.current = () => {}
      commit.current = () => {}
    }
    // startAt only matters for the first measurement
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Pause/resume toggles need the loop running to ease the speed.
  useEffect(() => {
    wake.current()
  }, [paused, frozen])

  const bind = useMemo(() => {
    const s = state.current

    const emit = () => {
      const next: PauseReason | null = s.dragging ? 'drag' : s.focus ? 'focus' : s.hover ? 'hover' : null
      if (next !== s.reason) {
        s.reason = next
        opts.current.onReasonChange?.(next)
      }
    }

    /** Shift the row so a focused logo is fully inside the viewport. */
    const reveal = (el: HTMLElement) => {
      const viewport = viewportRef.current
      if (!viewport || s.W <= 0) return
      const vr = viewport.getBoundingClientRect()
      const er = el.getBoundingClientRect()
      const left = er.left - vr.left
      // The same logo exists one track width to either side; use whichever
      // copy is already closest to being visible.
      const candidates = [left - s.W, left, left + s.W]
      const fits = (l: number) => l >= REVEAL_PAD && l + er.width <= vr.width - REVEAL_PAD
      if (candidates.some(fits)) return
      const centred = (vr.width - er.width) / 2
      const best = candidates.reduce((a, b) => (Math.abs(b - centred) < Math.abs(a - centred) ? b : a))
      s.glide += best - centred
      wake.current()
    }

    const endPress = (e: ReactPointerEvent<HTMLDivElement>) => {
      if (e.pointerId !== s.pointerId) return
      s.pointerId = -1
      if (s.moved) {
        const stale = e.timeStamp - s.lastT > 100
        s.fling = stale ? 0 : Math.max(-MAX_FLING, Math.min(MAX_FLING, s.vel))
        s.dragging = false
        s.moved = false
        // the click that follows a drag must not open a popup
        s.suppressClick = true
        window.setTimeout(() => {
          s.suppressClick = false
        }, 60)
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId)
        }
      }
      emit()
      wake.current()
    }

    return {
      onPointerEnter: (e: ReactPointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== 'mouse') return
        s.hover = true
        emit()
      },
      onPointerLeave: (e: ReactPointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== 'mouse') return
        s.hover = false
        emit()
        wake.current()
      },
      onPointerDown: (e: ReactPointerEvent<HTMLDivElement>) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return
        s.pointerId = e.pointerId
        s.startClientX = e.clientX
        s.startX = s.x
        s.lastClientX = e.clientX
        s.lastT = e.timeStamp
        s.vel = 0
        s.moved = false
        s.fling = 0
      },
      onPointerMove: (e: ReactPointerEvent<HTMLDivElement>) => {
        if (e.pointerId !== s.pointerId) return
        const dx = e.clientX - s.startClientX
        if (!s.moved) {
          if (Math.abs(dx) < DRAG_THRESHOLD) return
          s.moved = true
          s.dragging = true
          s.glide = 0
          e.currentTarget.setPointerCapture(e.pointerId)
          emit()
        }
        s.x = s.startX - dx
        commit.current()
        const dt = (e.timeStamp - s.lastT) / 1000
        if (dt > 0) {
          const inst = -(e.clientX - s.lastClientX) / dt
          s.vel = s.vel * 0.6 + inst * 0.4
        }
        s.lastClientX = e.clientX
        s.lastT = e.timeStamp
      },
      onPointerUp: endPress,
      onPointerCancel: endPress,
      onClickCapture: (e: ReactMouseEvent<HTMLDivElement>) => {
        if (s.suppressClick) {
          e.preventDefault()
          e.stopPropagation()
        }
      },
      onFocus: (e: ReactFocusEvent<HTMLDivElement>) => {
        const t = e.target as HTMLElement
        // Only keyboard focus pauses the row. A mouse click also focuses the
        // button, and that must not leave the row paused afterwards.
        if (!t.matches(':focus-visible')) return
        s.focus = true
        emit()
        reveal(t)
      },
      onBlur: (e: ReactFocusEvent<HTMLDivElement>) => {
        if (e.currentTarget.contains(e.relatedTarget as Node | null)) return
        s.focus = false
        emit()
        wake.current()
      },
    }
  }, [])

  return { viewportRef, stripRef, trackRef, repeat, bind }
}
