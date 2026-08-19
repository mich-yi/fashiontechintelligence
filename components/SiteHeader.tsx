import Link from 'next/link'
import LangSwitch from './LangSwitch'
import { UI, pick, localeHref, type Lang } from '@/lib/i18n'
import { C, F } from '@/lib/design'

function Nav({ lang, gap }: { lang: Lang; gap: number }) {
  return (
    <nav
      style={{
        display: 'flex',
        gap,
        fontSize: 12,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: gap === 32 ? C.nav78 : C.nav80,
      }}
    >
      <Link href={localeHref(lang, 'archive')}>{pick(lang, UI.nav.categories.en, UI.nav.categories.ko)}</Link>
      <Link href={localeHref(lang, 'search')}>{pick(lang, UI.nav.search.en, UI.nav.search.ko)}</Link>
      <Link href={localeHref(lang, 'about')}>{pick(lang, UI.nav.about.en, UI.nav.about.ko)}</Link>
    </nav>
  )
}

/**
 * Homepage masthead: nav row on top, then the centered 80px Voire wordmark
 * with the italic Bodoni tagline — copied from index.dc.html.
 */
export function HomeHeader({ lang, tagline }: { lang: Lang; tagline: string }) {
  return (
    <>
      <div style={{ padding: '26px 72px', textAlign: 'center', borderBottom: `1px solid ${C.borderLight}` }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 12,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: C.nav78,
          }}
        >
          <Nav lang={lang} gap={32} />
          <LangSwitch lang={lang} />
        </div>
      </div>

      <div style={{ padding: '48px 72px 40px', textAlign: 'center', borderBottom: `1px solid ${C.borderLight}` }}>
        <Link
          href={localeHref(lang)}
          style={{
            display: 'block',
            fontFamily: F.wordmark,
            fontSize: 80,
            lineHeight: 1.05,
            fontWeight: 200,
            letterSpacing: '0.01em',
          }}
        >
          Fashion Tech
          <br />
          Intelligence
        </Link>
        <div style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 20, color: C.sub70, marginTop: 22 }}>
          {tagline}
        </div>
      </div>
    </>
  )
}

/** Compact single-row header used on every non-homepage page. */
export default function SiteHeader({ lang }: { lang: Lang }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '26px 56px',
        borderBottom: `1px solid ${C.borderLight}`,
        flexWrap: 'wrap',
        gap: 16,
      }}
    >
      <Link href={localeHref(lang)} style={{ fontFamily: F.wordmark, fontSize: 24, letterSpacing: '0.01em' }}>
        Fashion Tech Intelligence
      </Link>
      <div style={{ display: 'flex', alignItems: 'center', gap: 36, flexWrap: 'wrap' }}>
        <Nav lang={lang} gap={28} />
        <LangSwitch lang={lang} />
      </div>
    </div>
  )
}
