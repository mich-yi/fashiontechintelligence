import { C } from '@/lib/design'

/** Homepage footer bar: copyright left, tagline right. */
export default function Footer({ copyright, tagline }: { copyright: string; tagline: string }) {
  return (
    <div
      style={{
        padding: '28px 0 48px',
        borderTop: `1px solid ${C.borderDark}`,
        fontSize: 12,
        color: C.muted50,
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      <span>{copyright}</span>
      <span>{tagline}</span>
    </div>
  )
}
