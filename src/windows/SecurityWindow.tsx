import { LEARNING_PATHS } from '../data/certifications'
import { SECURITY_COVERED, SECURITY_TOOLBOX } from '../data/skills'

/**
 * Only what is true: the EduLinkUp internship topics from the resume and the
 * TryHackMe paths that are still in progress. No made-up lab write-ups.
 */
export function SecurityWindow() {
  return (
    <div className="flex flex-col gap-5">
      <p className="font-mono text-[11px] leading-relaxed text-text-dim">
        <span className="text-accent">$</span> cat security.log
        <br />
        scope: lab and controlled environments only. no live targets.
      </p>

      <section className="flex flex-col gap-2">
        <h3 className="section-label">internship · 45 days · 2024</h3>
        <ul className="flex flex-col gap-1 font-mono text-xs">
          {SECURITY_COVERED.map((c) => (
            <li key={c} className="flex gap-2.5">
              <span className="text-accent" aria-hidden="true">
                [ ok ]
              </span>
              <span className="text-text">{c}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-2">
        <h3 className="section-label">toolbox</h3>
        <div className="flex flex-wrap gap-1.5">
          {SECURITY_TOOLBOX.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-2">
        <h3 className="section-label">studying now</h3>
        <ul className="flex flex-col gap-1 font-mono text-xs">
          {LEARNING_PATHS.map((l) => (
            <li key={l.name} className="flex gap-2.5">
              <span className="text-warn" aria-hidden="true">
                [ .. ]
              </span>
              <span className="text-text">{l.name}</span>
              <span className="text-text-dim">{l.platform}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
