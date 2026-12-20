import { EXPERIENCE, type HistoryEntry } from '../data/experience'

const KIND: Record<HistoryEntry['kind'], string> = {
  work: 'work',
  volunteer: 'clubs',
  education: 'edu',
}

/** Reads like a git log: a rail down the left, newest entry first. */
export function ExperienceWindow() {
  return (
    <ol className="flex flex-col">
      {EXPERIENCE.map((e, i) => {
        const last = i === EXPERIENCE.length - 1
        return (
          <li key={e.id} className="grid grid-cols-[14px_1fr] gap-x-3">
            <div className="flex flex-col items-center">
              <span
                aria-hidden="true"
                className={`mt-1.5 size-2.5 shrink-0 border ${
                  e.kind === 'work' ? 'border-accent bg-accent' : 'border-text-dim bg-surface'
                }`}
              />
              {!last && <span aria-hidden="true" className="w-px flex-1 border-l border-dashed border-border-strong" />}
            </div>

            <div className={last ? '' : 'pb-5'}>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="font-mono text-[11px] text-text-dim">{e.period}</span>
                <span className="tag">{KIND[e.kind]}</span>
              </div>
              <h3 className="mt-1 text-sm font-medium leading-snug text-text">{e.title}</h3>
              <p className="text-xs text-text-dim">
                {e.org} <span className="text-border-strong">/</span> {e.place}
              </p>
              <ul className="mt-2 flex flex-col gap-1.5 text-xs leading-relaxed text-text-dim">
                {e.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span aria-hidden="true" className="select-none font-mono text-accent">
                      -
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
