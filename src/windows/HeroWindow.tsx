import { ArrowRight, ExternalLink, Mail } from 'lucide-react'
import { useWindowStore } from '../store/windowStore'
import { useSound } from '../audio/useSound'
import { CONTACT_INFO } from '../data/contact'

export function HeroWindow() {
  const reopen = useWindowStore((s) => s.reopen)
  const openContact = useWindowStore((s) => s.openContact)
  const playSound = useSound()

  const handleViewProjects = () => {
    playSound('click')
    reopen('projects')
    setTimeout(() => {
      const el = document.getElementById('window-projects')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }, 30)
  }

  return (
    <div className="flex h-full flex-col justify-between gap-6">
      <div className="space-y-3">
        <p className="font-mono text-xs text-accent">Software Developer</p>
        <h1 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl">
          Joshua
        </h1>
        <p className="max-w-md text-sm leading-relaxed text-text-dim">
          Frontend and full-stack developer working with TypeScript and React,
          alongside hands-on cybersecurity lab practice.
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleViewProjects}
            className="inline-flex items-center gap-1.5 rounded border border-accent/60 bg-accent/10 px-3.5 py-2 text-xs font-medium text-text transition-colors hover:bg-accent/20 cursor-pointer"
          >
            <span>View projects</span>
            <ArrowRight size={13} className="text-accent" />
          </button>

          <button
            type="button"
            onClick={() => {
              playSound('windowOpen')
              openContact()
            }}
            className="rounded border border-border bg-surface-elevated/60 px-3.5 py-2 text-xs font-medium text-text-dim transition-colors hover:border-border-strong hover:text-text cursor-pointer"
          >
            Get in touch
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs text-text-dim">
          <a
            href={CONTACT_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSound('click')}
            className="inline-flex items-center gap-1 hover:text-text transition-colors"
          >
            <span>GitHub</span>
            <ExternalLink size={11} />
          </a>
          <span className="text-border-strong">·</span>
          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSound('click')}
            className="inline-flex items-center gap-1 hover:text-text transition-colors"
          >
            <span>LinkedIn</span>
            <ExternalLink size={11} />
          </a>
          <span className="text-border-strong">·</span>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            onClick={() => playSound('click')}
            className="inline-flex items-center gap-1 hover:text-text transition-colors"
          >
            <Mail size={11} />
            <span>Email</span>
          </a>
        </div>
      </div>
    </div>
  )
}
