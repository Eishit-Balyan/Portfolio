import { useRef, useEffect } from 'react'

const W = 320
const H = 180
const TARGET_FPS = 20
const FRAME_MS = 1000 / TARGET_FPS
const NUM_CACHED_FRAMES = 8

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
      buf32[i] = 0xff000000 | (v << 16) | (v << 8) | v
    }
    frames.push(imgData)
  }
  cachedFrames = frames
  return frames
}

interface Props {
  onClick?: () => void
  className?: string
  darkBase?: boolean
  noiseOpacity?: number
}

export function StaticBackdrop({
  onClick,
  className = 'fixed inset-0 z-40',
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
    ctx.putImageData(frames[frameIdx], 0, 0)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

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
      {darkBase && <div className="absolute inset-0 bg-bg/80" />}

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
