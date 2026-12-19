import { useState, useMemo, useEffect, useRef } from 'react'
import { ExternalLink, Maximize2, Search, X } from 'lucide-react'
import { LABS } from '../data/labs'
import { useWindowStore } from '../store/windowStore'
import { useSound } from '../audio/useSound'
import type { Lab } from '../types'

interface LabRowProps {
  lab: Lab
  selected?: boolean
  onClick?: () => void
  onMouseEnter?: (e: React.MouseEvent<HTMLButtonElement>) => void
  onMouseLeave?: () => void
  onFocus?: (e: React.FocusEvent<HTMLButtonElement>) => void
  onBlur?: () => void
}

function LabRow({
  lab,
  selected = false,
  onClick,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
}: LabRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocus={onFocus}
      onBlur={onBlur}
      aria-label={`${lab.date} ${lab.platform}: ${lab.title} status ${lab.status}`}
      className={`group flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-left text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
        selected
          ? 'bg-surface-elevated border border-border-strong text-text'
          : 'border border-transparent hover:bg-surface-elevated/50 text-text'
      }`}
    >
      <span className="shrink-0 font-mono text-[11px] text-text-dim">
        {lab.date}
      </span>
      <span className="shrink-0 rounded border border-border bg-bg px-1.5 py-0.5 font-mono text-[10px] text-text-dim">
        {lab.platform}
      </span>
      <span className="min-w-0 flex-1 truncate font-medium text-text">
        {lab.title}
      </span>
      <span
        className={`shrink-0 font-mono text-[11px] ${
          lab.status === 'OK' ? 'text-accent' : 'text-text-dim'
        }`}
      >
        {lab.status === 'OK' ? 'Done' : 'In progress'}
      </span>
    </button>
  )
}

function FilterChip({
  label,
  active,
  onClick,
  category,
}: {
  label: string
  active: boolean
  onClick: () => void
  category: string
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={`Filter by ${category} ${label}`}
      onClick={onClick}
      className={`rounded px-2 py-0.5 font-mono text-[11px] border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
        active
          ? 'border-accent/70 bg-accent/15 text-text'
          : 'border-border bg-surface-elevated/40 text-text-dim hover:border-border-strong hover:text-text'
      }`}
    >
      {label}
    </button>
  )
}

export function LabsWindow() {
  const status = useWindowStore((s) => s.statuses['labs'])
  const maximize = useWindowStore((s) => s.maximize)
  const restore = useWindowStore((s) => s.restore)
  const isMaximized = status === 'maximized'
  const playSound = useSound()

  // Local filter state preserved across compact/expanded toggles
  const [search, setSearch] = useState('')
  const [selectedPlatforms, setSelectedPlatforms] = useState<Set<string>>(new Set())
  const [selectedDifficulties, setSelectedDifficulties] = useState<Set<string>>(new Set())
  const [selectedSkills, setSelectedSkills] = useState<Set<string>>(new Set())
  const [selectedTools, setSelectedTools] = useState<Set<string>>(new Set())
  const [selectedLabId, setSelectedLabId] = useState<string>(LABS[0]?.id ?? '')

  // Hover preview tooltip state in compact view
  const containerRef = useRef<HTMLDivElement>(null)
  const [hoveredLab, setHoveredLab] = useState<{ lab: Lab; top: number } | null>(null)

  const allPlatforms = useMemo(
    () => Array.from(new Set(LABS.map((l) => l.platform))),
    [],
  )

  const allDifficulties = useMemo(() => {
    const order: Array<Lab['difficulty']> = ['Easy', 'Medium', 'Hard', 'N/A']
    const present = new Set(LABS.map((l) => l.difficulty))
    return order.filter((d) => present.has(d))
  }, [])

  const allSkills = useMemo(
    () => Array.from(new Set(LABS.flatMap((l) => l.skills))).sort(),
    [],
  )

  const allTools = useMemo(
    () => Array.from(new Set(LABS.flatMap((l) => l.tools))).sort(),
    [],
  )

  const toggleItem = (
    set: Set<string>,
    setter: (s: Set<string>) => void,
    item: string,
  ) => {
    playSound('filterChange')
    const next = new Set(set)
    if (next.has(item)) {
      next.delete(item)
    } else {
      next.add(item)
    }
    setter(next)
  }

  const clearFilters = () => {
    playSound('filterChange')
    setSearch('')
    setSelectedPlatforms(new Set())
    setSelectedDifficulties(new Set())
    setSelectedSkills(new Set())
    setSelectedTools(new Set())
  }

  const hasActiveFilters =
    search.trim() !== '' ||
    selectedPlatforms.size > 0 ||
    selectedDifficulties.size > 0 ||
    selectedSkills.size > 0 ||
    selectedTools.size > 0

  const filteredLabs = useMemo(() => {
    const q = search.trim().toLowerCase()

    return LABS.filter((lab) => {
      if (selectedPlatforms.size > 0 && !selectedPlatforms.has(lab.platform)) {
        return false
      }
      if (
        selectedDifficulties.size > 0 &&
        !selectedDifficulties.has(lab.difficulty)
      ) {
        return false
      }
      if (selectedSkills.size > 0) {
        if (!lab.skills.some((s) => selectedSkills.has(s))) return false
      }
      if (selectedTools.size > 0) {
        if (!lab.tools.some((t) => selectedTools.has(t))) return false
      }

      if (q) {
        const matches =
          lab.title.toLowerCase().includes(q) ||
          lab.platform.toLowerCase().includes(q) ||
          lab.summary.toLowerCase().includes(q) ||
          lab.lesson.toLowerCase().includes(q) ||
          lab.skills.some((s) => s.toLowerCase().includes(q)) ||
          lab.tools.some((t) => t.toLowerCase().includes(q))
        if (!matches) return false
      }

      return true
    })
  }, [
    search,
    selectedPlatforms,
    selectedDifficulties,
    selectedSkills,
    selectedTools,
  ])

  const selectedLab = useMemo(() => {
    const found = filteredLabs.find((l) => l.id === selectedLabId)
    return found ?? filteredLabs[0] ?? null
  }, [filteredLabs, selectedLabId])

  // Keyboard navigation when maximized
  useEffect(() => {
    if (!isMaximized) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        playSound('restore')
        restore('labs')
        return
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        if (filteredLabs.length === 0) return
        const idx = filteredLabs.findIndex((l) => l.id === selectedLab?.id)
        const next = idx < filteredLabs.length - 1 ? idx + 1 : 0
        playSound('labSelect')
        setSelectedLabId(filteredLabs[next].id)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        if (filteredLabs.length === 0) return
        const idx = filteredLabs.findIndex((l) => l.id === selectedLab?.id)
        const prev = idx > 0 ? idx - 1 : filteredLabs.length - 1
        playSound('labSelect')
        setSelectedLabId(filteredLabs[prev].id)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMaximized, filteredLabs, selectedLab, restore, playSound])

  const updateTooltipPos = (lab: Lab, target: HTMLElement) => {
    if (!containerRef.current) return
    const containerRect = containerRef.current.getBoundingClientRect()
    const rowRect = target.getBoundingClientRect()
    const relY = rowRect.top - containerRect.top
    const clampedTop = Math.max(8, Math.min(relY - 8, containerRect.height - 115))
    setHoveredLab({ lab, top: clampedTop })
  }

  // --- Compact View ---
  if (!isMaximized) {
    return (
      <div
        ref={containerRef}
        onMouseLeave={() => setHoveredLab(null)}
        className="relative flex h-full flex-col gap-3"
      >
        <div className="flex items-center justify-between text-xs text-text-dim">
          <span>Recent hands-on lab logs</span>
          <span className="font-mono text-[11px]">{LABS.length} entries</span>
        </div>

        <div className="flex flex-col gap-1 max-h-[240px] overflow-y-auto pr-1">
          {LABS.map((lab) => (
            <LabRow
              key={lab.id}
              lab={lab}
              onMouseEnter={(e) => {
                playSound('hover')
                updateTooltipPos(lab, e.currentTarget)
              }}
              onFocus={(e) => updateTooltipPos(lab, e.currentTarget)}
              onBlur={() => setHoveredLab(null)}
              onClick={() => {
                playSound('maximize')
                setSelectedLabId(lab.id)
                maximize('labs')
              }}
            />
          ))}
        </div>

        {hoveredLab && (
          <div
            role="tooltip"
            className="pointer-events-none hidden sm:block absolute right-3 z-30 w-72 rounded-md border border-border-strong bg-surface-elevated p-3 text-xs shadow-xl"
            style={{ top: `${hoveredLab.top}px` }}
          >
            <div className="flex items-center justify-between font-mono text-[10px] text-text-dim mb-1">
              <span>{hoveredLab.lab.date}</span>
              <span>
                {hoveredLab.lab.platform} · {hoveredLab.lab.difficulty}
              </span>
            </div>
            <p className="font-medium text-text truncate">{hoveredLab.lab.title}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-text-dim line-clamp-2">
              {hoveredLab.lab.summary}
            </p>
          </div>
        )}

        <div className="mt-auto flex justify-end pt-2 border-t border-border">
          <button
            type="button"
            onClick={() => {
              playSound('maximize')
              maximize('labs')
            }}
            className="inline-flex items-center gap-1.5 rounded border border-border bg-surface-elevated/60 px-3 py-1.5 text-xs font-medium text-text transition-colors hover:border-accent/60 cursor-pointer"
          >
            <Maximize2 size={12} className="text-accent" />
            <span>Filter & inspect all ({LABS.length})</span>
          </button>
        </div>
      </div>
    )
  }

  // --- Expanded View ---
  return (
    <div className="flex h-full flex-col gap-4">
      {/* Filter Bar */}
      <div className="flex flex-col gap-3 border-b border-border pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-dim"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search labs by title, tool, or skill..."
              aria-label="Search cybersecurity labs"
              className="w-full rounded border border-border bg-bg py-1.5 pl-8 pr-3 text-xs text-text placeholder:text-text-dim/60 focus:border-accent focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-xs text-text-dim">
              {filteredLabs.length} / {LABS.length} labs
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                aria-label="Clear all lab filters"
                className="inline-flex items-center gap-1 rounded border border-border bg-surface-elevated px-2.5 py-1 text-xs text-text-dim hover:text-text cursor-pointer"
              >
                <X size={12} />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>

        {/* Chip Groups */}
        <div className="flex flex-col gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] text-text-dim w-16 shrink-0">
              Platform
            </span>
            <div className="flex flex-wrap gap-1">
              {allPlatforms.map((p) => (
                <FilterChip
                  key={p}
                  label={p}
                  category="platform"
                  active={selectedPlatforms.has(p)}
                  onClick={() =>
                    toggleItem(selectedPlatforms, setSelectedPlatforms, p)
                  }
                />
              ))}
            </div>

            <span className="font-mono text-[11px] text-text-dim sm:ml-3 shrink-0">
              Difficulty
            </span>
            <div className="flex flex-wrap gap-1">
              {allDifficulties.map((d) => (
                <FilterChip
                  key={d}
                  label={d}
                  category="difficulty"
                  active={selectedDifficulties.has(d)}
                  onClick={() =>
                    toggleItem(selectedDifficulties, setSelectedDifficulties, d)
                  }
                />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] text-text-dim w-16 shrink-0">
              Skills
            </span>
            <div className="flex flex-wrap gap-1">
              {allSkills.map((s) => (
                <FilterChip
                  key={s}
                  label={s}
                  category="skill"
                  active={selectedSkills.has(s)}
                  onClick={() => toggleItem(selectedSkills, setSelectedSkills, s)}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] text-text-dim w-16 shrink-0">
              Tools
            </span>
            <div className="flex flex-wrap gap-1">
              {allTools.map((t) => (
                <FilterChip
                  key={t}
                  label={t}
                  category="tool"
                  active={selectedTools.has(t)}
                  onClick={() => toggleItem(selectedTools, setSelectedTools, t)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Two-Column Content */}
      <div className="flex flex-col lg:flex-row gap-5 min-h-0 flex-1">
        {/* Left: List */}
        <div className="flex flex-col gap-1 lg:w-5/12 min-h-[180px] max-h-[380px] lg:max-h-none overflow-y-auto pr-1 border-b lg:border-b-0 lg:border-r border-border pb-4 lg:pb-0 lg:pr-4">
          <div className="flex items-center justify-between pb-1.5 font-mono text-[11px] text-text-dim">
            <span>Results ({filteredLabs.length})</span>
            <span className="hidden sm:inline">↑/↓ select · Esc close</span>
          </div>

          {filteredLabs.length === 0 ? (
            <div className="py-8 text-center text-xs text-text-dim">
              <p>No labs match the current filters.</p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-3 rounded border border-border bg-surface-elevated px-3 py-1 text-xs text-text hover:border-border-strong cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredLabs.map((lab) => (
              <LabRow
                key={lab.id}
                lab={lab}
                selected={selectedLab?.id === lab.id}
                onClick={() => {
                  playSound('labSelect')
                  setSelectedLabId(lab.id)
                }}
              />
            ))
          )}
        </div>

        {/* Right: Details */}
        <div className="flex flex-col gap-4 lg:w-7/12 min-h-0 overflow-y-auto rounded border border-border bg-surface-elevated/30 p-5">
          {selectedLab ? (
            <>
              <div className="space-y-2 border-b border-border pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <div className="flex items-center gap-2 text-text-dim">
                    <span>{selectedLab.date}</span>
                    <span>·</span>
                    <span className="rounded border border-border bg-bg px-2 py-0.5 text-text">
                      {selectedLab.platform}
                    </span>
                    <span>·</span>
                    <span>{selectedLab.difficulty}</span>
                  </div>
                  <span
                    className={`rounded px-2 py-0.5 text-[11px] ${
                      selectedLab.status === 'OK'
                        ? 'bg-accent/15 text-accent'
                        : 'bg-surface-elevated text-text-dim'
                    }`}
                  >
                    {selectedLab.status === 'OK' ? 'Completed' : 'In progress'}
                  </span>
                </div>

                <h2 className="text-lg font-semibold text-text">
                  {selectedLab.title}
                </h2>
              </div>

              <p className="text-sm leading-relaxed text-text-dim">
                {selectedLab.summary}
              </p>

              <div className="flex flex-col gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[11px] text-text-dim w-14">
                    Skills
                  </span>
                  {selectedLab.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-text-dim"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[11px] text-text-dim w-14">
                    Tools
                  </span>
                  {selectedLab.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-[11px] text-text"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-mono text-xs font-medium text-text-dim">
                  Approach
                </h3>
                <ol className="list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-text/90">
                  {selectedLab.steps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="rounded border border-border bg-bg/60 p-3.5 text-xs">
                <p className="font-mono text-[11px] text-accent mb-1">
                  Defender takeaway
                </p>
                <p className="leading-relaxed text-text-dim">
                  {selectedLab.lesson}
                </p>
              </div>

              {selectedLab.url && (
                <div className="pt-1 mt-auto">
                  <a
                    href={selectedLab.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playSound('click')}
                    className="inline-flex items-center gap-1.5 rounded border border-border bg-surface px-3.5 py-2 text-xs font-medium text-text transition-colors hover:border-accent/60"
                  >
                    <span>Platform / reference</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              )}
            </>
          ) : (
            <div className="py-12 text-center text-xs text-text-dim">
              Select a lab from the list to inspect details.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
