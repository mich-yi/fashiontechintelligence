import Link from 'next/link'
import { pick, formatDate, localeHref, type Lang } from '@/lib/i18n'
import { C, F } from '@/lib/design'
import { urlFor } from '@/lib/sanity.image'
import type { ArticleCardData } from '@/lib/sanity.queries'

const catLabel = (a: ArticleCardData, lang: Lang) =>
  pick(lang, a.category?.title ?? '', a.category?.titleKo ?? a.category?.title ?? '').toUpperCase()

/** Homepage "Latest Stories" numbered row (01–04). */
export function ListCard({ a, index, lang, last }: { a: ArticleCardData; index: number; lang: Lang; last?: boolean }) {
  return (
    <Link
      href={localeHref(lang, `articles/${a.slug}`)}
      style={{
        display: 'flex',
        gap: 16,
        padding: '18px 0',
        borderBottom: last ? 'none' : `1px solid ${C.borderDark}`,
      }}
    >
      <div style={{ fontFamily: F.serif, fontSize: 22, color: C.muted50 }}>{String(index).padStart(2, '0')}</div>
      <div>
        <div style={{ fontSize: 10, letterSpacing: '0.1em', color: C.muted55, marginBottom: 6 }}>{catLabel(a, lang)}</div>
        <div style={{ fontFamily: F.serif, fontSize: 19, lineHeight: 1.3 }}>{pick(lang, a.titleEn, a.titleKo)}</div>
      </div>
    </Link>
  )
}

/**
 * Image card. Homepage Editor's Picks use 4/3 images (20px titles);
 * article-page Related Stories use 16/10 (19px titles) — both from the design.
 */
export function GridCard({ a, lang, ratio = '4/3' }: { a: ArticleCardData; lang: Lang; ratio?: '4/3' | '16/10' }) {
  const src = urlFor(a.featuredImage, 900)
  return (
    <Link href={localeHref(lang, `articles/${a.slug}`)} style={{ display: 'block' }}>
      <div style={{ width: '100%', aspectRatio: ratio === '4/3' ? '4/3' : '16/10', overflow: 'hidden', marginBottom: 14, background: C.borderDark }}>
        {src && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={a.featuredImage?.alt ?? pick(lang, a.titleEn, a.titleKo)}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        )}
      </div>
      <div style={{ fontSize: 10, letterSpacing: '0.1em', color: ratio === '4/3' ? C.muted55 : C.muted55b, marginBottom: 6 }}>
        {catLabel(a, lang)}
      </div>
      <div style={{ fontFamily: F.serif, fontSize: ratio === '4/3' ? 20 : 19, lineHeight: 1.3 }}>
        {pick(lang, a.titleEn, a.titleKo)}
      </div>
    </Link>
  )
}

/** Archive/category 3-column row: date · category · title. */
export function RowCard({ a, lang }: { a: ArticleCardData; lang: Lang }) {
  return (
    <Link
      href={localeHref(lang, `articles/${a.slug}`)}
      style={{
        display: 'grid',
        gridTemplateColumns: '110px 200px 1fr',
        alignItems: 'baseline',
        gap: 24,
        padding: '22px 0',
        borderBottom: `1px solid ${C.borderDark}`,
      }}
    >
      <span style={{ fontSize: 12, color: C.muted55 }}>{formatDate(lang, a.publishedAt, true)}</span>
      <span style={{ fontSize: 11, letterSpacing: '0.08em', color: C.muted62 }}>{catLabel(a, lang)}</span>
      <span style={{ fontFamily: F.serif, fontSize: 22 }}>{pick(lang, a.titleEn, a.titleKo)}</span>
    </Link>
  )
}
