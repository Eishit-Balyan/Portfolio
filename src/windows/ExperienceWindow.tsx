import { EXPERIENCE } from '../data/experience'

export function ExperienceWindow() {
  return (
    <div className="flex h-full flex-col gap-6">
      <p className="text-xs text-accent">// experience</p>

      <div className="flex flex-col gap-6 border-l border-border pl-5">
        {EXPERIENCE.map((e) => (
          <div key={e.role} className="relative">
            <span className="absolute -left-[25px] top-1 h-2 w-2 rounded-full bg-accent" />
            <p className="text-xs text-text-dim">{e.period}</p>
            <p className="text-sm text-text">
              {e.role} <span className="text-text-dim">| {e.org}</span>
            </p>
            <p className="mt-1 text-xs text-text-dim">{e.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
