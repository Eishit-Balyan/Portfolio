import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Mail, Phone, Copy, Check, ExternalLink, X, Send } from 'lucide-react'
import { useWindowStore } from '../store/windowStore'
import { useSound } from '../audio/useSound'
import { CONTACT_INFO } from '../data/contact'

export function ContactPopup() {
  const isOpen = useWindowStore((s) => s.isContactOpen)
  const close = useWindowStore((s) => s.closeContact)
  const playSound = useSound()
  const prefersReducedMotion = useReducedMotion()

  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        playSound('windowClose')
        close()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, close, playSound])

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    playSound('click')
    if (navigator?.clipboard?.writeText) {
      void navigator.clipboard.writeText(text)
    }
    if (type === 'email') {
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } else {
      setCopiedPhone(true)
      setTimeout(() => setCopiedPhone(false), 2000)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs"
            onClick={() => {
              playSound('windowClose')
              close()
            }}
          />

          <motion.div
            role="dialog"
            aria-label="Contact details"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: -4, transition: { duration: 0.1 } }
            }
            transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-full mt-2 z-50 w-[330px] sm:w-[370px] max-w-[calc(100vw-24px)] window-surface p-4 text-xs"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border pb-2.5 mb-3">
              <div>
                <p className="text-sm font-medium text-text">{CONTACT_INFO.name}</p>
                <p className="text-[11px] text-text-dim">{CONTACT_INFO.title}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  playSound('windowClose')
                  close()
                }}
                aria-label="Close contact dialog"
                className="flex h-6 w-6 items-center justify-center rounded border border-transparent text-text-dim transition-colors hover:bg-white/5 hover:text-text cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            {/* Availability */}
            <div className="mb-3 flex items-center justify-between rounded border border-border bg-surface-elevated/60 px-3 py-1.5 font-mono text-[11px]">
              <span className="flex items-center gap-2 text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Available
              </span>
              <span className="text-text-dim">{CONTACT_INFO.location}</span>
            </div>

            {/* Email */}
            <div className="mb-3 rounded border border-border bg-surface-elevated/40 p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-text-dim mb-1">
                <Mail size={12} className="text-accent" />
                <span>Email</span>
              </div>
              <p className="font-mono text-xs text-text truncate select-all mb-2.5">
                {CONTACT_INFO.email}
              </p>
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${CONTACT_INFO.email}?subject=Inquiry%20via%20Portfolio`}
                  onClick={() => playSound('click')}
                  className="flex-1 flex items-center justify-center gap-1.5 rounded border border-accent/60 bg-accent/10 py-1.5 text-xs font-medium text-text transition-colors hover:bg-accent/20"
                >
                  <Send size={12} className="text-accent" />
                  Write email
                </a>
                <button
                  type="button"
                  onClick={() => copyToClipboard(CONTACT_INFO.email, 'email')}
                  className="flex items-center gap-1 rounded border border-border bg-surface px-2.5 py-1.5 font-mono text-[11px] text-text-dim transition-colors hover:border-border-strong hover:text-text cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={12} className="text-accent" />
                      <span className="text-accent">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Phone */}
            <div className="mb-3 rounded border border-border bg-surface-elevated/40 p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-text-dim mb-1">
                <Phone size={12} className="text-accent" />
                <span>Phone</span>
              </div>
              <p className="font-mono text-xs text-text truncate select-all mb-2.5">
                {CONTACT_INFO.phone}
              </p>
              <div className="flex items-center gap-2">
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/[^+\d]/g, '')}`}
                  onClick={() => playSound('click')}
                  className="flex-1 flex items-center justify-center gap-1.5 rounded border border-border bg-surface py-1.5 text-xs font-medium text-text-dim transition-colors hover:border-border-strong hover:text-text"
                >
                  <Phone size={12} />
                  Call
                </a>
                <button
                  type="button"
                  onClick={() => copyToClipboard(CONTACT_INFO.phone, 'phone')}
                  className="flex items-center gap-1 rounded border border-border bg-surface px-2.5 py-1.5 font-mono text-[11px] text-text-dim transition-colors hover:border-border-strong hover:text-text cursor-pointer"
                >
                  {copiedPhone ? (
                    <>
                      <Check size={12} className="text-accent" />
                      <span className="text-accent">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Links */}
            <div className="flex items-center justify-between border-t border-border pt-2.5 font-mono text-[11px] text-text-dim">
              <span>Profiles</span>
              <div className="flex items-center gap-3">
                <a
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound('click')}
                  className="flex items-center gap-1 hover:text-text transition-colors"
                >
                  LinkedIn <ExternalLink size={11} />
                </a>
                <a
                  href={CONTACT_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound('click')}
                  className="flex items-center gap-1 hover:text-text transition-colors"
                >
                  GitHub <ExternalLink size={11} />
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
