import { EXPERIENCE } from '../data/experience'

export function ExperienceWindow() {
  return (
    <div className="flex h-full flex-col gap-5 border-l border-border pl-4">
      {EXPERIENCE.map((item) => (
        <div key={`${item.role}-${item.period}`} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-accent"
          />
          <p className="font-mono text-[11px] text-text-dim">{item.period}</p>
          <p className="mt-0.5 text-sm font-medium text-text">
            {item.role} <span className="font-normal text-text-dim">· {item.org}</span>
          </p>
          <p className="mt-1 text-xs leading-relaxed text-text-dim">{item.description}</p>
        </div>
      ))}
    </div>
  )
}
