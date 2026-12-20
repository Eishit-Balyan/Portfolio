import { type ReactNode, useEffect, useState } from 'react'
import { motion, useDragControls, useReducedMotion } from 'framer-motion'
import { WindowControls } from './WindowControls'
import { StaticBackdrop } from './StaticBackdrop'
import { useWindowStore } from '../store/windowStore'
import { useSound } from '../audio/useSound'
import { WINDOWS } from '../data/layout'
import type { WindowStatus } from '../types'

interface Props {
  id: string
  title: string
  status: WindowStatus
  children: ReactNode
  /** short line for the strip along the bottom edge */
  statusText?: string
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : false,
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return isDesktop
}

export function Window({ id, title, status, children, statusText }: Props) {
  const close = useWindowStore((s) => s.close)
  const minimize = useWindowStore((s) => s.minimize)
  const maximize = useWindowStore((s) => s.maximize)
  const restore = useWindowStore((s) => s.restore)
  const focus = useWindowStore((s) => s.focus)
  const zIndex = useWindowStore((s) => {
    const idx = s.zOrder.indexOf(id)
    return idx === -1 ? 10 : 10 + idx
  })
  const layoutVersion = useWindowStore((s) => s.layoutVersion)
  const focused = useWindowStore((s) => s.zOrder[s.zOrder.length - 1] === id)

  const playSound = useSound()
  const dragControls = useDragControls()
  const isDesktop = useIsDesktop()
  const prefersReducedMotion = useReducedMotion()

  if (status === 'closed' || status === 'minimized') return null

  const isMaximized = status === 'maximized'
  const canDrag = isDesktop && !isMaximized

  const frame = (
    <motion.div
      key={`${id}-${layoutVersion}`}
      layout={!prefersReducedMotion && !canDrag}
      drag={canDrag}
      dragControls={dragControls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0}
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1, ...(isMaximized ? { x: 0, y: 0 } : {}) }}
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.97, transition: { duration: 0.1 } }
      }
      transition={{
        duration: 0.15,
        ease: [0.16, 1, 0.3, 1],
        // windows settle one after another instead of all at once
        delay: prefersReducedMotion ? 0 : Math.max(0, WINDOWS.findIndex((w) => w.id === id)) * 0.045,
      }}
      data-focused={focused ? '' : undefined}
      onPointerDown={() => focus(id)}
      style={{ zIndex: isMaximized ? 50 : zIndex }}
      className={
        isMaximized
          ? 'fixed inset-x-3 top-16 bottom-4 z-50 flex flex-col window-surface md:inset-x-8 md:top-20 md:bottom-8 lg:inset-x-12'
          : 'relative flex h-full min-w-0 flex-1 flex-col window-surface'
      }
    >
      <div
        onPointerDown={(e) => {
          if (canDrag) {
            focus(id)
            dragControls.start(e)
          }
        }}
        onDoubleClick={() => (isMaximized ? restore(id) : maximize(id))}
        data-focused={focused ? '' : undefined}
        className={`titlebar ${canDrag ? 'cursor-grab active:cursor-grabbing' : ''}`}
      >
        <span
          aria-hidden="true"
          className={`size-2 shrink-0 ${focused ? 'bg-accent' : 'border border-text-dim'}`}
        />
        <span className="truncate">{title}</span>
        <span className="titlebar-stripes" aria-hidden="true" />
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
            ? 'flex-1 overflow-auto p-5 sm:p-8 lg:p-10'
            : 'flex-1 overflow-auto p-4 sm:p-5'
        }
      >
        {children}
      </div>

      {statusText && (
        <div className="window-status">
          <span>{statusText}</span>
        </div>
      )}
    </motion.div>
  )

  if (isMaximized) {
    return (
      <>
        <StaticBackdrop
          className="fixed inset-0 z-40"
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
