import { type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { WindowControls } from './WindowControls'
import { useWindowStore } from '../store/windowStore'
import type { WindowStatus } from '../types'

let hasBooted = false
setTimeout(() => {
  hasBooted = true
}, 2500)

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

  if (status === 'closed' || status === 'minimized') return null

  const isMaximized = status === 'maximized'

  // Only apply boot staggering sequence if the site just loaded
  const delay = !hasBooted && index !== undefined ? 0.7 + index * 0.15 : 0

  const frame = (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25, delay, ease: 'easeOut' }}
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
          transition={{ duration: 0.4, delay: delay > 0 ? delay + 0.3 : 0 }}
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
        <div
          className="fixed inset-0 z-30 bg-bg/80 backdrop-blur-sm"
          onClick={() => restore(id)}
        />
        {frame}
      </>
    )
  }

  return frame
}
