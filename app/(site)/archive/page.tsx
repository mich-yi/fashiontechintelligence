import type { Metadata } from 'next'
import ArchiveContent from '@/app/_content/archive'

export const revalidate = 60
export const metadata: Metadata = { title: 'Categories & Archive' }

export default function Page() {
  return <ArchiveContent lang="en" activeSlug={null} />
}
