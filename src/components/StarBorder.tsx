import type { AnchorHTMLAttributes, CSSProperties, ReactNode } from 'react'
import './StarBorder.css'

type StarBorderProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & {
  children: ReactNode
  color?: string
  trailColor?: string
  duration?: number
  direction?: 'clockwise' | 'counterclockwise'
  stars?: number
  trailLength?: number
  thickness?: number
  radius?: number
  glow?: number
  hover?: 'lap' | 'brighten' | 'reveal' | 'none'
  sparkle?: boolean
  clickPulse?: boolean
  theme?: 'dark' | 'light'
}

export default function StarBorder({
  children,
  className = '',
  style,
  color,
  trailColor,
  duration = 4,
  direction = 'clockwise',
  stars = 1,
  thickness = 1,
  radius = 12,
  glow = 0.6,
  trailLength = 0.3,
  hover = 'lap',
  sparkle = false,
  clickPulse = true,
  theme = 'dark',
  ...anchorProps
}: StarBorderProps) {
  const borderColor = color ?? (theme === 'light' ? '#222222' : '#d9f99d')
  const trackColor = trailColor ?? borderColor
  const starCount = Math.max(1, Math.min(6, Math.round(stars)))
  const variables = {
    '--star-border-color': borderColor,
    '--star-border-trail': trackColor,
    '--star-border-duration': `${Math.max(0.5, duration)}s`,
    '--star-border-thickness': `${Math.max(0.5, thickness)}px`,
    '--star-border-radius': `${Math.max(0, radius)}px`,
    '--star-border-glow': Math.max(0, Math.min(1, glow)),
    '--star-border-trail-length': Math.max(0, Math.min(1, trailLength)),
  } as CSSProperties

  return (
    <a
      {...anchorProps}
      className={`star-border${className ? ` ${className}` : ''}`}
      data-direction={direction}
      data-hover={hover}
      data-click-pulse={clickPulse ? 'true' : 'false'}
      data-sparkle={sparkle ? 'true' : 'false'}
      style={{ ...variables, ...style }}
    >
      <span className="star-border__content">{children}</span>
      <span className="star-border__track" aria-hidden="true" />
      {Array.from({ length: starCount }, (_, index) => (
        <span
          className="star-border__star"
          key={index}
          aria-hidden="true"
          style={{ '--star-index': index, '--star-count': starCount } as CSSProperties}
        >
          ✦
        </span>
      ))}
    </a>
  )
}
