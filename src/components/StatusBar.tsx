import { useEffect, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { useAudioStore } from '../store/audioStore'
import { CONTACT_INFO } from '../data/contact'
import { Pixels } from './Pixels'
import { EB_MARK } from '../data/pixelArt'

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
    <footer className="relative z-20 border-t border-border-strong bg-bg px-4 py-2 text-xs text-text-dim sm:px-6">
      <div className="mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <Pixels rows={EB_MARK} className="h-[11px] w-auto text-accent" />
          <span className="font-mono text-[11px] tabular-nums text-text">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>

          {/* Audio toggle */}
          <div
            className="relative flex items-center"
            onMouseEnter={() => setShowSlider(true)}
            onMouseLeave={() => setShowSlider(false)}
            onFocus={() => setShowSlider(true)}
            onBlur={(e) => {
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
              className={`flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent cursor-pointer ${
                enabled
                  ? 'border-accent/60 bg-accent/10 text-text'
                  : 'border-border bg-surface text-text-dim hover:text-text'
              }`}
            >
              {enabled ? <Volume2 size={12} className="text-accent" /> : <VolumeX size={12} />}
              <span>{enabled ? 'Sound on' : 'Sound off'}</span>
            </button>

            {showSlider && enabled && (
              <div className="absolute bottom-full left-0 mb-2 flex items-center gap-2 border border-border-strong bg-surface-elevated px-3 py-2 shadow-[3px_3px_0_0_rgba(0,0,0,0.6)]">
                <span className="font-mono text-[10px] text-text-dim">Vol</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(volume * 100)}
                  onChange={(e) => setVolume(Number(e.target.value) / 100)}
                  aria-label="Audio volume"
                  className="h-1 w-20 accent-accent cursor-pointer"
                />
                <span className="w-6 text-right font-mono text-[10px] text-text">
                  {Math.round(volume * 100)}
                </span>
              </div>
            )}
          </div>
        </div>

        <span className="font-mono text-[11px] text-text-dim">
          © {new Date().getFullYear()} {CONTACT_INFO.name} ·{' '}
          <a className="link" href={CONTACT_INFO.repo} target="_blank" rel="noopener noreferrer">
            source
          </a>
        </span>
      </div>
    </footer>
  )
}
