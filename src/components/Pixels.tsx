import type { ReactElement } from 'react'

/**
 * Draws a bitmap given as rows of text: '#' is a solid pixel, '+' a dim one.
 * Used for the EB mark and the desktop icons so they stay crisp at any size.
 */
export function Pixels({ rows, className, title }: { rows: string[]; className?: string; title?: string }) {
  const h = rows.length
  const w = Math.max(...rows.map((r) => r.length))
  const rects: ReactElement[] = []
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const c = row[x]
      if (c === '#' || c === '+') {
        rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} opacity={c === '+' ? 0.45 : 1} />)
      }
    }
  })
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      fill="currentColor"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      className={className}
    >
      {title && <title>{title}</title>}
      {rects}
    </svg>
  )
}
