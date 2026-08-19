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
