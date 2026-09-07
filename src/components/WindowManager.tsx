import { AnimatePresence } from 'framer-motion'
import { ROW_COUNT, WINDOWS } from '../data/layout'
import { useWindowStore } from '../store/windowStore'
import { Window } from './Window'
import { MinimizedDock } from './MinimizedDock'
import { HeroWindow } from '../windows/HeroWindow'
import { PortraitWindow } from '../windows/PortraitWindow'
import { SkillsWindow } from '../windows/SkillsWindow'
import { ProjectsWindow } from '../windows/ProjectsWindow'
import { CertificationsWindow } from '../windows/CertificationsWindow'
import { ExperienceWindow } from '../windows/ExperienceWindow'
import { ContactWindow } from '../windows/ContactWindow'

const CONTENT: Record<string, React.ComponentType> = {
  hero: HeroWindow,
  portrait: PortraitWindow,
  skills: SkillsWindow,
  projects: ProjectsWindow,
  certifications: CertificationsWindow,
  experience: ExperienceWindow,
  contact: ContactWindow,
}

export function WindowManager() {
  const statuses = useWindowStore((s) => s.statuses)

  return (
    <div className="relative z-10 mx-auto flex max-w-[1440px] w-full flex-col gap-5 px-6 py-8">
      {Array.from({ length: ROW_COUNT }, (_, row) => {
        const rowWindows = WINDOWS.filter((w) => w.row === row)
        const visible = rowWindows.filter(
          (w) => statuses[w.id] === 'open' || statuses[w.id] === 'maximized',
        )
        if (visible.length === 0) return null

        return (
          <div key={row} className="flex flex-col gap-5 md:flex-row">
            <AnimatePresence mode="popLayout">
              {rowWindows.map((w) => {
                const Content = CONTENT[w.id]
                const status = statuses[w.id]
                if (status === 'closed' || status === 'minimized') return null
                return (
                  <div
                    key={w.id}
                    id={`window-${w.id}`}
                    style={{ flexGrow: w.weight ?? 1, flexBasis: 0 }}
                    className="flex scroll-mt-20"
                  >
                    <Window 
                      id={w.id} 
                      title={w.title} 
                      status={status}
                      index={WINDOWS.findIndex(x => x.id === w.id)}
                    >
                      <Content />
                    </Window>
                  </div>
                )
              })}
            </AnimatePresence>
          </div>
        )
      })}

      <MinimizedDock />
    </div>
  )
}
