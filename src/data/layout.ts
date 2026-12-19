import type { WindowMeta } from '../types'

// Rows render top to bottom. Windows in the same row sit side by side and
// share the row's width by `weight` (flex-grow). When a window in a row is
// closed or minimized, its siblings automatically expand to fill the gap —
// this is plain flexbox, no manual grid recalculation needed.
export const WINDOWS: WindowMeta[] = [
  { id: 'hero', title: 'hello_world.exe', row: 0, weight: 5 },
  { id: 'portrait', title: 'portrait.exe', row: 0, weight: 4 },

  { id: 'skills', title: 'skills.exe', row: 1, weight: 1 },

  { id: 'projects', title: 'projects.exe', row: 2, weight: 5 },
  { id: 'certifications', title: 'certifications.exe', row: 2, weight: 4 },

  { id: 'experience', title: 'experience.exe', row: 3, weight: 5 },
  { id: 'contact', title: 'lets_build.exe', row: 3, weight: 4 },

  { id: 'labs', title: 'labs.exe', row: 4, weight: 1 },
]

export const ROW_COUNT = Math.max(...WINDOWS.map((w) => w.row)) + 1
