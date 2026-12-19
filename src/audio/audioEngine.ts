/**
 * CRT Audio Engine — procedural sound system for the CRT portfolio.
 *
 * All sounds are synthesised with the Web Audio API (oscillators, noise
 * buffers, envelopes and filters). No external audio files are loaded.
 *
 * Usage:
 *   import { audioEngine } from './audioEngine'
 *   audioEngine.init()
 *   audioEngine.play('click')
 */

export type SoundName =
  | 'boot'
  | 'reboot'
  | 'hover'
  | 'click'
  | 'windowOpen'
  | 'windowClose'
  | 'minimize'
  | 'maximize'
  | 'restore'
  | 'themeSwitch'
  | 'typeTick'
  | 'labSelect'
  | 'filterChange'
  | 'error'

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
const jitter = (pct = 0.04) => 1 + (Math.random() * 2 - 1) * pct

function createNoiseBuffer(ctx: AudioContext): AudioBuffer {
  const len = ctx.sampleRate
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
  return buf
}

class AudioEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private ambientBus: GainNode | null = null
  private sfxBus: GainNode | null = null
  private compressor: DynamicsCompressorNode | null = null
  private noiseBuffer: AudioBuffer | null = null

  private ambientNodes: AudioNode[] = []
  private ambientRunning = false

  private _volume = 0.6
  private _muted = false

  private throttleMap = new Map<string, number>()
  private readonly THROTTLE_MS: Partial<Record<SoundName, number>> = {
    hover: 60,
    typeTick: 40,
    filterChange: 60,
  }

  private visHandler: (() => void) | null = null
  private duckTimer: ReturnType<typeof setTimeout> | null = null

  init(): void {
    if (this.ctx) return
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      this.ctx = new AudioCtx()
    } catch {
      return
    }

    // Limiter / Compressor to avoid any clipping distortion
    this.compressor = this.ctx.createDynamicsCompressor()
    this.compressor.threshold.value = -12
    this.compressor.knee.value = 8
    this.compressor.ratio.value = 4
    this.compressor.attack.value = 0.003
    this.compressor.release.value = 0.1
    this.compressor.connect(this.ctx.destination)

    this.masterGain = this.ctx.createGain()
    this.masterGain.gain.value = this._muted ? 0 : this._volume
    this.masterGain.connect(this.compressor)

    this.ambientBus = this.ctx.createGain()
    this.ambientBus.gain.value = 1
    this.ambientBus.connect(this.masterGain)

    this.sfxBus = this.ctx.createGain()
    this.sfxBus.gain.value = 1
    this.sfxBus.connect(this.masterGain)

    this.noiseBuffer = createNoiseBuffer(this.ctx)

    this.visHandler = () => {
      if (!this.ctx) return
      if (document.hidden) {
        void this.ctx.suspend()
      } else if (!this._muted) {
        void this.ctx.resume()
      }
    }
    document.addEventListener('visibilitychange', this.visHandler)
  }

  teardown(): void {
    this.stopAmbient()
    if (this.visHandler) {
      document.removeEventListener('visibilitychange', this.visHandler)
      this.visHandler = null
    }
    if (this.duckTimer) {
      clearTimeout(this.duckTimer)
      this.duckTimer = null
    }
    if (this.ctx) {
      void this.ctx.close()
      this.ctx = null
    }
    this.masterGain = null
    this.ambientBus = null
    this.sfxBus = null
    this.compressor = null
    this.noiseBuffer = null
    this.throttleMap.clear()
  }

  async ensureResumed(): Promise<boolean> {
    if (!this.ctx) this.init()
    if (!this.ctx) return false
    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume()
      } catch {
        return false
      }
    }
    return this.ctx.state === 'running'
  }

  setVolume(v: number): void {
    this._volume = clamp(v, 0, 1)
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this._muted ? 0 : this._volume,
        this.ctx.currentTime,
        0.05,
      )
    }
  }

  setMuted(m: boolean): void {
    this._muted = m
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        m ? 0 : this._volume,
        this.ctx.currentTime,
        0.05,
      )
    }
  }

  duck(ms = 300): void {
    if (!this.ambientBus || !this.ctx) return
    const now = this.ctx.currentTime
    this.ambientBus.gain.setTargetAtTime(0.2, now, 0.02)
    if (this.duckTimer) clearTimeout(this.duckTimer)
    this.duckTimer = setTimeout(() => {
      if (this.ambientBus && this.ctx) {
        this.ambientBus.gain.setTargetAtTime(1, this.ctx.currentTime, 0.1)
      }
    }, ms)
  }

  // -----------------------------------------------------------------------
  // Ambient Bed
  // -----------------------------------------------------------------------
  startAmbient(): void {
    if (!this.ctx) this.init()
    if (!this.ctx || !this.ambientBus || !this.noiseBuffer) return
    if (this.ambientRunning) return

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }

    this.ambientRunning = true
    const now = this.ctx.currentTime

    // 1. CRT mains hum — 55 Hz sawtooth, warm and audible
    const hum = this.ctx.createOscillator()
    hum.type = 'sawtooth'
    hum.frequency.value = 55
    const humGain = this.ctx.createGain()
    humGain.gain.value = 0.05
    const humLp = this.ctx.createBiquadFilter()
    humLp.type = 'lowpass'
    humLp.frequency.value = 220
    humLp.Q.value = 1.2
    hum.connect(humLp).connect(humGain).connect(this.ambientBus)
    hum.start(now)
    this.ambientNodes.push(hum, humGain, humLp)

    // 2. Soft CRT static hiss
    const noiseSrc = this.ctx.createBufferSource()
    noiseSrc.buffer = this.noiseBuffer
    noiseSrc.loop = true
    const noiseBp = this.ctx.createBiquadFilter()
    noiseBp.type = 'bandpass'
    noiseBp.frequency.value = 4500
    noiseBp.Q.value = 0.5
    const noiseGain = this.ctx.createGain()
    noiseGain.gain.value = 0.035
    noiseSrc.connect(noiseBp).connect(noiseGain).connect(this.ambientBus)
    noiseSrc.start(now)
    this.ambientNodes.push(noiseSrc, noiseBp, noiseGain)

    // 3. Low cathode drone — 82 Hz triangle with gentle LFO drift
    const drone = this.ctx.createOscillator()
    drone.type = 'triangle'
    drone.frequency.value = 82
    const lfo = this.ctx.createOscillator()
    lfo.type = 'sine'
    lfo.frequency.value = 0.2
    const lfoGain = this.ctx.createGain()
    lfoGain.gain.value = 4
    lfo.connect(lfoGain).connect(drone.frequency)
    const droneGain = this.ctx.createGain()
    droneGain.gain.value = 0.04
    const droneLp = this.ctx.createBiquadFilter()
    droneLp.type = 'lowpass'
    droneLp.frequency.value = 260
    drone.connect(droneLp).connect(droneGain).connect(this.ambientBus)
    drone.start(now)
    lfo.start(now)
    this.ambientNodes.push(drone, lfo, lfoGain, droneGain, droneLp)
  }

  stopAmbient(): void {
    for (const node of this.ambientNodes) {
      try {
        if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
          (node as AudioScheduledSourceNode).stop()
        }
        node.disconnect()
      } catch { /* ignored */ }
    }
    this.ambientNodes = []
    this.ambientRunning = false
  }

  // -----------------------------------------------------------------------
  // SFX Dispatcher
  // -----------------------------------------------------------------------
  play(name: SoundName, opts?: { themeIndex?: number }): void {
    if (!this.ctx) this.init()
    if (!this.ctx || !this.sfxBus || !this.noiseBuffer) return
    if (this._muted) return

    // Immediately wake suspended context upon user action
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }

    const minGap = this.THROTTLE_MS[name]
    if (minGap) {
      const last = this.throttleMap.get(name) ?? 0
      if (performance.now() - last < minGap) return
      this.throttleMap.set(name, performance.now())
    }

    const ctx = this.ctx
    const bus = this.sfxBus
    const now = ctx.currentTime

    switch (name) {
      case 'boot':
        this.playBoot(ctx, bus, now)
        break
      case 'reboot':
        this.playReboot(ctx, bus, now)
        break
      case 'hover':
        this.playHover(ctx, bus, now)
        break
      case 'click':
        this.playClick(ctx, bus, now)
        break
      case 'windowOpen':
        this.playWindowOpen(ctx, bus, now)
        break
      case 'windowClose':
        this.playWindowClose(ctx, bus, now)
        break
      case 'minimize':
        this.playMinimize(ctx, bus, now)
        break
      case 'maximize':
        this.playMaximize(ctx, bus, now)
        break
      case 'restore':
        this.playRestore(ctx, bus, now)
        break
      case 'themeSwitch':
        this.playThemeSwitch(ctx, bus, now, opts?.themeIndex ?? 0)
        break
      case 'typeTick':
        this.playTypeTick(ctx, bus, now)
        break
      case 'labSelect':
        this.playLabSelect(ctx, bus, now)
        break
      case 'filterChange':
        this.playFilterChange(ctx, bus, now)
        break
      case 'error':
        this.playError(ctx, bus, now)
        break
    }
  }

  // -----------------------------------------------------------------------
  // Procedural SFX Generators (clear, balanced, retro CRT tones)
  // -----------------------------------------------------------------------

  private playBoot(ctx: AudioContext, bus: GainNode, now: number): void {
    this.duck(600)

    // High flyback transformer whine sweep
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(160, now)
    osc.frequency.exponentialRampToValueAtTime(2400, now + 0.35)
    osc.frequency.exponentialRampToValueAtTime(700, now + 0.6)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.2, now)
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.65)
    osc.connect(g).connect(bus)
    osc.start(now)
    osc.stop(now + 0.7)

    // Tube ignition static burst
    this.playNoiseBurst(ctx, bus, now, 0.22, 0.18, 1500, 9000)
  }

  private playReboot(ctx: AudioContext, bus: GainNode, now: number): void {
    this.duck(450)

    // Degauss coil thump
    const degauss = ctx.createOscillator()
    degauss.type = 'triangle'
    degauss.frequency.setValueAtTime(140, now)
    degauss.frequency.exponentialRampToValueAtTime(35, now + 0.3)
    const dg = ctx.createGain()
    dg.gain.setValueAtTime(0.28, now)
    dg.gain.exponentialRampToValueAtTime(0.001, now + 0.35)
    degauss.connect(dg).connect(bus)
    degauss.start(now)
    degauss.stop(now + 0.35)

    // Tube discharge zap
    this.playNoiseBurst(ctx, bus, now, 0.12, 0.22, 600, 7500)
  }

  private playHover(ctx: AudioContext, bus: GainNode, now: number): void {
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = 1400 * jitter(0.02)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.08, now)
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.035)
    osc.connect(g).connect(bus)
    osc.start(now)
    osc.stop(now + 0.04)
  }

  private playClick(ctx: AudioContext, bus: GainNode, now: number): void {
    // Mechanical relay click
    this.playNoiseBurst(ctx, bus, now, 0.03, 0.16, 2500, 11000)

    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = 920 * jitter(0.03)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.18, now)
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.05)
    osc.connect(g).connect(bus)
    osc.start(now)
    osc.stop(now + 0.05)
  }

  private playWindowOpen(ctx: AudioContext, bus: GainNode, now: number): void {
    this.playNoiseBurst(ctx, bus, now, 0.09, 0.14, 2000, 8000)

    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(380 * jitter(), now)
    osc.frequency.exponentialRampToValueAtTime(1100, now + 0.12)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.18, now)
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.15)
    osc.connect(g).connect(bus)
    osc.start(now)
    osc.stop(now + 0.15)
  }

  private playWindowClose(ctx: AudioContext, bus: GainNode, now: number): void {
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(850 * jitter(), now)
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.1)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.18, now)
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.12)
    osc.connect(g).connect(bus)
    osc.start(now)
    osc.stop(now + 0.12)
  }

  private playMinimize(ctx: AudioContext, bus: GainNode, now: number): void {
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(680 * jitter(), now)
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.08)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.16, now)
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.1)
    osc.connect(g).connect(bus)
    osc.start(now)
    osc.stop(now + 0.1)
  }

  private playMaximize(ctx: AudioContext, bus: GainNode, now: number): void {
    this.duck(260)

    // Deep CRT resonance thunk
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(110 * jitter(), now)
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.16)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.3, now)
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.2)
    osc.connect(g).connect(bus)
    osc.start(now)
    osc.stop(now + 0.22)

    this.playNoiseBurst(ctx, bus, now, 0.12, 0.18, 1200, 8500)
  }

  private playRestore(ctx: AudioContext, bus: GainNode, now: number): void {
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(320 * jitter(), now)
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.09)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.16, now)
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.11)
    osc.connect(g).connect(bus)
    osc.start(now)
    osc.stop(now + 0.11)
  }

  private playThemeSwitch(ctx: AudioContext, bus: GainNode, now: number, themeIndex: number): void {
    const freqs = [2200, 3200, 4800, 6800]
    const freq = freqs[themeIndex % freqs.length]

    this.duck(220)
    this.playNoiseBurst(ctx, bus, now, 0.14, 0.22, freq * 0.6, freq * 1.3)

    const osc = ctx.createOscillator()
    osc.type = 'square'
    osc.frequency.value = (freq * 0.28) * jitter()
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.14, now)
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.11)
    osc.connect(g).connect(bus)
    osc.start(now)
    osc.stop(now + 0.12)
  }

  private playTypeTick(ctx: AudioContext, bus: GainNode, now: number): void {
    if (!this.noiseBuffer) return
    const src = ctx.createBufferSource()
    src.buffer = this.noiseBuffer
    const hp = ctx.createBiquadFilter()
    hp.type = 'highpass'
    hp.frequency.value = 5500
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.09 * jitter(0.2), now)
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.02)
    src.connect(hp).connect(g).connect(bus)
    src.start(now)
    src.stop(now + 0.025)
  }

  private playLabSelect(ctx: AudioContext, bus: GainNode, now: number): void {
    const tones = [820 * jitter(0.02), 1240 * jitter(0.02)]
    for (const freq of tones) {
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.value = freq
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.14, now)
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.07)
      osc.connect(g).connect(bus)
      osc.start(now)
      osc.stop(now + 0.08)
    }
  }

  private playFilterChange(ctx: AudioContext, bus: GainNode, now: number): void {
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = 1050 * jitter(0.03)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.15, now)
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.05)
    osc.connect(g).connect(bus)
    osc.start(now)
    osc.stop(now + 0.06)
  }

  private playError(ctx: AudioContext, bus: GainNode, now: number): void {
    for (const [freq, delay] of [[520, 0], [360, 0.08]] as const) {
      const osc = ctx.createOscillator()
      osc.type = 'square'
      osc.frequency.value = freq * jitter()
      const g = ctx.createGain()
      g.gain.setValueAtTime(0, now + delay)
      g.gain.linearRampToValueAtTime(0.15, now + delay + 0.01)
      g.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.12)
      osc.connect(g).connect(bus)
      osc.start(now + delay)
      osc.stop(now + delay + 0.13)
    }
  }

  private playNoiseBurst(
    ctx: AudioContext,
    bus: GainNode,
    now: number,
    duration: number,
    volume: number,
    lpFreq: number,
    hpFreq: number,
  ): void {
    if (!this.noiseBuffer) return
    const src = ctx.createBufferSource()
    src.buffer = this.noiseBuffer
    const bp = ctx.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.value = (lpFreq + hpFreq) / 2
    bp.Q.value = 0.8
    const g = ctx.createGain()
    g.gain.setValueAtTime(volume, now)
    g.gain.exponentialRampToValueAtTime(0.001, now + duration)
    src.connect(bp).connect(g).connect(bus)
    src.start(now)
    src.stop(now + duration + 0.01)
  }
}

export const audioEngine = new AudioEngine()
