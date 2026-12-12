const BLADES = 6

/** A camera iris. `open` runs from 0 (nothing done) to 1 (everything done). */
export function Iris({ open, size = 40, spinning = false, label }: {
  open: number
  size?: number
  spinning?: boolean
  label?: string
}) {
  const R = 48
  const r = 7 + Math.min(1, Math.max(0, open)) * 31
  const turn = open * 60
  const corners = Array.from({ length: BLADES }, (_, i) => {
    const a = ((i * 360) / BLADES + turn) * (Math.PI / 180)
    return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]
  })
  // Each blade edge continues one side of the opening out to the rim.
  const seams = corners.map(([x, y], i) => {
    const [px, py] = corners[(i + BLADES - 1) % BLADES]
    const len = Math.hypot(x - px, y - py)
    const [dx, dy] = [(x - px) / len, (y - py) / len]
    const b = (x - 50) * dx + (y - 50) * dy
    const t = -b + Math.sqrt(b * b - ((x - 50) ** 2 + (y - 50) ** 2 - R * R))
    return `M${x} ${y}L${x + dx * t} ${y + dy * t}`
  })

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="shrink-0"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <g className={spinning ? 'iris-spin' : undefined}>
        <circle cx="50" cy="50" r={R} className="fill-ink" />
        <polygon points={corners.join(' ')} className="fill-paper" />
        <path d={seams.join('')} className="stroke-paper" strokeWidth="2" fill="none" />
      </g>
    </svg>
  )
}
