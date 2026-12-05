// The site's own glyphs, SF Symbols in shape, drawn on a 24 grid.
const FILL = {
  plane: <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />,
  drop: <path d="M12 2.5S5.5 9.6 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 9.6 12 2.5 12 2.5z" />,
  book: <path d="M2.5 5.5c2.8-1.1 5.8-1 8.5.6v13.4c-2.7-1.6-5.7-1.7-8.5-.6zM13 6.1c2.7-1.6 5.7-1.7 8.5-.6v13.4c-2.8-1.1-5.8-1-8.5.6z" />,
  cup: (
    <>
      <path d="M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
      <path d="M17 9.5h1.5a2.5 2.5 0 0 1 0 5H17v-1.8h1.3a.7.7 0 0 0 0-1.4H17zM3 19.8h15v1.7H3z" />
    </>
  ),
  heart: <path d="M12 21S3.5 15.6 3.5 9.4A4.7 4.7 0 0 1 12 6.6a4.7 4.7 0 0 1 8.5 2.8C20.5 15.6 12 21 12 21z" />,
  coin: (
    <>
      <circle cx="12" cy="12" r="10" />
      <text x="12" y="16.8" textAnchor="middle" fontSize="13.5" fontWeight="800" fontFamily="-apple-system, Arial, sans-serif" fill="var(--cut, #fff)">$</text>
    </>
  ),
  btc: (
    <>
      <circle cx="12" cy="12" r="10" />
      <text x="12" y="16.8" textAnchor="middle" fontSize="13.5" fontWeight="800" fontFamily="-apple-system, Arial, sans-serif" fill="var(--cut, #fff)">₿</text>
    </>
  ),
  sparkle: <path d="M12 2.5c.7 6.3 2.9 8.8 9.5 9.5-6.6.7-8.8 3.2-9.5 9.5-.7-6.3-2.9-8.8-9.5-9.5 6.6-.7 8.8-3.2 9.5-9.5z" />,
  gear: (
    <path
      fillRule="evenodd"
      d="M10.3 2.5h3.4l.5 2.4a7.6 7.6 0 0 1 1.9 1.1l2.3-.8 1.7 3-1.8 1.6a7.7 7.7 0 0 1 0 2.2l1.8 1.6-1.7 3-2.3-.8a7.6 7.6 0 0 1-1.9 1.1l-.5 2.4h-3.4l-.5-2.4a7.6 7.6 0 0 1-1.9-1.1l-2.3.8-1.7-3 1.8-1.6a7.7 7.7 0 0 1 0-2.2L3.9 8.2l1.7-3 2.3.8a7.6 7.6 0 0 1 1.9-1.1zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"
    />
  ),
} as const

const STROKE = {
  plus: <path d="M12 5v14M5 12h14" />,
  up: <path d="M12 19V5M6 11l6-6 6 6" />,
} as const

export type Glyph = keyof typeof FILL | keyof typeof STROKE

export function G({ name, size, className }: { name: Glyph; size?: number; className?: string }) {
  const filled = name in FILL
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      aria-hidden
      {...(filled
        ? { fill: 'currentColor' }
        : { fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const })}
    >
      {filled ? FILL[name as keyof typeof FILL] : STROKE[name as keyof typeof STROKE]}
    </svg>
  )
}
