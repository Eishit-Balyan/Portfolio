import { create } from 'zustand'
import { WINDOWS } from '../data/layout'
import type { WindowStatus } from '../types'

interface WindowStore {
  statuses: Record<string, WindowStatus>
  zOrder: string[]
  layoutVersion: number
  isContactOpen: boolean
  openContact: () => void
  closeContact: () => void
  toggleContact: () => void
  focus: (id: string) => void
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

// Reversed so the first window (overview) starts focused.
const initialOrder: string[] = WINDOWS.map((w) => w.id).reverse()

export const useWindowStore = create<WindowStore>((set) => ({
  statuses: initialStatuses,
  zOrder: initialOrder,
  layoutVersion: 0,
  isContactOpen: false,

  openContact: () => set({ isContactOpen: true }),
  closeContact: () => set({ isContactOpen: false }),
  toggleContact: () => set((s) => ({ isContactOpen: !s.isContactOpen })),

  focus: (id) =>
    set((s) => {
      if (s.zOrder[s.zOrder.length - 1] === id) return s
      return { zOrder: [...s.zOrder.filter((x) => x !== id), id] }
    }),

  close: (id) =>
    set((s) => ({ statuses: { ...s.statuses, [id]: 'closed' } })),

  minimize: (id) =>
    set((s) => ({ statuses: { ...s.statuses, [id]: 'minimized' } })),

  maximize: (id) =>
    set((s) => ({
      statuses: { ...s.statuses, [id]: 'maximized' },
      zOrder: [...s.zOrder.filter((x) => x !== id), id],
    })),

  restore: (id) =>
    set((s) => ({
      statuses: { ...s.statuses, [id]: 'open' },
      zOrder: [...s.zOrder.filter((x) => x !== id), id],
    })),

  reopen: (id) =>
    set((s) => ({
      statuses: { ...s.statuses, [id]: 'open' },
      zOrder: [...s.zOrder.filter((x) => x !== id), id],
    })),

  resetAll: () =>
    set((s) => ({
      statuses: initialStatuses,
      zOrder: initialOrder,
      layoutVersion: s.layoutVersion + 1,
      isContactOpen: false,
    })),
}))
