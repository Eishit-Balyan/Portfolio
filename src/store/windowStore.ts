import { create } from 'zustand'
import { WINDOWS } from '../data/layout'
import type { WindowStatus } from '../types'

interface WindowStore {
  statuses: Record<string, WindowStatus>
  isContactOpen: boolean
  openContact: () => void
  closeContact: () => void
  toggleContact: () => void
  close: (id: string) => void
  minimize: (id: string) => void
  maximize: (id: string) => void
  /** un-minimize or un-maximize back to normal */
  restore: (id: string) => void
  reopen: (id: string) => void
  resetAll: () => void
}

const initialStatuses: Record<string, WindowStatus> = Object.fromEntries(
  WINDOWS.map((w) => [w.id, 'open' as WindowStatus]),
)

export const useWindowStore = create<WindowStore>((set) => ({
  statuses: initialStatuses,
  isContactOpen: false,

  openContact: () => set({ isContactOpen: true }),
  closeContact: () => set({ isContactOpen: false }),
  toggleContact: () => set((s) => ({ isContactOpen: !s.isContactOpen })),

  close: (id) =>
    set((s) => ({ statuses: { ...s.statuses, [id]: 'closed' } })),

  minimize: (id) =>
    set((s) => ({ statuses: { ...s.statuses, [id]: 'minimized' } })),

  maximize: (id) =>
    set((s) => ({ statuses: { ...s.statuses, [id]: 'maximized' } })),

  restore: (id) =>
    set((s) => ({ statuses: { ...s.statuses, [id]: 'open' } })),

  reopen: (id) =>
    set((s) => ({ statuses: { ...s.statuses, [id]: 'open' } })),

  resetAll: () => set({ statuses: initialStatuses, isContactOpen: false }),
}))
