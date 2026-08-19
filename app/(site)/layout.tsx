import type { Metadata } from 'next'
import LocaleChrome from '@/components/LocaleChrome'

export const metadata: Metadata = {
  title: { default: 'Fashion Tech Intelligence', template: '%s | Fashion Tech Intelligence' },
  description: 'Where Fashion, AI & Data Meet',
  icons: { icon: '/logo.png' },
}

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <LocaleChrome lang="en">{children}</LocaleChrome>
}
