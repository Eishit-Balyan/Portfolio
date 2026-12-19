import { create } from 'zustand'
import { audioEngine } from '../audio/audioEngine'

const STORAGE_KEY = 'crt-audio-prefs'

interface Persisted {
  enabled: boolean
  volume: number
}

function loadPrefs(): Partial<Persisted> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    return JSON.parse(raw) as Partial<Persisted>
  } catch {
    return {}
  }
}

function savePrefs(p: Persisted): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p))
  } catch { /* ignored */ }
}

interface AudioStore {
  /** Sound is OFF until enabled by user gesture */
  enabled: boolean
  /** Master volume 0–1 */
  volume: number
  /** Whether the ambient bed is running */
  ambientOn: boolean

  /** Enable audio and launch the ambient CRT background */
  enable: () => void
  /** Disable all audio immediately */
  disable: () => void
  /** Toggle audio state */
  toggle: () => void
  /** Set master volume */
  setVolume: (v: number) => void
  /** Start or stop the ambient sound bed */
  setAmbientOn: (on: boolean) => void
}

const persisted = loadPrefs()

export const useAudioStore = create<AudioStore>((set, get) => ({
  enabled: false,
  volume: persisted.volume ?? 0.6,
  ambientOn: false,

  enable: () => {
    audioEngine.init()
    void audioEngine.ensureResumed().then((ok) => {
      if (!ok) return
      const { volume } = get()
      audioEngine.setMuted(false)
      audioEngine.setVolume(volume)
      audioEngine.startAmbient()
      audioEngine.play('boot')
      set({ enabled: true, ambientOn: true })
      savePrefs({ enabled: true, volume })
    })
  },

  disable: () => {
    audioEngine.stopAmbient()
    audioEngine.setMuted(true)
    set({ enabled: false, ambientOn: false })
    savePrefs({ enabled: false, volume: get().volume })
  },

  toggle: () => {
    if (get().enabled) {
      get().disable()
    } else {
      get().enable()
    }
  },

  setVolume: (v) => {
    const clamped = Math.min(1, Math.max(0, v))
    audioEngine.setVolume(clamped)
    set({ volume: clamped })
    savePrefs({ enabled: get().enabled, volume: clamped })
  },

  setAmbientOn: (on) => {
    if (on && get().enabled) {
      audioEngine.startAmbient()
      set({ ambientOn: true })
    } else {
      audioEngine.stopAmbient()
      set({ ambientOn: false })
    }
  },
}))
