import type { WindowMeta } from '../types'

// Rows render top to bottom. Windows in the same row sit side by side and
// share the row's width by `weight` (flex-grow). When a window in a row is
// closed or minimized, its siblings expand to fill the gap.
export const WINDOWS: WindowMeta[] = [
  { id: 'hero', title: 'Overview', row: 0, weight: 5 },
  { id: 'portrait', title: 'About', row: 0, weight: 4 },

  { id: 'skills', title: 'Skills', row: 1, weight: 1, maxWidth: 860 },

  { id: 'projects', title: 'Projects', row: 2, weight: 5 },
  { id: 'certifications', title: 'Certifications', row: 2, weight: 4 },

  { id: 'experience', title: 'Experience', row: 3, weight: 5 },
  { id: 'contact', title: 'Contact', row: 3, weight: 4 },

  { id: 'labs', title: 'Security Labs', row: 4, weight: 1 },
]

export const ROW_COUNT = Math.max(...WINDOWS.map((w) => w.row)) + 1
