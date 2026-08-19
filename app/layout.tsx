import type { Metadata } from 'next'
import { C } from '@/lib/design'

export const metadata: Metadata = {
  title: 'Fashion Tech Intelligence',
  description: 'Where Fashion, AI & Data Meet',
}

/**
 * The one true <html>/<body> for the whole app — required by Next.js on
 * every route, including /studio which sits outside app/[lang]. Locale-
 * specific fonts and metadata are layered on by app/[lang]/layout.tsx;
 * /studio brings its own styling via Sanity's UI, so it just needs a plain
 * dark background here to avoid a white flash before Studio mounts.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: C.bg }} suppressHydrationWarning>{children}</body>
    </html>
  )
}
