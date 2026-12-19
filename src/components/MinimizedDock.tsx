import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { WINDOWS } from '../data/layout'
import { useWindowStore } from '../store/windowStore'
import { useSound } from '../audio/useSound'

function useSlideshow(images: string[] | undefined, active: boolean) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!active || !images || images.length < 2) return
    const t = setInterval(() => setIndex((i) => (i + 1) % images.length), 1400)
    return () => clearInterval(t)
  }, [active, images])

  return index
}

function DockChip({ id, title }: { id: string; title: string }) {
  const restore = useWindowStore((s) => s.restore)
  const meta = WINDOWS.find((w) => w.id === id)
  const [hovered, setHovered] = useState(false)
  const slideIndex = useSlideshow(meta?.previewImages, hovered)
  const images = meta?.previewImages ?? []
  const playSound = useSound()

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        playSound('hover')
        setHovered(true)
      }}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        type="button"
        onClick={() => {
          playSound('windowOpen')
          restore(id)
        }}
        className="rounded border border-border bg-surface-elevated px-3 py-1.5 text-xs text-text-dim transition-colors duration-100 hover:border-border-strong hover:text-text cursor-pointer"
      >
        {title}
      </button>

      <AnimatePresence>
        {hovered && images.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.12 }}
            className="absolute bottom-full left-0 z-50 mb-2 w-56 window-surface p-2"
          >
            <img
              src={images[slideIndex]}
              alt={`${title} preview`}
              className="h-32 w-full rounded border border-border object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function MinimizedDock() {
  const statuses = useWindowStore((s) => s.statuses)
  const minimized = WINDOWS.filter((w) => statuses[w.id] === 'minimized')

  if (minimized.length === 0) return null

  return (
    <div className="sticky bottom-3 z-30 flex flex-wrap items-center gap-2 rounded-lg border border-border bg-surface/95 px-3 py-2 backdrop-blur-md">
      <span className="font-mono text-[11px] text-text-dim mr-1">Minimized:</span>
      {minimized.map((w) => (
        <DockChip key={w.id} id={w.id} title={w.title} />
      ))}
    </div>
  )
}
