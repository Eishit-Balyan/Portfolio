import { useState, useMemo, useEffect, useRef } from 'react'
import { LABS } from '../data/labs'
import { useWindowStore } from '../store/windowStore'
import { useSound } from '../audio/useSound'
import type { Lab } from '../types'

interface BootLogRowProps {
  lab: Lab
  selected?: boolean
  showCursor?: boolean
  onClick?: () => void
  onMouseEnter?: (e: React.MouseEvent<HTMLDivElement>) => void
  onMouseLeave?: () => void
  onFocus?: (e: React.FocusEvent<HTMLDivElement>) => void
  onBlur?: () => void
}

function BootLogRow({
  lab,
  selected = false,
  showCursor = false,
  onClick,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
}: BootLogRowProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClick?.()
        }
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocus={onFocus}
      onBlur={onBlur}
      aria-label={`${lab.date} ${lab.platform}: ${lab.title} status ${lab.status}`}
      className={`group flex items-center w-full font-mono text-xs px-2.5 py-1.5 transition-all duration-75 active:scale-[0.99] rounded-sm cursor-pointer focus:outline-none focus:ring-1 focus:ring-accent ${
        selected
          ? 'border border-accent/60 bg-accent/15 text-accent shadow-[0_0_10px_var(--color-phosphor-glow)]'
          : 'border border-transparent hover:border-accent/30 hover:bg-accent/5 text-text'
      }`}
    >
      {showCursor && (
        <span className="crt-cursor mr-2 shrink-0" aria-hidden="true" />
      )}
      <span className="text-text-dim shrink-0 mr-1.5 font-normal">[{lab.date}]</span>
      <span className="text-accent font-semibold shrink-0 mr-1.5 crt-text-glow">
        {lab.platform.toUpperCase()}:
      </span>
      <span className="text-text truncate max-w-[130px] sm:max-w-[200px] md:max-w-[260px] shrink">
        {lab.title}
      </span>
      <span
        aria-hidden="true"
        className="flex-1 min-w-[24px] overflow-hidden whitespace-nowrap text-text-dim/35 select-none tracking-widest text-[11px] px-1"
      >
        ................................................................................
      </span>
      <span
        className={`shrink-0 font-bold ml-1 text-right min-w-[48px] ${
          lab.status === 'OK'
            ? 'text-accent crt-text-glow'
            : 'text-text-dim/75 font-normal'
        }`}
      >
        {lab.status}
      </span>
    </div>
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
      role="button"
      aria-pressed={active}
      aria-label={`Filter by ${category} ${label}`}
      onClick={onClick}
      className={`px-2 py-0.5 text-[11px] font-mono border transition-all duration-75 active:scale-95 cursor-pointer focus:outline-none focus:ring-1 focus:ring-accent ${
        active
          ? 'border-accent bg-accent/20 text-accent font-semibold shadow-[0_0_8px_var(--color-phosphor-glow)]'
          : 'border-border/50 bg-panel/30 text-text-dim hover:border-accent/40 hover:text-text hover:bg-accent/5'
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

  // Persistent filter state (retained across view toggle)
  const [search, setSearch] = useState('')
  const [selectedPlatforms, setSelectedPlatforms] = useState<Set<string>>(new Set())
  const [selectedDifficulties, setSelectedDifficulties] = useState<Set<string>>(new Set())
  const [selectedSkills, setSelectedSkills] = useState<Set<string>>(new Set())
  const [selectedTools, setSelectedTools] = useState<Set<string>>(new Set())
  const [selectedLabId, setSelectedLabId] = useState<string>(LABS[0]?.id ?? '')

  // Tooltip state for compact view
  const containerRef = useRef<HTMLDivElement>(null)
  const [hoveredLab, setHoveredLab] = useState<{ lab: Lab; top: number } | null>(null)

  // Dynamic filter lists from data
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

  // Toggle filter item helper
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

  // Filter logic (OR within group, AND across groups)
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
        const hasSkill = lab.skills.some((s) => selectedSkills.has(s))
        if (!hasSkill) return false
      }

      if (selectedTools.size > 0) {
        const hasTool = lab.tools.some((t) => selectedTools.has(t))
        if (!hasTool) return false
      }

      if (q) {
        const inTitle = lab.title.toLowerCase().includes(q)
        const inPlatform = lab.platform.toLowerCase().includes(q)
        const inSummary = lab.summary.toLowerCase().includes(q)
        const inLesson = lab.lesson.toLowerCase().includes(q)
        const inSkills = lab.skills.some((s) => s.toLowerCase().includes(q))
        const inTools = lab.tools.some((t) => t.toLowerCase().includes(q))
        if (
          !inTitle &&
          !inPlatform &&
          !inSummary &&
          !inLesson &&
          !inSkills &&
          !inTools
        ) {
          return false
        }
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

  // Currently active lab in detail panel
  const selectedLab = useMemo(() => {
    const found = filteredLabs.find((l) => l.id === selectedLabId)
    return found ?? filteredLabs[0] ?? null
  }, [filteredLabs, selectedLabId])

  // Keyboard navigation when maximized (Arrow Up/Down, Esc)
  useEffect(() => {
    if (!isMaximized) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        restore('labs')
        return
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault()
        if (filteredLabs.length === 0) return
        const currentIndex = filteredLabs.findIndex((l) => l.id === selectedLab?.id)
        const nextIndex =
          currentIndex < filteredLabs.length - 1 ? currentIndex + 1 : 0
        setSelectedLabId(filteredLabs[nextIndex].id)
        return
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault()
        if (filteredLabs.length === 0) return
        const currentIndex = filteredLabs.findIndex((l) => l.id === selectedLab?.id)
        const prevIndex =
          currentIndex > 0 ? currentIndex - 1 : filteredLabs.length - 1
        setSelectedLabId(filteredLabs[prevIndex].id)
        return
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMaximized, filteredLabs, selectedLab, restore])

  // Compact line hover/focus handler
  const handleMouseEnterRow = (
    lab: Lab,
    e: React.MouseEvent<HTMLDivElement>,
  ) => {
    playSound('hover')
    if (!containerRef.current) return
    const containerRect = containerRef.current.getBoundingClientRect()
    const rowRect = e.currentTarget.getBoundingClientRect()
    const relY = rowRect.top - containerRect.top
    const clampedTop = Math.max(8, Math.min(relY - 10, containerRect.height - 110))
    setHoveredLab({ lab, top: clampedTop })
  }

  const handleFocusRow = (
    lab: Lab,
    e: React.FocusEvent<HTMLDivElement>,
  ) => {
    playSound('hover')
    if (!containerRef.current) return
    const containerRect = containerRef.current.getBoundingClientRect()
    const rowRect = e.currentTarget.getBoundingClientRect()
    const relY = rowRect.top - containerRect.top
    const clampedTop = Math.max(8, Math.min(relY - 10, containerRect.height - 110))
    setHoveredLab({ lab, top: clampedTop })
  }

  // --- VIEW A: Compact View (Normal/Open) ---
  if (!isMaximized) {
    return (
      <div
        ref={containerRef}
        onMouseLeave={() => setHoveredLab(null)}
        className="relative flex h-full flex-col justify-between"
      >
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-accent/20 text-xs font-mono text-accent">
          <span className="crt-text-glow flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            // CYBER_LABS [LIVE_BOOT_FEED]
          </span>
          <span className="text-text-dim text-[11px] font-normal">
            {LABS.length} ENTRIES
          </span>
        </div>

        {/* Scrolling Log Window */}
        <div className="labs-scroll-viewport relative flex-1 overflow-hidden min-h-[170px] max-h-[260px]">
          <div className="labs-boot-track py-1">
            {LABS.map((lab) => (
              <BootLogRow
                key={`primary-${lab.id}`}
                lab={lab}
                onMouseEnter={(e) => handleMouseEnterRow(lab, e)}
                onFocus={(e) => handleFocusRow(lab, e)}
                onBlur={() => setHoveredLab(null)}
                onClick={() => maximize('labs')}
              />
            ))}
            <div className="labs-boot-duplicate flex flex-col gap-2">
              {LABS.map((lab) => (
                <BootLogRow
                  key={`dup-${lab.id}`}
                  lab={lab}
                  onMouseEnter={(e) => handleMouseEnterRow(lab, e)}
                  onFocus={(e) => handleFocusRow(lab, e)}
                  onBlur={() => setHoveredLab(null)}
                  onClick={() => maximize('labs')}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Tooltip Overlay */}
        {hoveredLab && (
          <div
            role="tooltip"
            className="pointer-events-none absolute right-4 z-40 w-72 max-w-[90vw] glass-panel border border-accent/60 bg-bg/95 p-3 text-xs shadow-[0_0_20px_var(--color-phosphor-glow)] backdrop-blur-md"
            style={{ top: `${hoveredLab.top}px` }}
          >
            <div className="flex items-center justify-between border-b border-accent/20 pb-1 mb-1.5 text-[10px] font-mono">
              <span className="text-text-dim">[{hoveredLab.lab.date}]</span>
              <span className="border border-accent/40 bg-accent/10 px-1 text-accent font-semibold">
                {hoveredLab.lab.platform}
              </span>
              <span className="text-text-dim">
                DIFF: {hoveredLab.lab.difficulty}
              </span>
            </div>
            <p className="font-mono text-xs font-semibold text-text truncate crt-text-glow">
              {hoveredLab.lab.title}
            </p>
            <p className="mt-1 font-mono text-[11px] text-text-dim leading-relaxed line-clamp-2">
              {hoveredLab.lab.summary}
            </p>
          </div>
        )}

        {/* Compact Footer */}
        <button
          type="button"
          onClick={() => maximize('labs')}
          aria-label="Maximize window for lab filters and details"
          className="mt-3 flex w-full items-center justify-center border-t border-accent/20 bg-accent/5 py-2 font-mono text-xs text-accent transition-all hover:bg-accent/15 crt-text-glow cursor-pointer"
        >
          [ MAXIMIZE FOR FILTERS ]
        </button>
      </div>
    )
  }

  // --- VIEW B: Expanded View (Maximized) ---
  return (
    <div className="flex h-full flex-col gap-4 font-mono">
      {/* Top Filter Bar */}
      <div className="flex flex-col gap-3 border-b border-accent/20 pb-4">
        {/* Search Input, Result Count & Clear Button */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-[240px]">
            <span className="text-accent font-mono text-xs crt-text-glow shrink-0">
              &gt; QUERY:
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, skills, tools, summary, lesson..."
              aria-label="Search cybersecurity labs"
              className="flex-1 border border-border/70 bg-bg/80 px-3 py-1 font-mono text-xs text-text placeholder:text-text-dim/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-xs text-accent font-bold crt-text-glow">
              {filteredLabs.length} / {LABS.length} LABS
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                aria-label="Clear all lab filters"
                className="border border-accent/50 bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent hover:bg-accent/25 transition-all shadow-[0_0_8px_var(--color-phosphor-glow)] cursor-pointer"
              >
                [ CLEAR ]
              </button>
            )}
          </div>
        </div>

        {/* Filter Chip Groups */}
        <div className="flex flex-col gap-2 text-xs">
          {/* Platform & Difficulty */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-text-dim text-[11px] uppercase shrink-0 w-20">
              Platform:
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

            <span className="text-text-dim text-[11px] uppercase shrink-0 ml-3">
              Difficulty:
            </span>
            <div className="flex flex-wrap gap-1">
              {allDifficulties.map((d) => (
                <FilterChip
                  key={d}
                  label={d}
                  category="difficulty"
                  active={selectedDifficulties.has(d)}
                  onClick={() =>
                    toggleItem(
                      selectedDifficulties,
                      setSelectedDifficulties,
                      d,
                    )
                  }
                />
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-text-dim text-[11px] uppercase shrink-0 w-20">
              Skills:
            </span>
            <div className="flex flex-wrap gap-1">
              {allSkills.map((s) => (
                <FilterChip
                  key={s}
                  label={s}
                  category="skill"
                  active={selectedSkills.has(s)}
                  onClick={() =>
                    toggleItem(selectedSkills, setSelectedSkills, s)
                  }
                />
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-text-dim text-[11px] uppercase shrink-0 w-20">
              Tools:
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

      {/* Two-Column Layout (Stacks on Narrow Screens) */}
      <div className="flex flex-col lg:flex-row gap-6 min-h-0 flex-1">
        {/* Left Column: Filtered List */}
        <div className="flex flex-col gap-1 lg:w-5/12 min-h-[220px] max-h-[500px] overflow-y-auto pr-2 border-b lg:border-b-0 lg:border-r border-accent/20 pb-4 lg:pb-0">
          <div className="flex items-center justify-between pb-1.5 text-[11px] text-text-dim">
            <span>RESULTS ({filteredLabs.length})</span>
            <span className="text-[10px]">↑/↓ NAVIGATE • ESC COMPACT</span>
          </div>

          {filteredLabs.length === 0 ? (
            <div className="py-8 text-center text-xs text-text-dim">
              <p>&gt; NO LAB ENTRIES MATCH FILTERS.</p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-3 border border-accent bg-accent/15 px-3 py-1 text-accent text-xs hover:bg-accent/25 transition-all"
              >
                [ RESET FILTERS ]
              </button>
            </div>
          ) : (
            filteredLabs.map((lab) => (
              <BootLogRow
                key={lab.id}
                lab={lab}
                selected={selectedLab?.id === lab.id}
                showCursor={selectedLab?.id === lab.id}
                onClick={() => {
                  playSound('labSelect')
                  setSelectedLabId(lab.id)
                }}
              />
            ))
          )}
        </div>

        {/* Right Column: Selected Lab Details */}
        <div className="flex flex-col gap-4 lg:w-7/12 min-h-0 overflow-y-auto glass-panel p-5">
          {selectedLab ? (
            <>
              {/* Header */}
              <div className="flex flex-col gap-2 border-b border-accent/20 pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-text-dim">[{selectedLab.date}]</span>
                    <span className="border border-accent bg-accent/15 px-2 py-0.5 text-accent font-semibold">
                      {selectedLab.platform}
                    </span>
                    <span className="border border-border/70 px-2 py-0.5 text-text-dim">
                      DIFF: {selectedLab.difficulty}
                    </span>
                  </div>
                  <span
                    className={`font-bold px-2 py-0.5 text-xs ${
                      selectedLab.status === 'OK'
                        ? 'border border-accent text-accent crt-text-glow bg-accent/10'
                        : 'border border-amber-400/50 text-amber-400 bg-amber-400/10'
                    }`}
                  >
                    STATUS: {selectedLab.status}
                  </span>
                </div>

                <h2 className="text-base md:text-lg font-bold text-text crt-text-glow leading-snug">
                  {selectedLab.title}
                </h2>
              </div>

              {/* Summary */}
              <div className="text-xs text-text leading-relaxed border-l-2 border-accent/60 pl-3 bg-accent/5 py-2">
                {selectedLab.summary}
              </div>

              {/* Skills & Tools */}
              <div className="flex flex-col gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] text-text-dim uppercase w-16">
                    Skills:
                  </span>
                  {selectedLab.skills.map((s) => (
                    <span
                      key={s}
                      className="border border-border px-1.5 py-0.5 text-[11px] text-text-dim"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] text-text-dim uppercase w-16">
                    Tools:
                  </span>
                  {selectedLab.tools.map((t) => (
                    <span
                      key={t}
                      className="border border-accent/40 bg-accent/10 px-1.5 py-0.5 text-[11px] text-accent font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Steps */}
              <div className="flex flex-col gap-2">
                <p className="text-xs text-accent font-semibold crt-text-glow">
                  // METHODOLOGY & KEY STEPS
                </p>
                <ol className="flex flex-col gap-1.5 pl-5 text-xs text-text/90 list-decimal">
                  {selectedLab.steps.map((step, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Lesson / Defender takeaway */}
              <div className="rounded border border-accent/40 bg-accent/10 p-3.5 text-xs">
                <p className="text-[11px] font-bold text-accent crt-text-glow mb-1">
                  // DEFENDER TAKEAWAY & REMEDIATION
                </p>
                <p className="text-text-dim leading-relaxed text-xs">
                  {selectedLab.lesson}
                </p>
              </div>

              {/* Optional Write-up / Platform Link */}
              {selectedLab.url && (
                <div className="pt-2 mt-auto">
                  <a
                    href={selectedLab.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-accent bg-accent/20 px-3.5 py-1.5 text-xs text-accent hover:bg-accent/30 transition-all shadow-[0_0_12px_var(--color-phosphor-glow)]"
                  >
                    [ VIEW LAB WRITE-UP / PROFILE → ]
                  </a>
                </div>
              )}
            </>
          ) : (
            <div className="py-12 text-center text-xs text-text-dim">
              <p>&gt; NO LAB SELECTED</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
