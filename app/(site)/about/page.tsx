import type { Metadata } from 'next'
import AboutContent from '@/app/_content/about'

export const revalidate = 60
export const metadata: Metadata = { title: 'About' }

export default function Page() {
  return <AboutContent lang="en" />
}
