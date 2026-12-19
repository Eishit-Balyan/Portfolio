import { ExternalLink } from 'lucide-react'
import { CERTIFICATIONS } from '../data/certifications'

export function CertificationsWindow() {
  return (
    <div className="flex h-full flex-col gap-2.5">
      {CERTIFICATIONS.map((cert) => {
        const hasLink = Boolean(cert.link && cert.link !== '#')
        const content = (
          <>
            <div className="min-w-0">
              <p className="text-sm font-medium text-text truncate">{cert.name}</p>
              <p className="mt-0.5 text-xs text-text-dim">
                {cert.issuer} · <span className="font-mono">{cert.year}</span>
              </p>
            </div>
            {hasLink && <ExternalLink size={14} className="shrink-0 text-text-dim" />}
          </>
        )

        if (hasLink) {
          return (
            <a
              key={cert.name}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded border border-border bg-surface-elevated/30 px-3.5 py-2.5 transition-colors hover:border-accent/50"
            >
              {content}
            </a>
          )
        }

        return (
          <div
            key={cert.name}
            className="flex items-center justify-between gap-3 rounded border border-border bg-surface-elevated/30 px-3.5 py-2.5"
          >
            {content}
          </div>
        )
      })}
    </div>
  )
}
