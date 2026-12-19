import { Mail } from 'lucide-react'
import { useWindowStore } from '../store/windowStore'
import { useSound } from '../audio/useSound'
import { CONTACT_INFO } from '../data/contact'

export function ContactWindow() {
  const openContact = useWindowStore((s) => s.openContact)
  const playSound = useSound()

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="space-y-2">
        <h3 className="text-xl font-semibold tracking-tight text-text">
          Get in touch
        </h3>
        <p className="max-w-sm text-sm leading-relaxed text-text-dim">
          Available for software engineering roles and select project work.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 pt-2">
        <button
          type="button"
          onClick={() => {
            playSound('windowOpen')
            openContact()
          }}
          className="rounded border border-accent/60 bg-accent/10 px-3.5 py-2 text-xs font-medium text-text transition-colors hover:bg-accent/20 cursor-pointer"
        >
          Open contact card
        </button>

        <a
          href={`mailto:${CONTACT_INFO.email}`}
          onClick={() => playSound('click')}
          className="inline-flex items-center gap-1.5 rounded border border-border px-3.5 py-2 text-xs text-text-dim transition-colors hover:border-border-strong hover:text-text"
        >
          <Mail size={13} />
          <span>{CONTACT_INFO.email}</span>
        </a>
      </div>
    </div>
  )
}
