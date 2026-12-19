import { SKILLS } from '../data/skills'

export function SkillsWindow() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-xs text-text-dim">Core technologies used across recent work.</p>
        <span className="font-mono text-[11px] text-text-dim">{SKILLS.length} items</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {SKILLS.map((skill) => (
          <span
            key={skill.name}
            className="rounded border border-border bg-surface-elevated/50 px-3 py-1.5 font-mono text-xs text-text transition-colors hover:border-accent/50"
          >
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  )
}
