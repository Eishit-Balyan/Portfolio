import { useRef, useEffect } from 'react'

/**
 * Animated old-TV static (white-noise snow) rendered on a low-res <canvas>.
 * Scaled up with `image-rendering: pixelated` for a chunky CRT look.
 * Tinted with the active theme colour via mix-blend-mode.
 *
 * Two usage modes:
 *  1. **Backdrop** (default) — fixed overlay behind a maximised window.
 *     Dark base, 30 % noise opacity, pointer-events forwarded via onClick.
 *  2. **Ambient** — subtle always-on background inside the CRT screen.
 *     No dark base, lower noise opacity, pointer-events: none.
 */

const W = 320
const H = 180
const TARGET_FPS = 20
const FRAME_MS = 1000 / TARGET_FPS
const NUM_CACHED_FRAMES = 8

// Pre-generate static noise frames once to avoid 200k+ Math.random() calls per frame on the main thread
let cachedFrames: ImageData[] | null = null

function getCachedNoiseFrames(ctx: CanvasRenderingContext2D): ImageData[] {
  if (cachedFrames && cachedFrames.length === NUM_CACHED_FRAMES) {
    return cachedFrames
  }

  const frames: ImageData[] = []
  for (let f = 0; f < NUM_CACHED_FRAMES; f++) {
    const imgData = ctx.createImageData(W, H)
    const buf32 = new Uint32Array(imgData.data.buffer)
    for (let i = 0; i < buf32.length; i++) {
      const v = (Math.random() * 256) | 0
      // Little-endian RGBA packing: 0xAABBGGRR
      buf32[i] = 0xff000000 | (v << 16) | (v << 8) | v
    }
    frames.push(imgData)
  }
  cachedFrames = frames
  return frames
}

interface Props {
  onClick?: () => void
  /** CSS classes for the wrapper div (default: 'fixed inset-0 z-30') */
  className?: string
  /** Show dark bg-bg/80 base layer (default: true) */
  darkBase?: boolean
  /** Noise canvas opacity (default: 0.3) */
  noiseOpacity?: number
}

export function StaticBackdrop({
  onClick,
  className = 'fixed inset-0 z-30',
  darkBase = true,
  noiseOpacity = 0.3,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cvs = canvasRef.current
    if (!cvs) return

    const ctx = cvs.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    const frames = getCachedNoiseFrames(ctx)
    let frameIdx = (Math.random() * NUM_CACHED_FRAMES) | 0
    let rafId = 0
    let last = 0

    const draw = (now: number) => {
      rafId = requestAnimationFrame(draw)
      if (now - last < FRAME_MS) return
      last = now

      frameIdx = (frameIdx + 1) % NUM_CACHED_FRAMES
      ctx.putImageData(frames[frameIdx], 0, 0)
    }

    rafId = requestAnimationFrame(draw)

    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <div
      onClick={onClick}
      className={className}
      style={{ pointerEvents: onClick ? 'auto' : 'none' }}
    >
      {/* Dark base so the noise doesn't wash out the screen */}
      {darkBase && <div className="absolute inset-0 bg-bg/80" />}

      {/* Noise canvas – low-res, scaled up pixelated */}
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          imageRendering: 'pixelated',
          opacity: noiseOpacity,
          pointerEvents: 'none',
        }}
      />

      {/* Theme-colour tint via a colour overlay + mix-blend-mode */}
      <div
        className="absolute inset-0 bg-accent"
        style={{
          mixBlendMode: 'multiply',
          opacity: 0.45,
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}
