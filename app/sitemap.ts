import type { MetadataRoute } from 'next'
import { getAllArticleSlugs, getAllCategorySlugs } from '@/lib/sanity.queries'

const BASE = 'https://www.fashiontechintelligence.com'

/** Every real page on the site, in both languages — served at /sitemap.xml. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articleSlugs, categorySlugs] = await Promise.all([getAllArticleSlugs(), getAllCategorySlugs()])

  const staticPaths = ['', '/about', '/archive', '/search']
  const dynamicPaths = [
    ...articleSlugs.map((slug) => `/articles/${slug}`),
    ...categorySlugs.map((slug) => `/categories/${slug}`),
  ]

  const allPaths = [...staticPaths, ...dynamicPaths]

  return allPaths.flatMap((path) => [
    { url: `${BASE}${path}`, lastModified: new Date() },
    { url: `${BASE}/ko${path}`, lastModified: new Date() },
  ])
}
