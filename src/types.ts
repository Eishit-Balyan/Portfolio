export type WindowStatus = 'open' | 'minimized' | 'maximized' | 'closed'

export interface WindowMeta {
  /** unique id, also used as the store key */
  id: string
  /** text shown in the titlebar, e.g. "portrait.exe" */
  title: string
  /** which row this window sits in by default (rows render top to bottom) */
  row: number
  /** flex-grow weight relative to siblings in the same row (default 1) */
  weight?: number
  /** cap the window width in px; the window is then centred in its row */
  maxWidth?: number
  /** PNGs shown as a slideshow in the minimized-dock hover preview */
  previewImages?: string[]
}

export interface WindowRuntimeState {
  status: WindowStatus
}

export type LabPlatform = 'HTB' | 'THM' | 'PortSwigger' | 'Splunk' | 'HomeLab' | 'Other'
export type LabDifficulty = 'Easy' | 'Medium' | 'Hard' | 'N/A'
export type LabStatus = 'OK' | 'IN_PROGRESS'

export interface Lab {
  id: string
  date: string // YYYY-MM
  platform: LabPlatform
  title: string
  difficulty: LabDifficulty
  status: LabStatus
  skills: string[]
  tools: string[]
  summary: string
  steps: string[]
  lesson: string
  url?: string
}

