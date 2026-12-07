import { HomeHeader } from '@/components/SiteHeader'
import { ListCard, GridCard } from '@/components/ArticleCard'
import EditorTeaser from '@/components/EditorTeaser'
import Footer from '@/components/Footer'
import { getHomepageData, getSiteSettings } from '@/lib/sanity.queries'
import { urlFor } from '@/lib/sanity.image'
import { readingTimeFromWordCount } from '@/lib/content'
import { UI, pick, localeHref, type Lang } from '@/lib/i18n'
import { C, F } from '@/lib/design'
import Link from 'next/link'

const BASE = 'https://www.fashiontechintelligence.com'

/**
 * WebSite structured data — tells search engines explicitly "this URL is
 * the canonical homepage for Fashion Tech Intelligence," which helps a
 * brand-name search surface the homepage rather than a subpage like /about.
 */
function WebsiteJsonLd({ lang }: { lang: Lang }) {
  const url = lang === 'ko' ? `${BASE}/ko` : BASE
  const json = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Fashion Tech Intelligence',
    url,
    inLanguage: lang,
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />
}

export default async function HomeContent({ lang }: { lang: Lang }) {
  const [{ featured, latest, picks }, settings] = await Promise.all([getHomepageData(), getSiteSettings()])

  const tagline = pick(lang, settings.tagline ?? 'Where Fashion, AI & Data Meet', settings.taglineKo ?? '')
  const heroImg = featured ? urlFor(featured.featuredImage, 1600) : null
  const author = settings.defaultAuthor

  return (
    <>
      <WebsiteJsonLd lang={lang} />
      <HomeHeader lang={lang} tagline={tagline} />

      <div style={{ maxWidth: 1320, margin: '0 auto', padding: '0 40px' }}>
        {/* Featured | divider | Latest Stories — 2fr 1px 1fr with a real bordered
            middle column, exactly as index.dc.html */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1px 1fr', gap: 0, padding: '56px 0' }}>
          <div style={{ paddingRight: 56 }}>
            {featured && (
              <>
                <div style={{ fontSize: 11, letterSpacing: '0.14em', color: C.muted62, marginBottom: 16 }}>
                  {pick(lang, UI.featured.en, UI.featured.ko)} —{' '}
                  {pick(lang, featured.category?.title ?? '', featured.category?.titleKo ?? '').toUpperCase()}
                </div>
                <Link href={localeHref(lang, `articles/${featured.slug}`)} style={{ display: 'block' }}>
                  <div style={{ fontFamily: F.serif, fontSize: 44, lineHeight: 1.14, fontWeight: 600, marginBottom: 20 }}>
                    {pick(lang, featured.titleEn, featured.titleKo)}
                  </div>
                </Link>
                <div
                  style={{
                    fontFamily: F.serif,
                    fontStyle: 'italic',
                    fontSize: 18,
                    lineHeight: 1.6,
                    color: C.nav78,
                    marginBottom: 22,
                    maxWidth: 560,
                  }}
                >
                  {pick(lang, featured.excerptEn ?? '', featured.excerptKo ?? '')}
                </div>
                <Link
                  href={localeHref(lang, `articles/${featured.slug}`)}
                  style={{ display: 'block', width: '100%', aspectRatio: '16/9', overflow: 'hidden', marginBottom: 20, background: C.borderDark }}
                >
                  {heroImg && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={heroImg}
                      alt={featured.featuredImage?.alt ?? pick(lang, featured.titleEn, featured.titleKo)}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  )}
                </Link>
                <div style={{ fontSize: 13, letterSpacing: '0.06em', color: C.muted60 }}>
                  {author && (
                    lang === 'ko'
                      ? `${author.nameKo} · ${author.roleKo ?? ''} · ${UI.minRead('ko', readingTimeFromWordCount(featured.bodyWordCount))}`
                      : `By ${author.name} · ${author.role ?? ''} · ${UI.minRead('en', readingTimeFromWordCount(featured.bodyWordCount))}`
                  )}
                </div>
              </>
            )}
          </div>

          {/* the visible vertical divider column */}
          <div style={{ background: C.borderLight }} />

          <div style={{ paddingLeft: 56 }}>
            <div style={{ fontSize: 11, letterSpacing: '0.14em', color: C.muted62, marginBottom: 20 }}>
              {pick(lang, UI.latestStories.en, UI.latestStories.ko)}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {latest.map((a, i) => (
                <ListCard key={a._id} a={a} index={i + 1} lang={lang} last={i === latest.length - 1} />
              ))}
            </div>
          </div>
        </div>

        {/* Editor's Picks — 3-col grid, 4/3 images */}
        <div style={{ padding: '36px 0 56px', borderTop: `1px solid ${C.borderLight}` }}>
          <div style={{ fontSize: 11, letterSpacing: '0.14em', color: C.muted62, marginBottom: 20 }}>
            {pick(lang, UI.editorsPicks.en, UI.editorsPicks.ko)}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40 }}>
            {picks.map((a) => (
              <GridCard key={a._id} a={a} lang={lang} ratio="4/3" />
            ))}
          </div>
        </div>

        <EditorTeaser author={author} lang={lang} />

        <Footer
          copyright={settings.footerCopyright ?? '© 2026 Fashion Tech Intelligence'}
          tagline={settings.tagline ?? 'Where Fashion, AI & Data Meet'}
        />
      </div>
    </>
  )
}
