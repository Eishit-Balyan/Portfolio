import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { PROJECTS } from '../data/projects'

export function ProjectsWindow() {
  const [index, setIndex] = useState(0)
  const project = PROJECTS[index]

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-accent">// featured projects</p>
      </div>

      <div className="aspect-video w-full border border-border bg-bg bg-cover bg-center" style={{ backgroundImage: `url(${project.image})` }} />

      <div>
        <h3 className="text-lg text-text">{project.name}</h3>
        <p className="mt-1 text-sm text-text-dim">{project.description}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="border border-border px-2 py-1 text-[10px] text-text-dim">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between pt-2">
        <button className="border border-accent bg-accent/10 px-3 py-1.5 text-xs text-accent hover:bg-accent/20">
          [ VIEW DETAILS + ]
        </button>
        <div className="flex items-center gap-2 text-text-dim">
          <button
            aria-label="Previous project"
            onClick={() => setIndex((i) => (i - 1 + PROJECTS.length) % PROJECTS.length)}
            className="hover:text-accent"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-xs">
            {String(index + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
          </span>
          <button
            aria-label="Next project"
            onClick={() => setIndex((i) => (i + 1) % PROJECTS.length)}
            className="hover:text-accent"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
