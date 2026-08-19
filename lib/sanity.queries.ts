import { groq } from 'next-sanity'
import { fetchSanity } from './sanity.client'
import type { PortableTextBlock } from '@portabletext/react'

/* ---------- Types ---------- */

export interface SanityImageRef {
  asset?: { _ref: string }
  alt?: string
  caption?: string
  captionKo?: string
  hotspot?: unknown
}

export interface CategoryDoc {
  _id: string
  title: string
  titleKo: string
  slug: string
  order?: number
}

export interface AuthorDoc {
  name: string
  nameKo: string
  role?: string
  roleKo?: string
  avatar?: SanityImageRef
}

export interface ArticleCardData {
  _id: string
  titleEn: string
  titleKo: string
  slug: string
  publishedAt: string
  category: { title: string; titleKo: string; slug: string }
  featuredImage?: SanityImageRef
  excerptEn?: string
  excerptKo?: string
  bodyWordCount?: number
}

export interface ArticleFull extends ArticleCardData {
  bodyEn: PortableTextBlock[]
  bodyKo: PortableTextBlock[]
  referencesEn?: string[]
  referencesKo?: string[]
  author?: AuthorDoc
  seoTitle?: string
  seoDescription?: string
}

export interface SiteSettings {
  siteTitle?: string
  tagline?: string
  taglineKo?: string
  defaultAuthor?: AuthorDoc
  translationDisclaimer?: string
  translationDisclaimerKo?: string
  footerCopyright?: string
}

export interface SiteSettingsWithAbout extends SiteSettings {
  aboutLead?: string
  aboutLeadKo?: string
  aboutBody?: PortableTextBlock[]
  aboutBodyKo?: PortableTextBlock[]
}

/* ---------- Fragments ---------- */

const CARD_FIELDS = groq`
  _id,
  titleEn,
  titleKo,
  "slug": slug.current,
  publishedAt,
  excerptEn,
  excerptKo,
  featuredImage,
  category->{ title, titleKo, "slug": slug.current },
  "bodyWordCount": length(pt::text(bodyEn))
`

const AUTHOR_FIELDS = groq`{ name, nameKo, role, roleKo, avatar }`

/* ---------- Queries ---------- */

interface HomepageRaw {
  featured: ArticleCardData | null
  fallbackFeatured: ArticleCardData | null
  latest: ArticleCardData[]
  picks: ArticleCardData[]
}

export interface HomepageData {
  featured: ArticleCardData | null
  latest: ArticleCardData[]
  picks: ArticleCardData[]
}

export async function getHomepageData(): Promise<HomepageData> {
  const d = await fetchSanity<HomepageRaw>(
    groq`{
      "featured": *[_type == "article" && featured == true] | order(publishedAt desc)[0]{ ${CARD_FIELDS} },
      "fallbackFeatured": *[_type == "article"] | order(publishedAt desc)[0]{ ${CARD_FIELDS} },
      "latest": *[_type == "article"] | order(publishedAt desc)[0...5]{ ${CARD_FIELDS} },
      "picks": *[_type == "article"] | order(publishedAt desc)[0...12]{ ${CARD_FIELDS} }
    }`,
    {},
    { featured: null, fallbackFeatured: null, latest: [], picks: [] }
  )

  const featured: ArticleCardData | null = d.featured ?? d.fallbackFeatured ?? null
  // Latest Stories = 4 most recent excluding the featured one (matches current homepage).
  const latest = (d.latest ?? []).filter((a) => a._id !== featured?._id).slice(0, 4)
  // Editor's Picks = 3 most recent from categories not already shown above (matches the
  // current hand-picked spread of distinct categories as closely as automation allows).
  const used = new Set([featured?._id, ...latest.map((a) => a._id)])
  const picks: ArticleCardData[] = (d.picks ?? []).filter((a) => !used.has(a._id)).slice(0, 3)
  const fill = (d.picks ?? []).filter((a) => !used.has(a._id) && !picks.includes(a))
  while (picks.length < 3 && fill.length) picks.push(fill.shift() as ArticleCardData)
  return { featured, latest, picks }
}

export async function getAllArticleCards(): Promise<ArticleCardData[]> {
  return fetchSanity(
    groq`*[_type == "article"] | order(publishedAt desc){ ${CARD_FIELDS} }`,
    {},
    []
  )
}

export async function getArticleBySlug(slug: string): Promise<ArticleFull | null> {
  return fetchSanity(
    groq`*[_type == "article" && slug.current == $slug][0]{
      ${CARD_FIELDS},
      bodyEn,
      bodyKo,
      referencesEn,
      referencesKo,
      seoTitle,
      seoDescription,
      "author": coalesce(author->${AUTHOR_FIELDS}, *[_type == "siteSettings"][0].defaultAuthor->${AUTHOR_FIELDS})
    }`,
    { slug },
    null
  )
}

export async function getRelatedArticles(categorySlug: string, excludeId: string): Promise<ArticleCardData[]> {
  return fetchSanity(
    groq`*[_type == "article" && category->slug.current == $categorySlug && _id != $excludeId]
      | order(publishedAt desc)[0...2]{ ${CARD_FIELDS} }`,
    { categorySlug, excludeId },
    []
  )
}

export async function getPrevNext(publishedAt: string, id: string) {
  return fetchSanity<{
    prev: { titleEn: string; titleKo: string; slug: string } | null
    next: { titleEn: string; titleKo: string; slug: string } | null
  }>(
    groq`{
      "prev": *[_type == "article" && (publishedAt < $p || (publishedAt == $p && _id < $id))] | order(publishedAt desc)[0]{ titleEn, titleKo, "slug": slug.current },
      "next": *[_type == "article" && (publishedAt > $p || (publishedAt == $p && _id > $id))] | order(publishedAt asc)[0]{ titleEn, titleKo, "slug": slug.current }
    }`,
    { p: publishedAt, id },
    { prev: null, next: null }
  )
}

export async function getCategories(): Promise<CategoryDoc[]> {
  return fetchSanity(
    groq`*[_type == "category"] | order(coalesce(order, 999) asc, _createdAt asc){
      _id, title, titleKo, "slug": slug.current, order
    }`,
    {},
    []
  )
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return fetchSanity(
    groq`*[_type == "siteSettings"][0]{
      siteTitle, tagline, taglineKo,
      translationDisclaimer, translationDisclaimerKo, footerCopyright,
      defaultAuthor->${AUTHOR_FIELDS}
    }`,
    {},
    {}
  )
}

export async function getAllArticleSlugs(): Promise<string[]> {
  return fetchSanity(groq`*[_type == "article"].slug.current`, {}, [])
}

export async function getAllCategorySlugs(): Promise<string[]> {
  return fetchSanity(groq`*[_type == "category"].slug.current`, {}, [])
}

export async function getSiteSettingsWithAbout(): Promise<SiteSettingsWithAbout> {
  return fetchSanity(
    groq`*[_type == "siteSettings"][0]{
      siteTitle, tagline, taglineKo,
      translationDisclaimer, translationDisclaimerKo, footerCopyright,
      aboutLead, aboutLeadKo, aboutBody, aboutBodyKo,
      defaultAuthor->${AUTHOR_FIELDS}
    }`,
    {},
    {}
  )
}
