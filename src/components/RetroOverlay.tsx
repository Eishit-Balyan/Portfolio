import { useState, useEffect, useCallback } from 'react'
import { useAudioStore } from '../store/audioStore'
import { useSound } from '../audio/useSound'

type BootStage = 'off' | 'ignition' | 'expansion' | 'ready'

export function RetroOverlay() {
  const [bootStage, setBootStage] = useState<BootStage>('off')
  const [isFlickering, setIsFlickering] = useState(false)
  const [promptDismissed, setPromptDismissed] = useState(false)
  const enabled = useAudioStore((s) => s.enabled)
  const enableAudio = useAudioStore((s) => s.enable)
  const playSound = useSound()

  // CRT Power-On / Boot Sequence
  const triggerBootSequence = useCallback(() => {
    setBootStage('off')

    const t1 = setTimeout(() => setBootStage('ignition'), 100)
    const t2 = setTimeout(() => setBootStage('expansion'), 250)
    const t3 = setTimeout(() => setBootStage('ready'), 600)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [])

  useEffect(() => {
    const cleanup = triggerBootSequence()
    return cleanup
  }, [triggerBootSequence])

  // Listen for keyboard 'Y' / 'N' during initial boot
  useEffect(() => {
    if (enabled || promptDismissed) return

    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input field
      const target = e.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return

      if (e.key === 'y' || e.key === 'Y') {
        e.preventDefault()
        enableAudio()
        setPromptDismissed(true)
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault()
        setPromptDismissed(true)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [enabled, promptDismissed, enableAudio])

  // Ambient Screen Phosphor Flicker (every 3–8s, 80ms flash)
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>
    let active = true

    const scheduleFlicker = () => {
      if (!active) return
      const delay = Math.floor(Math.random() * 5000) + 3000
      timeoutId = setTimeout(() => {
        if (!active) return
        setIsFlickering(true)
        setTimeout(() => {
          if (!active) return
          setIsFlickering(false)
          scheduleFlicker()
        }, 80)
      }, delay)
    }

    scheduleFlicker()
    return () => {
      active = false
      clearTimeout(timeoutId)
    }
  }, [])

  return (
    <>
      {/* Boot Sequence */}
      {bootStage !== 'ready' && (
        <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden select-none">
          {bootStage === 'off' && <div className="absolute inset-0 bg-black" />}
          {bootStage === 'ignition' && <div className="absolute inset-0 bg-white/95" />}
          {bootStage === 'expansion' && (
            <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-accent shadow-[0_0_25px_#58e07f,0_0_50px_#ffffff] crt-boot-line-expand" />
          )}
        </div>
      )}

      {/* Subtle Boot Audio Prompt [ ENABLE AUDIO? Y/N ] */}
      {!enabled && !promptDismissed && bootStage === 'ready' && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-[99] flex items-center gap-2.5 rounded-sm border border-accent/60 bg-bg/95 px-3 py-1 text-xs font-mono text-accent shadow-[0_0_15px_var(--color-phosphor-glow)] backdrop-blur-md animate-pulse">
          <span>&gt; ENABLE CRT AUDIO?</span>
          <button
            type="button"
            onClick={() => {
              enableAudio()
              setPromptDismissed(true)
            }}
            className="border border-accent bg-accent/20 px-2 py-0.5 text-accent font-bold hover:bg-accent/40 active:scale-90 cursor-pointer"
          >
            [ Y ]
          </button>
          <button
            type="button"
            onClick={() => setPromptDismissed(true)}
            className="border border-border/60 bg-panel/40 px-2 py-0.5 text-text-dim hover:text-text active:scale-90 cursor-pointer"
          >
            [ N ]
          </button>
        </div>
      )}

      {/* Ambient phosphor flicker */}
      <div className={`crt-flicker-overlay ${isFlickering ? 'crt-flickering' : ''}`} />

      {/* Ambient background glow blobs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent/10 blur-[130px] animate-float-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-emerald-500/10 blur-[160px] animate-float-reverse" />
        <div className="absolute top-[40%] left-[35%] w-[400px] h-[400px] rounded-full bg-accent/5 blur-[140px]" />
      </div>

      {/* Scanlines (stationary) */}
      <div className="crt-scanlines" />

      {/* Static / grain noise (animated) */}
      <div className="crt-static-grain" />

      {/* Phosphor burn-in watermark */}
      <div className="crt-burnin-watermark">
        VT100 CRT-TERMINAL // MEM: 640KB OK // BAUD: 9600 // SYSTEM_READY
      </div>

      {/* CRT Reboot button */}
      <button
        type="button"
        onClick={() => {
          playSound('reboot')
          triggerBootSequence()
        }}
        title="Re-boot CRT Monitor"
        className="fixed bottom-4 right-4 z-[98] flex items-center gap-1.5 rounded border border-accent/40 bg-panel/80 px-2.5 py-1 text-[10px] font-mono text-accent/80 backdrop-blur hover:border-accent hover:text-accent hover:bg-accent/20 transition-all duration-100 active:scale-95 shadow-[0_0_12px_var(--color-phosphor-glow)] cursor-pointer"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
        CRT REBOOT
      </button>
    </>
  )
}
