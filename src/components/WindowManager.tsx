import { AnimatePresence, motion } from 'framer-motion'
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
import { LabsWindow } from '../windows/LabsWindow'

const CONTENT: Record<string, React.ComponentType> = {
  hero: HeroWindow,
  portrait: PortraitWindow,
  skills: SkillsWindow,
  projects: ProjectsWindow,
  certifications: CertificationsWindow,
  experience: ExperienceWindow,
  contact: ContactWindow,
  labs: LabsWindow,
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
                  <motion.div
                    key={w.id}
                    id={`window-${w.id}`}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{
                      opacity: 0,
                      scale: 0.94,
                      transition: { duration: 0.1, ease: 'easeIn' },
                    }}
                    transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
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
                  </motion.div>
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
