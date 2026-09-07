import { ExternalLink } from 'lucide-react'
import { CERTIFICATIONS } from '../data/certifications'

export function CertificationsWindow() {
  return (
    <div className="flex h-full flex-col gap-3">
      <p className="text-xs text-accent">// certifications</p>

      {CERTIFICATIONS.map((c) => (
        <a
          key={c.name}
          href={c.link}
          className="flex items-center justify-between border border-border px-3 py-2.5 transition-colors hover:border-accent"
        >
          <div>
            <p className="text-sm text-text">{c.name}</p>
            <p className="text-xs text-text-dim">
              {c.issuer} · {c.year}
            </p>
          </div>
          <ExternalLink size={14} className="text-text-dim" />
        </a>
      ))}
    </div>
  )
}
