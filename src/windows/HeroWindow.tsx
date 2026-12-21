import { ArrowRight, Download } from 'lucide-react'
import { CONTACT_INFO } from '../data/contact'
import { RESUME_SKILLS } from '../data/skills'
import { openWindow } from '../lib/navigate'
import { useSound } from '../audio/useSound'
import { Pixels } from '../components/Pixels'
import { EB_MARK } from '../data/pixelArt'
import StarBorder from '../components/StarBorder'

const SWATCHES = ['bg-surface-elevated', 'bg-border-strong', 'bg-text-dim', 'bg-accent-dim', 'bg-accent', 'bg-text']

export function HeroWindow() {
  const playSound = useSound()
  const langs = RESUME_SKILLS[0].items.map((l) => (l === 'JavaScript' ? 'JS' : l)).join(' · ')

  return (
    <div className="flex h-full flex-col gap-5">
      <p className="font-mono text-xs text-text-dim">
        <span className="text-accent">guest@eishit-os</span>:~$ whoami
      </p>

      <h1 className="font-display text-[60px] leading-[0.86] text-text sm:text-[88px]">
        Eishit
        <br />
        Balyan
        <span className="cursor-block" aria-hidden="true" />
      </h1>

      <p className="max-w-md text-[15px] leading-relaxed text-text-dim">
        B.Tech CSE student at JIIT Noida, learning offensive and defensive security the slow way: in
        labs, on purpose. I also build Android apps and the odd browser tool.
      </p>

      <div className="flex items-start gap-4 border-y border-dashed border-border-strong py-3.5">
        <Pixels rows={EB_MARK} className="mt-0.5 hidden h-[52px] w-auto shrink-0 text-accent sm:block" />
        <dl className="kv min-w-0 flex-1">
          <dt>study</dt>
          <dd>B.Tech CSE · JIIT Noida · class of 2028</dd>
          <dt>focus</dt>
          <dd>cybersecurity, android</dd>
          <dt>langs</dt>
          <dd>{langs}</dd>
          <dt>status</dt>
          <dd className="flex items-center gap-2">
            <span aria-hidden="true" className="size-1.5 bg-accent" />
            {CONTACT_INFO.status}
          </dd>
        </dl>
      </div>
      <div className="-mt-3 flex gap-1" aria-hidden="true">
        {SWATCHES.map((c) => (
          <span key={c} className={`h-2 w-5 border border-black/40 ${c}`} />
        ))}
      </div>

      <div className="mt-auto flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              playSound('click')
              openWindow('projects')
            }}
          >
            view projects <ArrowRight size={13} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => {
              playSound('windowOpen')
              openWindow('terminal')
            }}
          >
            open terminal
          </button>
        </div>
        <div className="flex justify-center">
          <StarBorder
            className="hero-resume-download w-full max-w-[270px]"
            href={CONTACT_INFO.resume}
            download="Eishit_Balyan_Resume.pdf"
            aria-label="Download Eishit Balyan résumé PDF"
            onClick={() => playSound('click')}
            color="#d9f99d"
            trailColor="#f4f8ec"
            duration={4}
            direction="clockwise"
            stars={2}
            trailLength={0.3}
            thickness={1}
            radius={12}
            glow={0.7}
            hover="lap"
            sparkle={false}
            clickPulse
            theme="dark"
          >
            <Download size={15} aria-hidden="true" />
            Download résumé
            <ArrowRight size={14} aria-hidden="true" />
          </StarBorder>
        </div>
      </div>
    </div>
  )
}
