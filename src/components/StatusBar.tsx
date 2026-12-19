import { useEffect, useState } from 'react'
import { useAudioStore } from '../store/audioStore'

export function StatusBar() {
  const [time, setTime] = useState(() => new Date())
  const enabled = useAudioStore((s) => s.enabled)
  const volume = useAudioStore((s) => s.volume)
  const toggle = useAudioStore((s) => s.toggle)
  const setVolume = useAudioStore((s) => s.setVolume)
  const [showSlider, setShowSlider] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 30_000)
    return () => clearInterval(t)
  }, [])

  return (
    <footer className="relative z-20 glass-nav px-6 py-3 text-[11px] text-text-dim">
      <div className="mx-auto flex max-w-[1440px] w-full items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-ping" />
            SYS_ONLINE
          </span>
          <span className="opacity-40">|</span>
          <span>CRT_SWEEP: ACTIVE</span>
          <span className="opacity-40">|</span>

          {/* Audio toggle */}
          <div
            className="relative flex items-center gap-1.5"
            onMouseEnter={() => setShowSlider(true)}
            onMouseLeave={() => setShowSlider(false)}
            onFocus={() => setShowSlider(true)}
            onBlur={(e) => {
              // Only hide if focus leaves the entire container
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setShowSlider(false)
              }
            }}
          >
            <button
              type="button"
              onClick={toggle}
              aria-label={enabled ? 'Mute audio' : 'Enable audio'}
              aria-pressed={enabled}
              className={`flex items-center gap-1 border px-2 py-0.5 font-mono transition-all focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer ${
                enabled
                  ? 'border-accent/60 bg-accent/15 text-accent shadow-[0_0_8px_var(--color-phosphor-glow)]'
                  : 'border-border/40 bg-panel/40 text-text-dim hover:border-accent/40 hover:text-accent'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${enabled ? 'bg-accent animate-pulse' : 'bg-text-dim/40'}`} />
              SND: {enabled ? 'ON' : 'OFF'}
            </button>

            {/* Volume slider (shown on hover/focus) */}
            {showSlider && enabled && (
              <div className="absolute bottom-full left-0 mb-2 flex items-center gap-2 border border-accent/40 bg-bg/95 px-3 py-2 backdrop-blur-md shadow-[0_0_15px_var(--color-phosphor-glow)]">
                <span className="text-[10px] text-text-dim font-mono shrink-0">VOL:</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(volume * 100)}
                  onChange={(e) => setVolume(Number(e.target.value) / 100)}
                  aria-label="Audio volume"
                  className="w-20 h-1 accent-accent cursor-pointer"
                />
                <span className="text-[10px] text-accent font-mono w-6 text-right">
                  {Math.round(volume * 100)}
                </span>
              </div>
            )}
          </div>

          <span className="opacity-40">|</span>
          <span>
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} — ready.
          </span>
        </div>
        <span className="tracking-wider opacity-80">© {new Date().getFullYear()} Joshua Dev — all rights reserved.</span>
      </div>
    </footer>
  )
}
