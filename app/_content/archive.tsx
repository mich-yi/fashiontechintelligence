import Link from 'next/link'
import { notFound } from 'next/navigation'
import SiteHeader from '@/components/SiteHeader'
import CategoryChips from '@/components/CategoryChips'
import { RowCard } from '@/components/ArticleCard'
import { Avatar } from '@/components/AuthorByline'
import { getAllArticleCards, getCategories, getSiteSettings } from '@/lib/sanity.queries'
import { UI, pick, localeHref, type Lang } from '@/lib/i18n'
import { C, F } from '@/lib/design'

/**
 * Shared by both /archive (activeSlug = null, shows everything) and
 * /categories/[slug] (activeSlug = that category, filters the list) — the
 * two pages render identically apart from which rows are shown and which
 * chip is highlighted.
 */
export default async function ArchiveContent({ lang, activeSlug }: { lang: Lang; activeSlug: string | null }) {
  const [articles, categories, settings] = await Promise.all([
    getAllArticleCards(),
    getCategories(),
    getSiteSettings(),
  ])

  if (activeSlug && !categories.some((c) => c.slug === activeSlug)) notFound()

  const rows = activeSlug ? articles.filter((a) => a.category?.slug === activeSlug) : articles
  const author = settings.defaultAuthor

  return (
    <>
      <SiteHeader lang={lang} />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '64px 40px 100px' }}>
        <div style={{ fontFamily: F.serif, fontSize: 40, marginBottom: 14 }}>
          {pick(lang, UI.archiveTitle.en, UI.archiveTitle.ko)}
        </div>
        <div style={{ fontSize: 14, color: C.muted65, marginBottom: 40, maxWidth: 640, lineHeight: 1.6 }}>
          {pick(lang, UI.archiveSub.en, UI.archiveSub.ko)}
        </div>

        <CategoryChips categories={categories} lang={lang} activeSlug={activeSlug} />

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {rows.map((a) => (
            <RowCard key={a._id} a={a} lang={lang} />
          ))}
          {rows.length === 0 && (
            <div style={{ padding: '40px 0', color: C.muted55, fontSize: 14 }}>
              {pick(lang, UI.noStoriesInCategory.en, UI.noStoriesInCategory.ko)}
            </div>
          )}
        </div>

        {author && (
          <Link
            href={localeHref(lang, 'about')}
            style={{ display: 'flex', gap: 24, alignItems: 'center', marginTop: 56, paddingTop: 36, borderTop: `1px solid ${C.borderLight}` }}
          >
            <Avatar author={author} size={64} />
            <div style={{ fontSize: 13, color: C.muted65 }}>
              <span style={{ fontFamily: F.serif, fontSize: 16, color: C.text }}>{pick(lang, author.name, author.nameKo)}</span>
              {' — '}
              {pick(lang, author.role ?? '', author.roleKo ?? '')}
            </div>
          </Link>
        )}
      </div>
    </>
  )
}
