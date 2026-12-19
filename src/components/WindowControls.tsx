import { Minus, Square, X } from 'lucide-react'
import { useSound } from '../audio/useSound'

interface Props {
  onMinimize: () => void
  onMaximize: () => void
  onClose: () => void
  isMaximized: boolean
}

const baseBtn =
  'flex h-6 w-6 items-center justify-center rounded border border-transparent text-text-dim transition-colors duration-100 cursor-pointer hover:bg-white/5 hover:text-text focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent'

export function WindowControls({ onMinimize, onMaximize, onClose, isMaximized }: Props) {
  const playSound = useSound()

  return (
    <div
      className="flex items-center gap-1"
      onPointerDown={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        aria-label="Minimize window"
        title="Minimize"
        className={baseBtn}
        onClick={(e) => {
          e.stopPropagation()
          playSound('minimize')
          onMinimize()
        }}
      >
        <Minus size={13} strokeWidth={2} />
      </button>
      <button
        type="button"
        aria-label={isMaximized ? 'Restore window' : 'Maximize window'}
        title={isMaximized ? 'Restore' : 'Maximize'}
        className={baseBtn}
        onClick={(e) => {
          e.stopPropagation()
          playSound(isMaximized ? 'restore' : 'maximize')
          onMaximize()
        }}
      >
        <Square size={11} strokeWidth={2} />
      </button>
      <button
        type="button"
        aria-label="Close window"
        title="Close"
        className={`${baseBtn} hover:text-red-400 hover:bg-red-500/10`}
        onClick={(e) => {
          e.stopPropagation()
          playSound('windowClose')
          onClose()
        }}
      >
        <X size={13} strokeWidth={2} />
      </button>
    </div>
  )
}
