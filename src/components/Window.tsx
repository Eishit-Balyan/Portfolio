import { type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { WindowControls } from './WindowControls'
import { StaticBackdrop } from './StaticBackdrop'
import { useWindowStore } from '../store/windowStore'
import { useSound } from '../audio/useSound'
import type { WindowStatus } from '../types'

let hasBooted = false
setTimeout(() => {
  hasBooted = true
}, 800)

interface Props {
  id: string
  title: string
  status: WindowStatus
  children: ReactNode
  /** global index of window to calculate stagger delay on initial boot */
  index?: number
  /** rendered at a larger scale when maximized — pass true to opt in */
  scalesOnMaximize?: boolean
}

export function Window({ id, title, status, index, children }: Props) {
  const close = useWindowStore((s) => s.close)
  const minimize = useWindowStore((s) => s.minimize)
  const maximize = useWindowStore((s) => s.maximize)
  const restore = useWindowStore((s) => s.restore)
  const playSound = useSound()

  if (status === 'closed' || status === 'minimized') return null

  const isMaximized = status === 'maximized'

  // Snappy boot staggering, zero delay after initial boot
  const delay = !hasBooted && index !== undefined ? 0.08 + index * 0.04 : 0

  const frame = (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{
        opacity: 0,
        scale: 0.95,
        transition: { duration: 0.1, delay: 0, ease: 'easeIn' },
      }}
      transition={{ duration: 0.15, delay, ease: [0.16, 1, 0.3, 1] }}
      className={
        isMaximized
          ? 'fixed top-20 bottom-6 left-4 right-4 z-50 flex flex-col glass-panel shadow-[0_0_50px_-5px_rgba(88,224,127,0.35)] md:left-10 md:right-10 md:bottom-10'
          : 'flex h-full flex-1 flex-col glass-panel'
      }
    >
      <div className="flex shrink-0 items-center justify-between border-b border-accent/20 bg-accent/5 px-3.5 py-2.5">
        <span className="truncate text-xs text-text-dim flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent/80 animate-pulse shadow-[0_0_8px_var(--color-accent)]" />
          C:\&gt; <span className="text-text font-medium">{title}</span>
        </span>
        <WindowControls
          isMaximized={isMaximized}
          onMinimize={() => minimize(id)}
          onMaximize={() => (isMaximized ? restore(id) : maximize(id))}
          onClose={() => close(id)}
        />
      </div>
      <div
        className={
          isMaximized
            ? 'flex-1 overflow-auto p-8 text-lg md:p-14 md:text-xl'
            : 'flex-1 overflow-auto p-6 md:p-7 lg:p-8'
        }
      >
        <motion.div
          initial={delay > 0 ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.12 }}
          className="h-full"
        >
          {children}
        </motion.div>
      </div>
    </motion.div>
  )

  if (isMaximized) {
    return (
      <>
        <StaticBackdrop
          onClick={() => {
            playSound('restore')
            restore(id)
          }}
        />
        {frame}
      </>
    )
  }

  return frame
}
