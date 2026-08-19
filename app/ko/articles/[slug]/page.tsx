import type { Metadata } from 'next'
import ArticleContent, { articleMetadata } from '@/app/_content/article'
import { getAllArticleSlugs } from '@/lib/sanity.queries'

export const revalidate = 60
export const dynamicParams = true

export async function generateStaticParams() {
  const slugs = await getAllArticleSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  return articleMetadata('ko', slug)
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return <ArticleContent lang="ko" slug={slug} />
}
