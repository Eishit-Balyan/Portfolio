# Workstation Architecture

<ArticleMeta
  category="Architecture"
  date="2026-12"
  status="Production"
  :tags="['React 19', 'TypeScript', 'Zustand', 'Framer Motion', 'Web Audio API']"
/>

The main portfolio at `/` is structured as a multi-window desktop workstation rather than a linear scrolling page. This note documents how window state, layout, dragging, and procedural audio fit together.

## System Overview

<svg viewBox="0 0 680 210" width="100%" style="max-width:680px;margin:1.25rem 0;border:1px solid #e1dacb;border-radius:6px;background:#fdfcf9;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Workstation architecture diagram">
  <g font-family="JetBrains Mono, monospace" font-size="11" fill="#1d1c18">
    <rect x="24" y="24" width="170" height="58" rx="5" fill="#f3efe6" stroke="#2f6b4c" stroke-width="1.5"/>
    <text x="109" y="49" text-anchor="middle" font-weight="600">windowStore (Zustand)</text>
    <text x="109" y="67" text-anchor="middle" font-size="10" fill="#59554b">statuses · zOrder · contact</text>

    <rect x="255" y="24" width="170" height="58" rx="5" fill="#f3efe6" stroke="#d5ccb9"/>
    <text x="340" y="49" text-anchor="middle" font-weight="600">WindowManager</text>
    <text x="340" y="67" text-anchor="middle" font-size="10" fill="#59554b">rows · weights · AnimatePresence</text>

    <rect x="486" y="24" width="170" height="58" rx="5" fill="#f3efe6" stroke="#d5ccb9"/>
    <text x="571" y="49" text-anchor="middle" font-weight="600">Window Shell</text>
    <text x="571" y="67" text-anchor="middle" font-size="10" fill="#59554b">drag · maximize · controls</text>

    <rect x="24" y="128" width="170" height="56" rx="5" fill="#f3efe6" stroke="#d5ccb9"/>
    <text x="109" y="152" text-anchor="middle" font-weight="600">audioStore</text>
    <text x="109" y="169" text-anchor="middle" font-size="10" fill="#59554b">opt-in · volume · prefs</text>

    <rect x="255" y="128" width="170" height="56" rx="5" fill="#f3efe6" stroke="#d5ccb9"/>
    <text x="340" y="152" text-anchor="middle" font-weight="600">audioEngine</text>
    <text x="340" y="169" text-anchor="middle" font-size="10" fill="#59554b">Web Audio API · compressor</text>

    <rect x="486" y="128" width="170" height="56" rx="5" fill="#f3efe6" stroke="#d5ccb9"/>
    <text x="571" y="152" text-anchor="middle" font-weight="600">StaticBackdrop</text>
    <text x="571" y="169" text-anchor="middle" font-size="10" fill="#59554b">320×180 canvas · 20 fps</text>

    <line x1="194" y1="53" x2="255" y2="53" stroke="#59554b" stroke-width="1.2"/>
    <line x1="425" y1="53" x2="486" y2="53" stroke="#59554b" stroke-width="1.2"/>
    <line x1="194" y1="156" x2="255" y2="156" stroke="#59554b" stroke-width="1.2"/>
  </g>
</svg>

## Window State & Tiling

All window visibility and stacking order live in `src/store/windowStore.ts`. Each window starts in an `'open'` state arranged by row and flex weight defined in `src/data/layout.ts`:

```ts
export const WINDOWS: WindowMeta[] = [
  { id: 'hero', title: 'Overview', row: 0, weight: 5 },
  { id: 'portrait', title: 'About', row: 0, weight: 4 },
  { id: 'skills', title: 'Skills', row: 1, weight: 1 },
  { id: 'projects', title: 'Projects', row: 2, weight: 5 },
  { id: 'certifications', title: 'Certifications', row: 2, weight: 4 },
  { id: 'experience', title: 'Experience', row: 3, weight: 5 },
  { id: 'contact', title: 'Contact', row: 3, weight: 4 },
  { id: 'labs', title: 'Security Labs', row: 4, weight: 1 },
]
```

### Responsive Interaction Modes

| Viewport | Layout | Window Dragging |
| --- | --- | --- |
| Desktop (`>= 1024px`) | Multi-row weighted flex grid | Enabled via titlebar `useDragControls` |
| Tablet (`768px–1023px`) | Wrapping flex rows (`min-w-[300px]`) | Disabled to prevent accidental scroll interference |
| Mobile (`< 768px`) | Single-column stack + drawer nav | Disabled; full-width touch targets |

## Procedural Audio Graph

Audio is strictly opt-in (`enabled: false` on initial load) and synthesized in `src/audio/audioEngine.ts` without external audio files:

1. **Ambient bus:** Combines a 55 Hz sawtooth hum, band-pass filtered white noise, and an 82 Hz triangle drone with slow LFO drift.
2. **SFX bus:** Synthesizes throttled hover/type ticks, click bursts, and window state transitions with slight pitch randomization.
3. **Master compressor:** Limits peaks before `ctx.destination` and automatically suspends when `document.hidden` is true.

## Performance Considerations

- **Static noise canvas:** `StaticBackdrop.tsx` precomputes 8 `ImageData` buffers (320×180) using 32-bit `Uint32Array` packing instead of running `Math.random()` per pixel every animation frame.
- **Reduced motion:** Both Framer Motion components (`useReducedMotion`) and CSS `@media (prefers-reduced-motion: reduce)` disable continuous loops and shorten transitions.
