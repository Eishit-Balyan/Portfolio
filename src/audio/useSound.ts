import { useCallback } from 'react'
import { audioEngine, type SoundName } from './audioEngine'
import { useAudioStore } from '../store/audioStore'

/**
 * Returns a stable `playSound` callback that no-ops when audio is disabled.
 * Uses getState() to avoid any stale closures.
 */
export function useSound() {
  return useCallback((name: SoundName, opts?: { themeIndex?: number }) => {
    if (!useAudioStore.getState().enabled) return
    audioEngine.play(name, opts)
  }, [])
}
