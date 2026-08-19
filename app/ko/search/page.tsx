import type { Metadata } from 'next'
import SearchContent from '@/app/_content/search'

export const revalidate = 60
export const metadata: Metadata = { title: 'Search' }

export default function Page() {
  return <SearchContent lang="ko" />
}
