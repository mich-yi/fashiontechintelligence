import type { PortableTextBlock } from '@portabletext/react'
import type { Lang } from './i18n'

/** Plain text of a Portable Text array. */
export function toPlainText(blocks: PortableTextBlock[] | undefined): string {
  if (!blocks) return ''
  return blocks
    .map((b: any) =>
      b._type === 'block' && Array.isArray(b.children)
        ? b.children.map((c: any) => c.text ?? '').join('')
        : ''
    )
    .join('\n')
}

/** Reading time. EN ~200 wpm by words; KO ~500 chars/min (space-delimited word counts undercount Korean). */
export function readingTimeMinutes(blocks: PortableTextBlock[] | undefined, lang: Lang): number {
  const text = toPlainText(blocks)
  if (!text) return 1
  const units = lang === 'ko' ? text.replace(/\s/g, '').length / 500 : text.split(/\s+/).filter(Boolean).length / 200
  return Math.max(1, Math.round(units))
}

/** Reading time from a precomputed English word count (used on card queries). */
export function readingTimeFromWordCount(chars: number | undefined): number {
  if (!chars) return 1
  return Math.max(1, Math.round(chars / 5 / 200)) // pt::text length is characters; ~5 chars/word EN
}

export interface TocEntry {
  text: string
  id: string
}

/** Derive the "IN THIS ARTICLE" list from h2 blocks — ids match PortableTextRenderer. */
export function deriveToc(blocks: PortableTextBlock[] | undefined): TocEntry[] {
  if (!blocks) return []
  let n = 0
  return blocks
    .filter((b: any) => b._type === 'block' && b.style === 'h2')
    .map((b: any) => {
      n += 1
      return { text: b.children?.map((c: any) => c.text ?? '').join('') ?? '', id: `s${n}` }
    })
}

/** First-paragraph excerpt fallback (dek + SEO description). */
export function deriveExcerpt(blocks: PortableTextBlock[] | undefined, max = 160): string {
  const first = (blocks ?? []).find((b: any) => b._type === 'block' && (b.style ?? 'normal') === 'normal') as any
  const text = first?.children?.map((c: any) => c.text ?? '').join('') ?? ''
  return text.length > max ? text.slice(0, max - 1).trimEnd() + '…' : text
}
