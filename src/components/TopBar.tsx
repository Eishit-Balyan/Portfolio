import { useState } from 'react'
import { Menu, RotateCcw, X } from 'lucide-react'
import { useWindowStore } from '../store/windowStore'
import { useSound } from '../audio/useSound'
import { ContactPopup } from './ContactPopup'

const NAV_ITEMS = [
  { id: 'hero', label: 'Overview' },
  { id: 'portrait', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'labs', label: 'Labs' },
]

export function TopBar() {
  const reopen = useWindowStore((s) => s.reopen)
  const resetAll = useWindowStore((s) => s.resetAll)
  const statuses = useWindowStore((s) => s.statuses)
  const isContactOpen = useWindowStore((s) => s.isContactOpen)
  const toggleContact = useWindowStore((s) => s.toggleContact)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const playSound = useSound()

  const hasHiddenWindows = Object.values(statuses).some(
    (s) => s === 'closed' || s === 'minimized',
  )

  const handleNavClick = (id: string) => {
    playSound('click')
    reopen(id)
    setMobileMenuOpen(false)
    setTimeout(() => {
      const el = document.getElementById(`window-${id}`)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }, 30)
  }

  return (
    <header className="sticky top-0 z-40 nav-surface">
      <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Brand */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span className="text-sm font-semibold tracking-tight text-text">
            Joshua
          </span>
          <span className="hidden sm:inline font-mono text-[11px] text-text-dim">
            / dev
          </span>
        </div>

        {/* Desktop & Tablet Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex flex-wrap items-center gap-1 text-xs"
        >
          {NAV_ITEMS.map((item) => {
            const isOpen =
              statuses[item.id] === 'open' || statuses[item.id] === 'maximized'
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => playSound('hover')}
                onClick={() => handleNavClick(item.id)}
                className={`rounded px-2.5 py-1.5 transition-colors duration-100 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
                  isOpen
                    ? 'bg-surface-elevated text-text border border-border-strong'
                    : 'text-text-dim border border-transparent hover:text-text hover:bg-surface/60'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {hasHiddenWindows && (
            <button
              type="button"
              onClick={() => {
                playSound('restore')
                resetAll()
              }}
              title="Restore all windows"
              aria-label="Restore all windows"
              className="hidden sm:flex items-center gap-1.5 rounded border border-border px-2.5 py-1.5 text-xs text-text-dim transition-colors hover:border-border-strong hover:text-text cursor-pointer"
            >
              <RotateCcw size={12} />
              <span>Reset</span>
            </button>
          )}

          <div className="relative">
            <button
              type="button"
              onMouseEnter={() => playSound('hover')}
              onClick={() => {
                playSound(isContactOpen ? 'windowClose' : 'windowOpen')
                toggleContact()
              }}
              aria-label="Toggle contact details"
              aria-expanded={isContactOpen}
              className={`rounded border px-3 py-1.5 text-xs font-medium transition-colors duration-100 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
                isContactOpen
                  ? 'border-accent bg-accent/15 text-text'
                  : 'border-accent/60 bg-accent/10 text-text hover:bg-accent/20'
              }`}
            >
              Contact
            </button>

            <ContactPopup />
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex md:hidden h-8 w-8 items-center justify-center rounded border border-border bg-surface text-text-dim hover:text-text cursor-pointer"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-border bg-surface px-4 py-3 flex flex-wrap gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isOpen =
              statuses[item.id] === 'open' || statuses[item.id] === 'maximized'
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`rounded px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                  isOpen
                    ? 'bg-surface-elevated text-text border border-border-strong'
                    : 'text-text-dim border border-border/60 hover:text-text'
                }`}
              >
                {item.label}
              </button>
            )
          })}
          {hasHiddenWindows && (
            <button
              type="button"
              onClick={() => {
                resetAll()
                setMobileMenuOpen(false)
              }}
              className="flex items-center gap-1 rounded border border-border px-3 py-1.5 text-xs text-text-dim hover:text-text cursor-pointer"
            >
              <RotateCcw size={12} />
              <span>Reset windows</span>
            </button>
          )}
        </nav>
      )}
    </header>
  )
}
