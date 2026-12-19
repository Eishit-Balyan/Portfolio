# Audio Credits

All audio in this project is **procedurally generated** using the Web Audio API.
No external audio files are used. No licenses are required.

## Procedural Sounds

| Sound | Technique |
|-------|-----------|
| CRT Hum | 55 Hz sawtooth oscillator, low-pass filtered |
| Noise Hiss | White noise buffer, band-pass filtered |
| Drone | 82 Hz triangle oscillator with slow LFO modulation |
| Boot whine | Frequency sweep (200→2000 Hz) with exponential ramp |
| Reboot zap | Short noise burst + sine chirp |
| UI clicks | Short noise bursts with high-pass filter |
| Hover blip | Sine oscillator, 1200 Hz, 30ms decay |
| Window open/close | Filtered noise + sine sweep |
| Maximize thunk | Low sine pulse + noise burst |
| Theme switch | Bandpass noise burst, filter tuned per theme |
| Type tick | Tiny noise click, high-pass filtered |
| Lab select | Dual-tone sine blip |
| Filter change | Short sine blip with detune |
| Error | Descending dual-tone |
