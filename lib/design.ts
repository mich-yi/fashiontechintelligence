/**
 * Design tokens copied VERBATIM from the approved .dc.html files.
 * Do not convert oklch values to hex — rounding shifts them (per handoff §8).
 */
export const C = {
  bg: 'oklch(9% 0.002 90)',
  text: 'oklch(96% 0.004 90)',
  body: 'oklch(88% 0.004 90)',
  muted62: 'oklch(62% 0.01 90)',
  muted65: 'oklch(65% 0.01 90)',
  muted60: 'oklch(60% 0.01 90)',
  muted55: 'oklch(55% 0.01 90)',
  muted55b: 'oklch(55% 0.008 90)',
  muted50: 'oklch(50% 0.01 90)',
  muted50b: 'oklch(50% 0.008 90)',
  muted52: 'oklch(52% 0.008 90)',
  muted58: 'oklch(58% 0.012 90)',
  muted40: 'oklch(40% 0.005 90)',
  muted45: 'oklch(45% 0.01 90)',
  nav78: 'oklch(78% 0.01 90)',
  nav80: 'oklch(80% 0.01 90)',
  dek78: 'oklch(78% 0.005 90)',
  toc80: 'oklch(80% 0.006 90)',
  sub70: 'oklch(70% 0.01 90)',
  borderLight: 'oklch(30% 0.01 90)', // header/footer rules
  borderDark: 'oklch(24% 0.005 90)', // in-content dividers
  border22: 'oklch(22% 0.005 90)',
} as const

export const F = {
  wordmark: "'Voire Display ExtraLight','Voire Display ExtraLight Fallback',sans-serif",
  serif: "'Bodoni Moda',serif",
  sans: "'Manrope',sans-serif",
} as const

/** Section label — the small letterspaced uppercase kicker used everywhere. */
export const kicker: React.CSSProperties = {
  fontSize: 11,
  letterSpacing: '0.14em',
  color: C.muted62,
}
