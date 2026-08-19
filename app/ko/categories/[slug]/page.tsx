import type { Metadata } from 'next'
import ArchiveContent from '@/app/_content/archive'
import { getCategories, getAllCategorySlugs } from '@/lib/sanity.queries'

export const revalidate = 60
export const dynamicParams = true

export async function generateStaticParams() {
  const slugs = await getAllCategorySlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const categories = await getCategories()
  const cat = categories.find((c) => c.slug === slug)
  return { title: cat ? cat.titleKo : 'Category' }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return <ArchiveContent lang="ko" activeSlug={slug} />
}
