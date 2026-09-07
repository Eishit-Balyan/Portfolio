import { Minus, Square, X } from 'lucide-react'

interface Props {
  onMinimize: () => void
  onMaximize: () => void
  onClose: () => void
  isMaximized: boolean
}

const btnClass =
  'flex h-5 w-5 items-center justify-center border border-border text-text-dim transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:border-accent'

export function WindowControls({ onMinimize, onMaximize, onClose, isMaximized }: Props) {
  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        aria-label="Minimize window"
        className={btnClass}
        onClick={(e) => {
          e.stopPropagation()
          onMinimize()
        }}
      >
        <Minus size={12} strokeWidth={2.5} />
      </button>
      <button
        type="button"
        aria-label={isMaximized ? 'Restore window' : 'Maximize window'}
        className={btnClass}
        onClick={(e) => {
          e.stopPropagation()
          onMaximize()
        }}
      >
        <Square size={10} strokeWidth={2.5} />
      </button>
      <button
        type="button"
        aria-label="Close window"
        className={`${btnClass} hover:border-red-400 hover:text-red-400`}
        onClick={(e) => {
          e.stopPropagation()
          onClose()
        }}
      >
        <X size={12} strokeWidth={2.5} />
      </button>
    </div>
  )
}
