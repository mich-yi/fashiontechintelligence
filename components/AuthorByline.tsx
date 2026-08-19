import { pick, type Lang } from '@/lib/i18n'
import { C } from '@/lib/design'
import { urlFor } from '@/lib/sanity.image'
import type { AuthorDoc } from '@/lib/sanity.queries'

/** Circular headshot; falls back to a neutral disc when the asset is missing. */
export function Avatar({ author, size }: { author?: AuthorDoc; size: number }) {
  const src = author ? urlFor(author.avatar, size * 3) : null
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, background: C.borderDark }}>
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={author?.name ?? ''} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
      )}
    </div>
  )
}

/** Article-header byline: avatar · name · role — date · read time. */
export default function AuthorByline({
  author,
  lang,
  dateText,
  readText,
}: {
  author?: AuthorDoc
  lang: Lang
  dateText: string
  readText: string
}) {
  const name = author ? pick(lang, author.name, author.nameKo) : ''
  const role = author ? pick(lang, author.role ?? '', author.roleKo ?? '') : ''
  return (
    <div
      style={{
        display: 'flex',
        gap: 16,
        alignItems: 'center',
        fontSize: 13,
        letterSpacing: '0.04em',
        color: C.muted60,
        paddingBottom: 40,
        borderBottom: `1px solid ${C.borderDark}`,
      }}
    >
      <Avatar author={author} size={36} />
      <span>{[name, role].filter(Boolean).join(lang === 'ko' ? ' - ' : ' · ')}</span>
      <span style={{ color: C.muted40 }}>—</span>
      <span>
        {dateText} · {readText}
      </span>
    </div>
  )
}
