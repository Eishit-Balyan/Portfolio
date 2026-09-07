import { SKILLS } from '../data/skills'

export function SkillsWindow() {
  return (
    <div className="flex flex-wrap items-center justify-around gap-8 py-4">
      {SKILLS.map((s) => (
        <div key={s.name} className="flex flex-col items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center border border-border text-accent">
            {s.name.slice(0, 2).toUpperCase()}
          </div>
          <span className="text-xs text-text-dim">{s.name}</span>
        </div>
      ))}
    </div>
  )
}
