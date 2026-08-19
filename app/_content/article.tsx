import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import SiteHeader from '@/components/SiteHeader'
import AuthorByline from '@/components/AuthorByline'
import TableOfContents from '@/components/TableOfContents'
import PortableTextRenderer from '@/components/PortableTextRenderer'
import BackHome from '@/components/BackHome'
import { GridCard } from '@/components/ArticleCard'
import { getArticleBySlug, getRelatedArticles, getPrevNext } from '@/lib/sanity.queries'
import { urlFor } from '@/lib/sanity.image'
import { deriveToc, deriveExcerpt, readingTimeMinutes } from '@/lib/content'
import { UI, pick, formatDate, localeHref, type Lang } from '@/lib/i18n'
import { C, F } from '@/lib/design'

export async function articleMetadata(lang: Lang, slug: string): Promise<Metadata> {
  const article = await getArticleBySlug(slug)
  if (!article) return {}
  const title = article.seoTitle ?? pick(lang, article.titleEn, article.titleKo)
  const description =
    article.seoDescription ??
    pick(lang, article.excerptEn ?? '', article.excerptKo ?? '') ??
    deriveExcerpt(pick(lang, article.bodyEn, article.bodyKo))
  const og = urlFor(article.featuredImage, 1200)
  return {
    title,
    description,
    alternates: {
      languages: { en: `/articles/${slug}`, ko: `/ko/articles/${slug}` },
    },
    openGraph: { title, description, images: og ? [{ url: og }] : undefined },
  }
}

export default async function ArticleContent({ lang, slug }: { lang: Lang; slug: string }) {
  const article = await getArticleBySlug(slug)
  if (!article) notFound()

  const [related, prevNext] = await Promise.all([
    getRelatedArticles(article.category?.slug ?? '', article._id),
    getPrevNext(article.publishedAt, article._id),
  ])

  const body = pick(lang, article.bodyEn, article.bodyKo)
  const toc = deriveToc(body)
  const minutes = readingTimeMinutes(body, lang)
  const excerpt = pick(lang, article.excerptEn, article.excerptKo) || deriveExcerpt(body)
  const heroImg = urlFor(article.featuredImage, 1600)
  const heroCaption = pick(lang, article.featuredImage?.caption, article.featuredImage?.captionKo)
  const references = pick(lang, article.referencesEn, article.referencesKo)

  return (
    <>
      <SiteHeader lang={lang} />

      {/* Article header — 720px column shared by header, hero, TOC and body */}
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '64px 40px 0' }}>
        <div style={{ fontSize: 11, letterSpacing: '0.14em', color: C.muted62, marginBottom: 20 }}>
          {pick(lang, article.category?.title ?? '', article.category?.titleKo ?? '').toUpperCase()}
        </div>
        <div
          style={{
            fontFamily: F.serif,
            fontSize: lang === 'ko' ? 48 : 52,
            lineHeight: lang === 'ko' ? 1.2 : 1.1,
            fontWeight: 600,
            marginBottom: 22,
          }}
        >
          {pick(lang, article.titleEn, article.titleKo)}
        </div>
        {excerpt && (
          <div
            style={{
              fontFamily: F.serif,
              fontStyle: 'italic',
              fontSize: 20,
              lineHeight: 1.6,
              color: C.dek78,
              marginBottom: 26,
              maxWidth: 640,
            }}
          >
            {excerpt}
          </div>
        )}
        <AuthorByline
          author={article.author}
          lang={lang}
          dateText={formatDate(lang, article.publishedAt)}
          readText={UI.minRead(lang, minutes)}
        />
      </div>

      {/* Hero image + caption */}
      {heroImg && (
        <div style={{ maxWidth: 720, margin: '0 auto', padding: '44px 40px 0' }}>
          <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroImg}
              alt={article.featuredImage?.alt ?? pick(lang, article.titleEn, article.titleKo)}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          {heroCaption && (
            <div
              style={{
                fontFamily: F.sans,
                fontSize: 13,
                color: C.muted52,
                fontStyle: 'italic',
                padding: '14px 4px 0',
                maxWidth: 720,
              }}
            >
              {heroCaption}
            </div>
          )}
        </div>
      )}

      <TableOfContents entries={toc} lang={lang} />

      {/* Body */}
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '56px 40px 0' }}>
        <div>
          <PortableTextRenderer value={body} lang={lang} />

          {/* References */}
          {references && references.length > 0 && (
            <div
              style={{
                marginTop: 56,
                paddingTop: 32,
                borderTop: `1px solid ${C.borderDark}`,
                fontSize: 13,
                color: C.muted55b,
                lineHeight: 1.8,
              }}
            >
              <div style={{ fontSize: 11, letterSpacing: '0.12em', color: C.muted62, marginBottom: 12 }}>
                {pick(lang, UI.references.en, UI.references.ko)}
              </div>
              {references.map((r, i) => (
                <div key={i}>{r}</div>
              ))}
            </div>
          )}

          {/* Related stories — same category, 2-up 16/10 grid */}
          {related.length > 0 && (
            <div style={{ marginTop: 64 }}>
              <div style={{ fontSize: 11, letterSpacing: '0.14em', color: C.muted62, marginBottom: 24 }}>
                {pick(lang, UI.relatedStories.en, UI.relatedStories.ko)}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
                {related.map((a) => (
                  <GridCard key={a._id} a={a} lang={lang} ratio="16/10" />
                ))}
              </div>
            </div>
          )}

          {/* Prev / next */}
          <div
            style={{
              marginTop: 56,
              paddingTop: 28,
              borderTop: `1px solid ${C.borderDark}`,
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 13,
              color: C.muted65,
            }}
          >
            {prevNext.prev ? (
              <Link href={localeHref(lang, `articles/${prevNext.prev.slug}`)}>
                ← {pick(lang, `Previous: ${prevNext.prev.titleEn}`, `이전: ${prevNext.prev.titleKo}`)}
              </Link>
            ) : (
              <span style={{ color: C.muted40 }}>{pick(lang, UI.noPrev.en, UI.noPrev.ko)}</span>
            )}
            {prevNext.next ? (
              <Link href={localeHref(lang, `articles/${prevNext.next.slug}`)}>
                {pick(lang, `Next: ${prevNext.next.titleEn}`, `다음: ${prevNext.next.titleKo}`)} →
              </Link>
            ) : (
              <span style={{ color: C.muted40 }}>{pick(lang, UI.noNext.en, UI.noNext.ko)}</span>
            )}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 820, margin: '64px auto 0', padding: '0 40px 100px' }}>
        <BackHome lang={lang} />
      </div>
    </>
  )
}
