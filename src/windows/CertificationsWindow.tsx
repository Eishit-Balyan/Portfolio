import { ExternalLink } from 'lucide-react'
import { ACHIEVEMENTS, CERTIFICATIONS, LEARNING_PATHS } from '../data/certifications'

export function CertificationsWindow() {
  return (
    <div className="flex flex-col gap-5">
      <section className="flex flex-col gap-2.5">
        <h3 className="section-label">certificates</h3>
        {CERTIFICATIONS.map((c) => (
          <div key={c.name} className="flex items-baseline justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-medium text-text">
                {c.link ? (
                  <a className="link inline-flex items-center gap-1.5" href={c.link} target="_blank" rel="noopener noreferrer">
                    {c.name} <ExternalLink size={11} aria-hidden="true" />
                  </a>
                ) : (
                  c.name
                )}
              </p>
              <p className="text-xs text-text-dim">{c.issuer}</p>
            </div>
            <span className="font-mono text-xs text-text-dim">{c.year}</span>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-2">
        <h3 className="section-label">in progress</h3>
        <ul className="flex flex-col gap-1.5 font-mono text-xs">
          {LEARNING_PATHS.map((l) => (
            <li key={l.name} className="flex items-baseline gap-2.5">
              <span className="text-warn" aria-hidden="true">
                [ .. ]
              </span>
              <span className="text-text">{l.name}</span>
              <span className="text-text-dim">
                {l.platform} · {l.status}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-2">
        <h3 className="section-label">achievements</h3>
        <ul className="flex flex-col gap-2 text-xs leading-relaxed text-text-dim">
          {ACHIEVEMENTS.map((a) => (
            <li key={a.text} className="flex gap-2.5">
              <span aria-hidden="true" className="select-none font-mono text-accent">
                &gt;
              </span>
              <span>{a.text}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
