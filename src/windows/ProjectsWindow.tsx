import { useState } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import { useSound } from '../audio/useSound'

export function ProjectsWindow() {
  const [index, setIndex] = useState(0)
  const [showDetails, setShowDetails] = useState(false)
  const [imgError, setImgError] = useState<Record<string, boolean>>({})
  const playSound = useSound()

  const project = PROJECTS[index]
  const hasMultiple = PROJECTS.length > 1
  const hasLiveLink = Boolean(project.link && project.link !== '#')

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="relative aspect-video w-full overflow-hidden rounded border border-border bg-surface-elevated">
        {!imgError[project.name] ? (
          <img
            src={project.image}
            alt={`${project.name} preview`}
            loading="lazy"
            onError={() => setImgError((prev) => ({ ...prev, [project.name]: true }))}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-4 text-center">
            <span className="text-sm font-medium text-text">{project.name}</span>
            <span className="font-mono text-[11px] text-text-dim">
              {project.tags.join(' · ')}
            </span>
          </div>
        )}
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-text">{project.name}</h3>
          <span className="font-mono text-[11px] text-text-dim">
            {String(index + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-text-dim">{project.description}</p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded border border-border bg-surface-elevated/40 px-2 py-0.5 font-mono text-[11px] text-text-dim"
          >
            {tag}
          </span>
        ))}
      </div>

      {showDetails && (
        <div className="rounded border border-border bg-surface-elevated/50 p-3 text-xs space-y-2">
          <p className="text-text-dim leading-relaxed">
            Built with <span className="text-text">{project.tags.join(', ')}</span>.
          </p>
          {hasLiveLink ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playSound('click')}
              className="inline-flex items-center gap-1.5 text-accent hover:underline"
            >
              <span>Open project</span>
              <ExternalLink size={12} />
            </a>
          ) : (
            <p className="font-mono text-[11px] text-text-dim">
              Repository link not yet published.
            </p>
          )}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between pt-2 border-t border-border">
        <button
          type="button"
          onClick={() => {
            playSound('click')
            setShowDetails((v) => !v)
          }}
          aria-expanded={showDetails}
          className="rounded border border-border bg-surface-elevated/60 px-3 py-1.5 text-xs font-medium text-text transition-colors hover:border-accent/60 cursor-pointer"
        >
          {showDetails ? 'Hide details' : 'View details'}
        </button>

        {hasMultiple && (
          <div className="flex items-center gap-1.5 text-text-dim">
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => {
                playSound('click')
                setShowDetails(false)
                setIndex((i) => (i - 1 + PROJECTS.length) % PROJECTS.length)
              }}
              className="flex h-7 w-7 items-center justify-center rounded border border-border hover:border-border-strong hover:text-text cursor-pointer"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => {
                playSound('click')
                setShowDetails(false)
                setIndex((i) => (i + 1) % PROJECTS.length)
              }}
              className="flex h-7 w-7 items-center justify-center rounded border border-border hover:border-border-strong hover:text-text cursor-pointer"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
