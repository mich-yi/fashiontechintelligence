import type { Metadata } from 'next'
import LocaleChrome from '@/components/LocaleChrome'

export const metadata: Metadata = {
  title: { default: 'Fashion Tech Intelligence', template: '%s | Fashion Tech Intelligence' },
  description: '패션, AI, 데이터가 만나는 곳',
  icons: { icon: '/logo.png' },
}

export default function KoreanLayout({ children }: { children: React.ReactNode }) {
  return <LocaleChrome lang="ko">{children}</LocaleChrome>
}
