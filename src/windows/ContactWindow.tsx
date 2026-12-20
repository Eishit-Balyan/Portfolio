import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { CONTACT_INFO } from '../data/contact'
import { useSound } from '../audio/useSound'

const field =
  'w-full border border-border-strong bg-bg px-2.5 py-1.5 font-mono text-xs text-text placeholder:text-text-dim/60 focus:border-accent focus:outline-none'

/** A working mail composer: it builds a mailto: link, nothing is sent to a server. */
export function ContactWindow() {
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const playSound = useSound()

  const href = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    subject.trim() || 'Hello from your portfolio',
  )}&body=${encodeURIComponent(message)}`

  const copy = () => {
    playSound('click')
    if (navigator.clipboard?.writeText) void navigator.clipboard.writeText(CONTACT_INFO.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="grid grid-cols-[62px_1fr] items-center gap-x-3 gap-y-2 font-mono text-xs">
        <span className="text-accent">to</span>
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 truncate text-text select-all">{CONTACT_INFO.email}</span>
          <button
            type="button"
            onClick={copy}
            aria-label="Copy email address"
            className="flex shrink-0 cursor-pointer items-center gap-1 text-text-dim transition-colors hover:text-text"
          >
            {copied ? <Check size={12} className="text-accent" /> : <Copy size={12} />}
            {copied ? 'copied' : 'copy'}
          </button>
        </div>

        <label htmlFor="contact-subject" className="text-accent">
          subject
        </label>
        <input
          id="contact-subject"
          className={field}
          value={subject}
          maxLength={120}
          placeholder="hello"
          onChange={(e) => setSubject(e.target.value)}
        />

        <label htmlFor="contact-message" className="self-start pt-1.5 text-accent">
          message
        </label>
        <textarea
          id="contact-message"
          className={`${field} resize-none`}
          rows={6}
          maxLength={1200}
          value={message}
          placeholder="write something…"
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <a className="btn btn-primary" href={href} onClick={() => playSound('click')}>
          open in mail app
        </a>
        <a className="link font-mono text-xs" href={CONTACT_INFO.github} target="_blank" rel="noopener noreferrer">
          github
        </a>
        <a className="link font-mono text-xs" href={CONTACT_INFO.linkedin} target="_blank" rel="noopener noreferrer">
          linkedin
        </a>
      </div>

      <p className="mt-auto flex items-center gap-2 border-t border-dashed border-border-strong pt-2.5 font-mono text-[11px] text-text-dim">
        <span aria-hidden="true" className="size-1.5 bg-accent" />
        {CONTACT_INFO.status} · {CONTACT_INFO.location}
      </p>
    </div>
  )
}
