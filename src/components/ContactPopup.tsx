import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, Copy, Check, ExternalLink, X, Send } from 'lucide-react'
import { useWindowStore } from '../store/windowStore'
import { useSound } from '../audio/useSound'
import { CONTACT_INFO } from '../data/contact'

export function ContactPopup() {
  const isOpen = useWindowStore((s) => s.isContactOpen)
  const close = useWindowStore((s) => s.closeContact)
  const playSound = useSound()

  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)

  // Close on Escape key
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
          {/* Backdrop (clicks outside to close) */}
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]"
            onClick={() => {
              playSound('windowClose')
              close()
            }}
          />

          {/* Pop-up Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -6, transition: { duration: 0.1 } }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-full mt-2 z-50 w-[350px] sm:w-[390px] max-w-[calc(100vw-24px)] rounded-sm border border-accent/60 bg-bg/95 p-4 font-mono text-xs shadow-[0_0_35px_var(--color-phosphor-glow)] backdrop-blur-md glass-panel"
          >
            {/* Window Titlebar */}
            <div className="flex items-center justify-between border-b border-accent/25 pb-2.5 mb-3">
              <span className="flex items-center gap-2 text-accent crt-text-glow font-bold">
                <span className="h-2 w-2 rounded-full bg-accent animate-pulse shadow-[0_0_8px_var(--color-accent)]" />
                C:\&gt; COMMS_LINK [ESTABLISHED]
              </span>
              <button
                type="button"
                onClick={() => {
                  playSound('windowClose')
                  close()
                }}
                aria-label="Close contact popup"
                className="flex h-5 w-5 items-center justify-center rounded-xs border border-border/80 text-text-dim transition-all duration-75 hover:border-red-400 hover:text-red-400 hover:bg-red-400/15 active:scale-90 cursor-pointer"
              >
                <X size={12} strokeWidth={2.5} />
              </button>
            </div>

            {/* Availability Status */}
            <div className="mb-3 rounded-xs border border-accent/30 bg-accent/10 px-2.5 py-1.5 text-[11px] text-accent flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-semibold crt-text-glow">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-ping" />
                STATUS: AVAILABLE
              </span>
              <span className="text-text-dim text-[10px]">{CONTACT_INFO.location}</span>
            </div>

            {/* Email Section */}
            <div className="mb-3 rounded-xs border border-border/60 bg-panel/50 p-2.5 transition-all hover:border-accent/40">
              <div className="flex items-center justify-between text-[10px] text-text-dim mb-1">
                <span className="flex items-center gap-1.5 text-accent font-semibold">
                  <Mail size={12} />
                  EMAIL ADDRESS
                </span>
                <span className="text-[10px] text-text-dim">DIRECT INBOX</span>
              </div>
              <p className="text-text font-medium text-xs truncate py-0.5 select-all">
                {CONTACT_INFO.email}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <a
                  href={`mailto:${CONTACT_INFO.email}?subject=Project%20Inquiry%20via%20Portfolio`}
                  onClick={() => playSound('click')}
                  onMouseEnter={() => playSound('hover')}
                  className="flex-1 flex items-center justify-center gap-1.5 border border-accent bg-accent/15 py-1 text-[11px] text-accent transition-all duration-75 hover:bg-accent/30 active:scale-95 shadow-[0_0_8px_var(--color-phosphor-glow)]"
                >
                  <Send size={11} />
                  [ WRITE EMAIL ]
                </a>
                <button
                  type="button"
                  onClick={() => copyToClipboard(CONTACT_INFO.email, 'email')}
                  onMouseEnter={() => playSound('hover')}
                  className="flex items-center gap-1 border border-border/80 bg-panel/60 px-2.5 py-1 text-[11px] text-text-dim transition-all duration-75 hover:border-accent/40 hover:text-text active:scale-95 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={11} className="text-accent" />
                      <span className="text-accent font-bold">COPIED!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={11} />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Phone Section */}
            <div className="mb-3 rounded-xs border border-border/60 bg-panel/50 p-2.5 transition-all hover:border-accent/40">
              <div className="flex items-center justify-between text-[10px] text-text-dim mb-1">
                <span className="flex items-center gap-1.5 text-accent font-semibold">
                  <Phone size={12} />
                  PHONE / DIRECT LINE
                </span>
                <span className="text-[10px] text-text-dim">VOICE & SMS</span>
              </div>
              <p className="text-text font-medium text-xs truncate py-0.5 select-all">
                {CONTACT_INFO.phone}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/[^+\d]/g, '')}`}
                  onClick={() => playSound('click')}
                  onMouseEnter={() => playSound('hover')}
                  className="flex-1 flex items-center justify-center gap-1.5 border border-border/80 bg-panel/60 py-1 text-[11px] text-text-dim transition-all duration-75 hover:border-accent hover:text-accent hover:bg-accent/10 active:scale-95"
                >
                  <Phone size={11} />
                  [ CALL / SMS ]
                </a>
                <button
                  type="button"
                  onClick={() => copyToClipboard(CONTACT_INFO.phone, 'phone')}
                  onMouseEnter={() => playSound('hover')}
                  className="flex items-center gap-1 border border-border/80 bg-panel/60 px-2.5 py-1 text-[11px] text-text-dim transition-all duration-75 hover:border-accent/40 hover:text-text active:scale-95 cursor-pointer"
                >
                  {copiedPhone ? (
                    <>
                      <Check size={11} className="text-accent" />
                      <span className="text-accent font-bold">COPIED!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={11} />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* External Links Footer */}
            <div className="flex items-center justify-between border-t border-accent/20 pt-2 text-[10px] text-text-dim">
              <span className="text-text-dim">PROFILES:</span>
              <div className="flex items-center gap-2">
                <a
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound('click')}
                  onMouseEnter={() => playSound('hover')}
                  className="flex items-center gap-1 hover:text-accent transition-colors"
                >
                  [ LINKEDIN <ExternalLink size={9} /> ]
                </a>
                <a
                  href={CONTACT_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound('click')}
                  onMouseEnter={() => playSound('hover')}
                  className="flex items-center gap-1 hover:text-accent transition-colors"
                >
                  [ GITHUB <ExternalLink size={9} /> ]
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
