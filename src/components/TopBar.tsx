import { useState } from 'react'
import { ArrowUpRight, BookOpen, Menu, RotateCcw, X } from 'lucide-react'
import { useWindowStore } from '../store/windowStore'
import { useSound } from '../audio/useSound'
import { openWindow } from '../lib/navigate'
import { CONTACT_INFO } from '../data/contact'
import { ContactPopup } from './ContactPopup'
import { Pixels } from './Pixels'
import { EB_MARK } from '../data/pixelArt'
import { ThemeSwitch } from './ThemeSwitch'

const NAV_ITEMS = [
  { id: 'hero', label: 'overview' },
  { id: 'portrait', label: 'about' },
  { id: 'skills', label: 'stack' },
  { id: 'projects', label: 'projects' },
  { id: 'experience', label: 'history' },
  { id: 'security', label: 'security' },
  { id: 'certifications', label: 'credentials' },
  { id: 'terminal', label: 'terminal' },
]
const WRITEUPS_URL = '/docs/'

export function TopBar() {
  const resetAll = useWindowStore((s) => s.resetAll)
  const statuses = useWindowStore((s) => s.statuses)
  const isContactOpen = useWindowStore((s) => s.isContactOpen)
  const toggleContact = useWindowStore((s) => s.toggleContact)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const playSound = useSound()
  const hasHiddenWindows = Object.values(statuses).some((s) => s === 'closed' || s === 'minimized')

  const handleNavClick = (id: string) => {
    playSound('click')
    openWindow(id)
    setMobileMenuOpen(false)
  }

  const navBtn = (id: string, label: string) => {
    const isOpen = statuses[id] === 'open' || statuses[id] === 'maximized'
    return (
      <button
        key={id}
        type="button"
        onMouseEnter={() => playSound('hover')}
        onClick={() => handleNavClick(id)}
        className={`cursor-pointer px-2 py-1 font-mono text-xs transition-colors duration-100 focus-visible:outline focus-visible:outline-1 focus-visible:outline-dashed focus-visible:outline-accent ${
          isOpen ? 'text-text hover:bg-accent hover:text-[var(--accent-ink)]' : 'text-text-dim/60 line-through decoration-border-strong hover:bg-accent hover:text-[var(--accent-ink)] hover:no-underline'
        }`}
      >
        {label}
      </button>
    )
  }

  return (
    <header className="sticky top-0 z-40 nav-surface border-b border-border-strong">
      <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4 px-4 py-2 sm:px-6">
        <div className="flex shrink-0 items-center gap-2.5">
          <Pixels rows={EB_MARK} className="h-[14px] w-auto text-accent" title={CONTACT_INFO.name} />
          <span className="font-mono text-xs text-text">eishit-os</span>
        </div>
        <nav aria-label="Primary navigation" className="hidden items-center md:flex">
          {NAV_ITEMS.map((i) => navBtn(i.id, i.label))}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <ThemeSwitch />
          {hasHiddenWindows && (
            <button type="button" onClick={() => { playSound('restore'); resetAll() }} title="Restore all windows" aria-label="Restore all windows" className="btn hidden !px-2 !py-1.5 sm:inline-flex">
              <RotateCcw size={12} aria-hidden="true" /> reset
            </button>
          )}
          <a href={WRITEUPS_URL} className="writeups-launcher" aria-label="Read My Writeups & Docs" onClick={() => playSound('windowOpen')}>
            <span className="writeups-launcher__icon" aria-hidden="true"><BookOpen size={18} strokeWidth={1.8} /></span>
            <span className="writeups-launcher__copy">
              <span className="writeups-launcher__title">Read My Writeups &amp; Docs</span>
              <span className="writeups-launcher__subtitle">Technical Notes <i>·</i> Project Docs <i>·</i> Manuals</span>
            </span>
            <span className="writeups-launcher__arrow" aria-hidden="true"><ArrowUpRight size={17} strokeWidth={2} /></span>
          </a>
          <div className="relative">
            <button type="button" onMouseEnter={() => playSound('hover')} onClick={() => { playSound(isContactOpen ? 'windowClose' : 'windowOpen'); toggleContact() }} aria-label="Toggle contact details" aria-expanded={isContactOpen} className="btn btn-primary !py-1.5">
              contact
            </button>
            <ContactPopup />
          </div>
          <button type="button" onClick={() => setMobileMenuOpen((v) => !v)} aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobileMenuOpen} className="btn !p-1.5 md:hidden">
            {mobileMenuOpen ? <X size={14} /> : <Menu size={14} />}
          </button>
        </div>
      </div>
      {mobileMenuOpen && (
        <nav aria-label="Mobile navigation" className="flex flex-wrap gap-x-1 gap-y-1 border-t border-dashed border-border-strong bg-surface px-4 py-3 md:hidden">
          {NAV_ITEMS.map((i) => navBtn(i.id, i.label))}
          <a href={WRITEUPS_URL} className="writeups-mobile-link">Read My Writeups &amp; Docs <ArrowUpRight size={12} /></a>
          {hasHiddenWindows && (
            <button type="button" onClick={() => { resetAll(); setMobileMenuOpen(false) }} className="cursor-pointer px-2 py-1 font-mono text-xs text-accent">reset windows</button>
          )}
        </nav>
      )}
    </header>
  )
}
