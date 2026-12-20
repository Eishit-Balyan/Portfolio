import type { WindowMeta } from '../types'

// Rows render top to bottom. Windows in the same row sit side by side and
// share the row's width by `weight` (flex-grow). When a window in a row is
// closed or minimized, its siblings expand to fill the gap.
// Titles read like file names on purpose.
export const WINDOWS: WindowMeta[] = [
  { id: 'hero', title: '~/eishit/whoami', row: 0, weight: 6 },
  { id: 'portrait', title: 'portrait.jpg', row: 0, weight: 4 },

  { id: 'skills', title: 'stack.sys', row: 1, weight: 1, maxWidth: 860 },

  { id: 'projects', title: 'projects/', row: 2, weight: 6 },
  { id: 'terminal', title: 'terminal.exe', row: 2, weight: 5 },

  { id: 'experience', title: 'history.log', row: 3, weight: 5 },
  { id: 'security', title: 'security.log', row: 3, weight: 4 },

  { id: 'certifications', title: 'credentials.db', row: 4, weight: 5 },
  { id: 'contact', title: 'contact.vcf', row: 4, weight: 4 },
]

export const ROW_COUNT = Math.max(...WINDOWS.map((w) => w.row)) + 1
