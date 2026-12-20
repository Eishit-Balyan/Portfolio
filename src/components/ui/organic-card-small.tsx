import { useId, useState, type MouseEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { cn } from '../../lib/utils'

const PATH_IDLE =
  'M670 0H0V91C0 102.046 8.9543 111 20 111H518.641C526.216 111 533.14 106.721 536.529 99.9469L570.988 31.0531C574.377 24.2789 581.301 20 588.875 20H650C661.046 20 670 11.0457 670 0Z'
const PATH_HOVER =
  'M670 0H0V91C0 102.046 8.9543 111 20 111H518.641C526.216 111 533.14 111 536.529 111L570.988 111C574.377 111 581.301 111 588.875 111H650C661.046 111 670 102.046 670 91Z'

const DEFAULT_SURFACE = '#f0eee9'

interface OrganicCardSmallProps {
  image?: string
  imageAlt?: string
  category: string
  date?: string
  title: string
  href?: string
  className?: string
  surfaceColor?: string
  /** Called instead of navigating; useful for opening an in-page project sheet. */
  onActivate?: () => void
  previewLabel?: string
}

export function OrganicCardSmall({
  image,
  imageAlt = '',
  category,
  date,
  title,
  href = '#',
  className,
  surfaceColor = DEFAULT_SURFACE,
  onActivate,
  previewLabel = 'FIELD NOTE',
}: OrganicCardSmallProps) {
  const reduceMotion = useReducedMotion()
  const titleId = useId()
  const [pointerOver, setPointerOver] = useState(false)
  const [focused, setFocused] = useState(false)
  const active = pointerOver || focused

  const pathTransition = reduceMotion
    ? { duration: 0.12, ease: [0.23, 1, 0.32, 1] as const }
    : { type: 'spring' as const, duration: 0.38, bounce: 0 }

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!onActivate) return
    event.preventDefault()
    onActivate()
  }

  return (
    <motion.a
      aria-labelledby={titleId}
      className={cn(
        'group/calloutCard relative flex h-full w-full flex-col rounded-2xl text-left outline-none',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#37664a]',
        className,
      )}
      data-state={active ? 'active' : 'idle'}
      href={href}
      onBlur={() => setFocused(false)}
      onClick={handleClick}
      onFocus={() => setFocused(true)}
      onMouseEnter={() => setPointerOver(true)}
      onMouseLeave={() => setPointerOver(false)}
      transition={{ type: 'spring', duration: 0.28, bounce: 0 }}
      whileTap={reduceMotion ? undefined : { scale: 0.985 }}
    >
      <div
        className={cn('isolate flex w-full flex-1 flex-col transition-[filter] duration-200 ease-out', reduceMotion && 'transition-none')}
        style={{
          filter: active
            ? 'drop-shadow(0px 2px 4px rgba(0,0,0,0.09)) drop-shadow(0px 4px 8px rgba(0,0,0,0.06))'
            : 'drop-shadow(0px 1px 2px rgba(0,0,0,0.06))',
        }}
      >
        <div className="flex w-full flex-1 flex-col justify-between rounded-t-2xl p-4 text-stone-900" style={{ backgroundColor: surfaceColor }}>
          <div>
            <div className="organic-card-preview relative mb-4 overflow-hidden rounded-xl">
              {image ? (
                <img
                  alt={imageAlt}
                  className="h-[142px] w-full object-cover sm:h-[168px]"
                  loading="lazy"
                  src={image}
                />
              ) : (
                <div className="organic-card-placeholder flex h-[142px] w-full flex-col justify-between p-4 sm:h-[168px]" aria-hidden="true">
                  <span className="font-mono text-[9px] tracking-[0.2em] opacity-65">{previewLabel}</span>
                  <span className="organic-card-placeholder__mark">{title.slice(0, 2).toUpperCase()}</span>
                  <span className="font-mono text-[9px] tracking-[0.12em] opacity-65">ENGINEERING / NOTES</span>
                </div>
              )}
            </div>

            <p className="mb-3 font-medium text-stone-600 text-[10px] uppercase tracking-[0.14em]">
              {category}{date ? <><span className="px-1.5">—</span><time className="tabular-nums">{date}</time></> : null}
            </p>
            <h3 className="mb-2 text-balance text-xl font-normal leading-snug lg:text-2xl" id={titleId}>
              {title}
            </h3>
          </div>
        </div>

        <svg aria-hidden="true" className="-mt-px -mr-px h-[80px] w-full shrink-0 sm:h-[111px]" preserveAspectRatio="none" viewBox="0 0 670 111" xmlns="http://www.w3.org/2000/svg">
          <motion.path
            animate={{ d: active ? PATH_HOVER : PATH_IDLE }}
            fill={surfaceColor}
            initial={false}
            transition={pathTransition}
          />
        </svg>
      </div>

      <span className="pointer-events-none absolute bottom-3 left-4 text-base text-stone-900 md:bottom-4 lg:text-lg">
        {onActivate ? 'Read details' : 'Read more'}
      </span>
      <motion.span
        animate={reduceMotion ? { x: 0 } : { x: active ? 4 : 0 }}
        className="pointer-events-none absolute right-4 bottom-4 inline-flex text-stone-900"
        transition={reduceMotion ? { duration: 0.12 } : { type: 'spring', duration: 0.32, bounce: 0 }}
      >
        <ArrowRight aria-hidden="true" className="h-5 w-5" strokeWidth={2} />
      </motion.span>
    </motion.a>
  )
}

export default OrganicCardSmall
