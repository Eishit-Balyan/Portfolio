import { CONTACT_INFO } from '../data/contact'

function Corner({ className }: { className: string }) {
  return <span aria-hidden="true" className={`pointer-events-none absolute size-3 border-accent ${className}`} />
}

export function PortraitWindow() {
  return (
    <div className="flex h-full flex-col gap-4">
      <figure className="relative">
        <div className="aspect-[4/3] w-full overflow-hidden border border-border-strong bg-surface-elevated">
          <img
            src="/portrait.jpg"
            alt={`Portrait of ${CONTACT_INFO.name}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <Corner className="-left-1 -top-1 border-l-2 border-t-2" />
        <Corner className="-right-1 -top-1 border-r-2 border-t-2" />
        <Corner className="-bottom-1 -left-1 border-b-2 border-l-2" />
        <Corner className="-bottom-1 -right-1 border-b-2 border-r-2" />
        <figcaption className="mt-2 font-mono text-[10px] text-text-dim">portrait.jpg · 1 of 1</figcaption>
      </figure>

      <dl className="kv">
        <dt>name</dt>
        <dd>{CONTACT_INFO.name}</dd>
        <dt>base</dt>
        <dd>{CONTACT_INFO.location}</dd>
        <dt>now</dt>
        <dd>TryHackMe · SOC Level 1</dd>
        <dt>clubs</dt>
        <dd>IEEE SB · NSS · OSDC</dd>
      </dl>
    </div>
  )
}
