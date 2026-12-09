const BULB_COLORS = ['#f43f5e', '#22d3ee', '#a3e635', '#facc15', '#fb923c']
const COUNT = 40

/** Гирлянда из лампочек — по мотивам сайта колеса CyberX */
export default function Garland() {
  const bulbs = Array.from({ length: COUNT }, (_, i) => {
    const b = (i + 0.5) / COUNT
    return {
      x: b * 1200,
      y: 6 + 96 * b * (1 - b),
      color: BULB_COLORS[i % BULB_COLORS.length],
      delay: `${(i * 0.17).toFixed(2)}s`,
    }
  })

  return (
    <svg
      viewBox="0 0 1200 42"
      preserveAspectRatio="none"
      style={{ overflow: 'visible' }}
      className="pointer-events-none absolute inset-x-0 top-0 z-50 h-[30px] w-full sm:h-[42px]"
      aria-hidden="true"
    >
      <path
        d="M 0 6 Q 600 54 1200 6"
        fill="none"
        stroke="#334155"
        strokeWidth="1.5"
      />
      {bulbs.map((p, i) => (
        // На мобильных прячем каждую вторую лампочку — гирлянда легче
        <g key={i} className={i % 2 === 1 ? 'hidden sm:block' : undefined}>
          <line x1={p.x} y1={p.y} x2={p.x} y2={p.y + 5} stroke="#334155" strokeWidth="1.5" />
          <circle cx={p.x} cy={p.y + 8.5} r="8" fill={p.color} opacity="0.18" />
          <circle
            className="cx-bulb"
            style={{ animationDelay: p.delay }}
            cx={p.x}
            cy={p.y + 8.5}
            r="3.5"
            fill={p.color}
          />
        </g>
      ))}
    </svg>
  )
}
