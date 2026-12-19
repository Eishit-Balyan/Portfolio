import { Minus, Square, X } from 'lucide-react'
import { useSound } from '../audio/useSound'

interface Props {
  onMinimize: () => void
  onMaximize: () => void
  onClose: () => void
  isMaximized: boolean
}

const baseBtn =
  'flex h-5.5 w-5.5 sm:h-5 sm:w-5 items-center justify-center rounded-xs border border-border/70 bg-panel/40 text-text-dim transition-all duration-75 ease-out cursor-pointer active:scale-90 focus-visible:outline-none'

export function WindowControls({ onMinimize, onMaximize, onClose, isMaximized }: Props) {
  const playSound = useSound()

  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        aria-label="Minimize window"
        title="Minimize"
        className={`${baseBtn} hover:border-amber-400 hover:text-amber-400 hover:bg-amber-400/10 active:bg-amber-400/25 active:border-amber-400 focus-visible:border-amber-400`}
        onClick={(e) => {
          e.stopPropagation()
          playSound('minimize')
          onMinimize()
        }}
      >
        <Minus size={12} strokeWidth={2.5} />
      </button>
      <button
        type="button"
        aria-label={isMaximized ? 'Restore window' : 'Maximize window'}
        title={isMaximized ? 'Restore' : 'Maximize'}
        className={`${baseBtn} hover:border-accent hover:text-accent hover:bg-accent/10 active:bg-accent/25 active:border-accent focus-visible:border-accent`}
        onClick={(e) => {
          e.stopPropagation()
          playSound(isMaximized ? 'restore' : 'maximize')
          onMaximize()
        }}
      >
        <Square size={10} strokeWidth={2.5} />
      </button>
      <button
        type="button"
        aria-label="Close window"
        title="Close (cut)"
        className={`${baseBtn} hover:border-red-400 hover:text-red-400 hover:bg-red-400/15 active:bg-red-500/30 active:border-red-500 active:text-red-300 focus-visible:border-red-400`}
        onClick={(e) => {
          e.stopPropagation()
          playSound('windowClose')
          onClose()
        }}
      >
        <X size={12} strokeWidth={2.5} />
      </button>
    </div>
  )
}
