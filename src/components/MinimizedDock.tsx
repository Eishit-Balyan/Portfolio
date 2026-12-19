import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { WINDOWS } from '../data/layout'
import { useWindowStore } from '../store/windowStore'
import { useSound } from '../audio/useSound'

function useSlideshow(images: string[] | undefined, active: boolean) {
  const [index, setIndex] = useState(0)

  // simple interval-based advance while the chip is hovered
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
        className="glass-panel px-3.5 py-1.5 text-xs text-text-dim transition-all duration-100 hover:border-accent hover:text-accent hover:shadow-[0_0_15px_rgba(88,224,127,0.3)] active:scale-95 cursor-pointer"
      >
        C:\&gt; {title}
      </button>

      <AnimatePresence>
        {hovered && images.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-0 z-50 mb-2 w-56 glass-panel p-2 shadow-[0_0_30px_rgba(88,224,127,0.4)]"
          >
            <img
              src={images[slideIndex]}
              alt={`${title} preview`}
              className="h-32 w-full border border-accent/20 object-cover rounded-sm"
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
    <div className="sticky bottom-0 z-30 flex flex-wrap gap-2.5 border-t border-accent/20 bg-bg/75 p-3.5 backdrop-blur-md">
      {minimized.map((w) => (
        <DockChip key={w.id} id={w.id} title={w.title} />
      ))}
    </div>
  )
}
