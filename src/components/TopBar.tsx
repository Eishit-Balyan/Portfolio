import { useState } from 'react'
import { useWindowStore } from '../store/windowStore'
import { useSound } from '../audio/useSound'
import { ContactPopup } from './ContactPopup'

const NAV_ITEMS = [
  { id: 'hero', label: 'home' },
  { id: 'portrait', label: 'about' },
  { id: 'skills', label: 'skills' },
  { id: 'projects', label: 'projects' },
  { id: 'experience', label: 'experience' },
  { id: 'certifications', label: 'certifications' },
  { id: 'labs', label: 'labs' },
  { id: 'contact', label: 'contact' },
]

const THEMES = [
  { id: 'green', label: 'IBM-3270', color: '#58e07f' },
  { id: 'amber', label: 'ZENITH-AMBER', color: '#ffb000' },
  { id: 'cyan', label: 'C64-CYAN', color: '#00f0ff' },
  { id: 'white', label: 'VT220-WHITE', color: '#f0f0f0' },
]

export function TopBar() {
  const reopen = useWindowStore((s) => s.reopen)
  const statuses = useWindowStore((s) => s.statuses)
  const isContactOpen = useWindowStore((s) => s.isContactOpen)
  const toggleContact = useWindowStore((s) => s.toggleContact)
  const [currentTheme, setCurrentTheme] = useState('green')
  const playSound = useSound()

  const handleNavClick = (id: string) => {
    playSound('click')
    reopen(id)
    setTimeout(() => {
      const el = document.getElementById(`window-${id}`)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }, 20)
  }

  const handleThemeChange = (themeId: string, index: number) => {
    playSound('themeSwitch', { themeIndex: index })
    setCurrentTheme(themeId)
    document.documentElement.setAttribute('data-theme', themeId)
  }

  return (
    <header className="sticky top-0 z-40 glass-nav">
      <div className="mx-auto flex max-w-[1440px] w-full items-center justify-between gap-4 px-6 py-3">
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex h-3 w-3 items-center justify-center">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse shadow-[0_0_10px_var(--color-accent)]" />
          </div>
          <span style={{ fontFamily: 'var(--font-display)' }} className="text-sm font-semibold tracking-wide text-text crt-text-glow">
            C:\&gt; joshua_dev
          </span>
        </div>

        <nav className="flex flex-wrap items-center gap-1.5 overflow-x-auto text-xs text-text-dim">
          {NAV_ITEMS.map((item, i) => {
            const isOpen = statuses[item.id] === 'open' || statuses[item.id] === 'maximized'
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => playSound('hover')}
                onClick={() => handleNavClick(item.id)}
                className={
                  isOpen
                    ? 'border border-accent/60 bg-accent/15 px-3 py-1.5 text-accent shadow-[0_0_12px_-2px_var(--color-phosphor-glow)] transition-all duration-100 hover:bg-accent/25 active:scale-95 cursor-pointer'
                    : 'border border-border/40 bg-panel/40 px-3 py-1.5 transition-all duration-100 hover:border-accent/40 hover:text-accent hover:bg-accent/5 active:scale-95 cursor-pointer'
                }
              >
                [{String(i + 1).padStart(2, '0')}] {item.label}
              </button>
            )
          })}
        </nav>

        {/* CRT Phosphor Theme Picker & Contact Button */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-1 border border-border/40 bg-panel/40 px-2 py-1 text-[10px] rounded">
            <span className="text-text-dim mr-1">CRT:</span>
            {THEMES.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onMouseEnter={() => playSound('hover')}
                onClick={() => handleThemeChange(t.id, idx)}
                title={`Switch to ${t.label} Phosphor`}
                className={`h-3 w-3 rounded-full border transition-all duration-75 cursor-pointer active:scale-90 ${currentTheme === t.id
                    ? 'border-text scale-125 shadow-[0_0_8px_currentColor]'
                    : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                style={{ backgroundColor: t.color, color: t.color }}
              />
            ))}
          </div>

          <div className="relative">
            <button
              type="button"
              onMouseEnter={() => playSound('hover')}
              onClick={() => {
                playSound(isContactOpen ? 'windowClose' : 'windowOpen')
                toggleContact()
              }}
              aria-label="Toggle contact details popup"
              aria-expanded={isContactOpen}
              className={`border px-4 py-1.5 text-xs font-medium shadow-[0_0_15px_-3px_var(--color-phosphor-glow)] transition-all duration-100 active:scale-95 cursor-pointer ${
                isContactOpen
                  ? 'border-accent bg-accent/30 text-accent font-bold ring-1 ring-accent'
                  : 'border border-accent bg-accent/15 text-accent hover:bg-accent/30'
              }`}
            >
              [ CONTACT.ME ]
            </button>

            <ContactPopup />
          </div>
        </div>
      </div>
    </header>
  )
}


