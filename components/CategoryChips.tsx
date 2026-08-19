import Link from 'next/link'
import { C } from '@/lib/design'
import { localeHref, type Lang } from '@/lib/i18n'
import type { CategoryDoc } from '@/lib/sanity.queries'

/**
 * The filter pills from archive.dc.html, upgraded from client-state filters to
 * real indexable links (per the migration brief): ALL → /archive, each
 * category → /categories/[slug]. Active/inactive styling is verbatim.
 */
export default function CategoryChips({
  categories,
  lang,
  activeSlug,
}: {
  categories: CategoryDoc[]
  lang: Lang
  activeSlug: string | null // null = ALL
}) {
  const chip = (active: boolean): React.CSSProperties => ({
    fontSize: 11,
    letterSpacing: '0.08em',
    padding: '8px 16px',
    border: `1px solid ${active ? C.muted62 : C.borderLight}`,
    color: active ? C.muted62 : 'oklch(75% 0.01 90)',
    cursor: 'pointer',
  })

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 10,
        marginBottom: 52,
        paddingBottom: 40,
        borderBottom: `1px solid ${C.borderDark}`,
      }}
    >
      <Link href={localeHref(lang, 'archive')} style={chip(activeSlug === null)}>
        ALL
      </Link>
      {categories.map((c) => (
        <Link key={c._id} href={localeHref(lang, `categories/${c.slug}`)} style={chip(activeSlug === c.slug)}>
          {c.title}
        </Link>
      ))}
    </div>
  )
}
