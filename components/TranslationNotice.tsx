import { C } from '@/lib/design'

/** The italic AI-translation disclaimer, from Site Settings. */
export default function TranslationNotice({ text }: { text?: string }) {
  if (!text) return null
  return (
    <div style={{ paddingTop: 32, borderTop: `1px solid ${C.borderDark}` }}>
      <div style={{ fontSize: 12, color: C.muted50b, fontStyle: 'italic', lineHeight: 1.7 }}>{text}</div>
    </div>
  )
}
