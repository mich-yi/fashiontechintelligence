import Link from 'next/link'
import { UI, pick, localeHref, type Lang } from '@/lib/i18n'
import { C } from '@/lib/design'

/** "← Back to Fashion Tech Intelligence" link used on article/search/about pages. */
export default function BackHome({ lang }: { lang: Lang }) {
  return (
    <Link href={localeHref(lang)} style={{ fontSize: 13, letterSpacing: '0.08em', color: C.sub70 }}>
      ← {pick(lang, UI.backHome.en, UI.backHome.ko)}
    </Link>
  )
}
