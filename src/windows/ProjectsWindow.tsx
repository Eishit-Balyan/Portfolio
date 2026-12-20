import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import { useSound } from '../audio/useSound'

/** A tiny file-explorer: pick a project on the left, read its README on the right. */
export function ProjectsWindow() {
  const [selected, setSelected] = useState(PROJECTS[0].id)
  const playSound = useSound()
  const project = PROJECTS.find((p) => p.id === selected) ?? PROJECTS[0]

  return (
    <div className="grid h-full gap-4 md:grid-cols-[190px_1fr]">
      <ul aria-label="Projects" className="flex flex-col gap-1 md:border-r md:border-dashed md:border-border-strong md:pr-3">
        {PROJECTS.map((p) => {
          const on = p.id === selected
          return (
            <li key={p.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => {
                  playSound('click')
                  setSelected(p.id)
                }}
                className={`w-full cursor-pointer border-l-2 px-2.5 py-2 text-left transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-dashed focus-visible:outline-accent ${
                  on
                    ? 'border-accent bg-accent/10 text-text'
                    : 'border-transparent text-text-dim hover:bg-surface-elevated hover:text-text'
                }`}
              >
                <span className="block font-mono text-xs">{on ? '▸' : '▹'} {p.id}/</span>
                <span className="mt-0.5 block pl-3.5 text-[11px] text-text-dim">{p.tagline}</span>
              </button>
            </li>
          )
        })}
      </ul>

      <article key={project.id} className="min-w-0">
        <p className="font-mono text-[10px] text-text-dim">{project.id}/README.md</p>
        <h3 className="mt-1 text-lg font-semibold leading-snug text-text">{project.name}</h3>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>

        <ul className="mt-4 flex flex-col gap-2 text-[13px] leading-relaxed text-text-dim">
          {project.points.map((pt) => (
            <li key={pt} className="flex gap-2.5">
              <span aria-hidden="true" className="select-none font-mono text-accent">
                -
              </span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>

        <p className="mt-4 border-t border-dashed border-border-strong pt-3 font-mono text-[11px] text-text-dim">
          {project.link ? (
            <a className="link inline-flex items-center gap-1.5" href={project.link} target="_blank" rel="noopener noreferrer">
              source <ExternalLink size={11} aria-hidden="true" />
            </a>
          ) : (
            'source: not published yet'
          )}
        </p>
      </article>
    </div>
  )
}
