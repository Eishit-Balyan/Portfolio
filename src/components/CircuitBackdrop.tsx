import { useEffect, useRef } from 'react'

type Point = { x: number; y: number }
type Pulse = {
  path: Point[]
  segment: number
  progress: number
  speed: number
}

const GRID_SIZE = 42
const MAX_PULSES = 5
const FRAME_INTERVAL = 1000 / 30

function buildCircuits(width: number, height: number): Point[][] {
  const cols = Math.ceil(width / GRID_SIZE)
  const rows = Math.ceil(height / GRID_SIZE)
  const count = Math.min(90, Math.max(18, Math.floor((cols * rows) / 18)))
  const paths: Point[][] = []

  for (let i = 0; i < count; i++) {
    let x = Math.floor(Math.random() * Math.max(1, cols)) * GRID_SIZE
    let y = Math.floor(Math.random() * Math.max(1, rows)) * GRID_SIZE
    const points: Point[] = [{ x, y }]
    const segments = 3 + Math.floor(Math.random() * 5)
    let previousDirection = -1

    for (let segment = 0; segment < segments; segment++) {
      let direction = Math.floor(Math.random() * 4)
      if (direction === previousDirection) direction = (direction + 1 + Math.floor(Math.random() * 2)) % 4
      const length = (1 + Math.floor(Math.random() * 3)) * GRID_SIZE
      let nextX = x
      let nextY = y

      if (direction === 0) nextX += length
      else if (direction === 1) nextX -= length
      else if (direction === 2) nextY += length
      else nextY -= length

      if (nextX < 0 || nextX > width) direction = direction === 0 ? 1 : direction === 1 ? 0 : direction
      if (nextY < 0 || nextY > height) direction = direction === 2 ? 3 : direction === 3 ? 2 : direction

      nextX = x
      nextY = y
      if (direction === 0) nextX += length
      else if (direction === 1) nextX -= length
      else if (direction === 2) nextY += length
      else nextY -= length

      nextX = Math.max(-GRID_SIZE, Math.min(width + GRID_SIZE, nextX))
      nextY = Math.max(-GRID_SIZE, Math.min(height + GRID_SIZE, nextY))
      if (nextX === x && nextY === y) continue

      x = nextX
      y = nextY
      points.push({ x, y })
      previousDirection = direction
    }

    if (points.length > 2) paths.push(points)
  }

  return paths
}

interface CircuitBackdropProps {
  className?: string
}

export function CircuitBackdrop({ className = 'fixed inset-0 z-[1]' }: CircuitBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let dpr = 1
    let circuits: Point[][] = []
    let pulses: Pulse[] = []
    let rafId = 0
    let running = false
    let lastFrame = 0
    let lastTime = 0
    let spawnElapsed = 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      circuits = buildCircuits(width, height)
      pulses = []
      drawScene(0, false)
    }

    const drawScene = (delta: number, animate: boolean) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      if (animate) {
        spawnElapsed += delta
        if (spawnElapsed >= 1.05 && pulses.length < MAX_PULSES) {
          const path = circuits[Math.floor(Math.random() * circuits.length)]
          if (path) {
            pulses.push({
              path,
              segment: 0,
              progress: 0,
              speed: 1.15 + Math.random() * 0.65,
            })
          }
          spawnElapsed = 0
        }

        for (let i = pulses.length - 1; i >= 0; i--) {
          const pulse = pulses[i]
          pulse.progress += delta * pulse.speed
          while (pulse.progress >= 1) {
            pulse.progress -= 1
            pulse.segment += 1
            if (pulse.segment >= pulse.path.length - 1) {
              pulses.splice(i, 1)
              break
            }
          }
        }
      }

      // Quiet, always-visible copper traces and terminal nodes.
      ctx.lineWidth = 1.15
      ctx.strokeStyle = 'rgba(55, 116, 239, 0.15)'
      ctx.fillStyle = 'rgba(75, 137, 255, 0.28)'
      for (const path of circuits) {
        ctx.beginPath()
        ctx.moveTo(path[0].x, path[0].y)
        for (let point = 1; point < path.length; point++) {
          ctx.lineTo(path[point].x, path[point].y)
        }
        ctx.stroke()

        const start = path[0]
        const end = path[path.length - 1]
        ctx.beginPath()
        ctx.arc(start.x, start.y, 2, 0, Math.PI * 2)
        ctx.arc(end.x, end.y, 2, 0, Math.PI * 2)
        ctx.fill()
      }

      // Blue-white energy pulses travel along the static traces.
      for (const pulse of pulses) {
        const a = pulse.path[pulse.segment]
        const b = pulse.path[pulse.segment + 1]
        if (!a || !b) continue

        const x = a.x + (b.x - a.x) * pulse.progress
        const y = a.y + (b.y - a.y) * pulse.progress

        ctx.save()
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(x, y)
        ctx.strokeStyle = 'rgba(91, 157, 255, 0.95)'
        ctx.lineWidth = 2
        ctx.shadowColor = 'rgba(47, 107, 255, 0.95)'
        ctx.shadowBlur = 12
        ctx.stroke()
        ctx.restore()

        const glow = ctx.createRadialGradient(x, y, 0, x, y, 21)
        glow.addColorStop(0, 'rgba(205, 235, 255, 0.96)')
        glow.addColorStop(0.32, 'rgba(67, 137, 255, 0.48)')
        glow.addColorStop(1, 'rgba(47, 107, 255, 0)')
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(x, y, 21, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const drawStatic = () => drawScene(0, false)

    const render = (now: number) => {
      if (!running) return
      rafId = window.requestAnimationFrame(render)
      if (now - lastFrame < FRAME_INTERVAL) return

      const delta = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0
      lastFrame = now
      lastTime = now
      drawScene(delta, true)
    }

    const stop = () => {
      running = false
      window.cancelAnimationFrame(rafId)
      rafId = 0
    }

    const start = () => {
      if (running || motionPreference.matches || document.visibilityState === 'hidden') return
      running = true
      lastFrame = 0
      lastTime = 0
      rafId = window.requestAnimationFrame(render)
    }

    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') stop()
      else start()
    }

    const handleMotionPreference = () => {
      stop()
      if (motionPreference.matches) drawStatic()
      else start()
    }

    resize()
    if (!motionPreference.matches) start()

    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', handleVisibility)
    motionPreference.addEventListener('change', handleMotionPreference)

    return () => {
      stop()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', handleVisibility)
      motionPreference.removeEventListener('change', handleMotionPreference)
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" style={{ display: 'block', width: '100%', height: '100%', pointerEvents: 'none' }} />
}
