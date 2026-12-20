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
import { SecurityWindow } from '../windows/SecurityWindow'
import { TerminalWindow } from '../windows/TerminalWindow'
import { DesktopIcons } from './DesktopIcons'
import { PROJECTS } from '../data/projects'
import { EXPERIENCE } from '../data/experience'

const CONTENT: Record<string, React.ComponentType> = {
  hero: HeroWindow,
  portrait: PortraitWindow,
  skills: SkillsWindow,
  projects: ProjectsWindow,
  certifications: CertificationsWindow,
  experience: ExperienceWindow,
  contact: ContactWindow,
  security: SecurityWindow,
  terminal: TerminalWindow,
}

const STATUS: Record<string, string> = {
  hero: 'guest session',
  portrait: '1 file',
  skills: 'hover to pause · click a logo',
  projects: `${PROJECTS.length} items`,
  experience: `${EXPERIENCE.length} entries`,
  terminal: 'type help',
  security: 'lab environments only',
  certifications: 'verified entries only',
  contact: 'utf-8',
}

export function WindowManager() {
  const statuses = useWindowStore((s) => s.statuses)

  return (
    <div className="relative mx-auto flex w-full max-w-[1320px] flex-col gap-4 px-4 py-5 sm:px-6 lg:gap-5 lg:py-6">
      <DesktopIcons />
      {Array.from({ length: ROW_COUNT }, (_, row) => {
        const rowWindows = WINDOWS.filter((w) => w.row === row)
        const visible = rowWindows.filter(
          (w) => statuses[w.id] === 'open' || statuses[w.id] === 'maximized',
        )
        if (visible.length === 0) return null

        return (
          <div key={row} className="flex flex-col gap-4 md:flex-row md:flex-wrap lg:flex-nowrap lg:gap-5">
            <AnimatePresence mode="popLayout">
              {rowWindows.map((w) => {
                const Content = CONTENT[w.id]
                const status = statuses[w.id]
                if (status === 'closed' || status === 'minimized') return null
                return (
                  <div
                    key={w.id}
                    id={`window-${w.id}`}
                    style={{
                      flexGrow: w.weight ?? 1,
                      flexBasis: 0,
                      ...(w.maxWidth ? { maxWidth: w.maxWidth, marginInline: 'auto', width: '100%' } : {}),
                    }}
                    className="flex min-w-0 md:min-w-[300px] lg:min-w-0 scroll-mt-20"
                  >
                    <Window id={w.id} title={w.title} status={status} statusText={STATUS[w.id]}>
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
