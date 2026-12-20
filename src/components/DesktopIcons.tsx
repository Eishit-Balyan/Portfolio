import type { ReactNode } from 'react'
import { CONTACT_INFO } from '../data/contact'
import { openWindow } from '../lib/navigate'
import { useSound } from '../audio/useSound'
import { Pixels } from './Pixels'
import { DOC_ICON, TERMINAL_ICON } from '../data/pixelArt'

function Tile({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <span className="desk-icon-tile">{children}</span>
      <span className="desk-icon-label">{label}</span>
    </>
  )
}

/** Shortcuts along the top of the desktop. Each one does a real thing. */
export function DesktopIcons() {
  const playSound = useSound()

  return (
    <nav aria-label="Shortcuts" className="flex flex-wrap items-start gap-x-1 gap-y-2">
      <a
        className="desk-icon"
        href={CONTACT_INFO.resume}
        download="Eishit_Balyan_Resume.pdf"
        onClick={() => playSound('click')}
      >
        <Tile label="resume.pdf">
          <Pixels rows={DOC_ICON} className="h-7 w-auto" />
        </Tile>
      </a>
      <button
        type="button"
        className="desk-icon"
        onClick={() => {
          playSound('windowOpen')
          openWindow('terminal')
        }}
      >
        <Tile label="terminal.exe">
          <Pixels rows={TERMINAL_ICON} className="h-6 w-auto" />
        </Tile>
      </button>
      <a
        className="desk-icon"
        href={CONTACT_INFO.github}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => playSound('click')}
      >
        <Tile label="github">
          <span className="font-display text-[26px] leading-none">git</span>
        </Tile>
      </a>
      <a
        className="desk-icon"
        href={CONTACT_INFO.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => playSound('click')}
      >
        <Tile label="linkedin">
          <span className="font-display text-[28px] leading-none">in</span>
        </Tile>
      </a>
    </nav>
  )
}
