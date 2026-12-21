import { useSound } from '../audio/useSound'

interface Props {
  onMinimize: () => void
  onMaximize: () => void
  onClose: () => void
  isMaximized: boolean
}

const baseBtn =
  'grid size-[18px] cursor-pointer place-items-center border border-border-strong bg-surface font-mono text-[11px] leading-none text-text-dim transition-colors duration-100 hover:border-accent hover:text-text focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-dashed focus-visible:outline-accent'

export function WindowControls({ onMinimize, onMaximize, onClose, isMaximized }: Props) {
  const playSound = useSound()

  return (
    <div className="flex items-center gap-1" onPointerDown={(e) => e.stopPropagation()} onDoubleClick={(e) => e.stopPropagation()}>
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
        <span aria-hidden="true">_</span>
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
        <span aria-hidden="true">{isMaximized ? '❐' : '□'}</span>
      </button>
      <button
        type="button"
        aria-label="Close window"
        title="Close"
        className={`${baseBtn} hover:border-danger hover:bg-danger/20`}
        onClick={(e) => {
          e.stopPropagation()
          playSound('windowClose')
          onClose()
        }}
      >
        <span aria-hidden="true">×</span>
      </button>
    </div>
  )
}
