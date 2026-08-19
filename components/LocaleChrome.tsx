import { C, F } from '@/lib/design'
import type { Lang } from '@/lib/i18n'
import UnderConstructionBanner from './UnderConstructionBanner'

/**
 * Fonts and base styles copied from the approved .dc.html files: the same
 * Google Fonts stylesheet (Bodoni Moda + Manrope) and a local @font-face for
 * Voire Display ExtraLight, plus the shared <style> block (dark background,
 * inherit-colored links, the site-wide soft-fade hover, selection highlight).
 *
 * <html>/<body> live in app/layout.tsx (Next.js only allows one pair per
 * app, and /studio needs that root layout too, outside this locale chrome).
 */
const GLOBAL_CSS = `
  @font-face {
    font-family: 'Voire Display ExtraLight';
    src: url('/fonts/VoireDisplay-ExtraLight.ttf');
    font-weight: 200;
    font-display: swap;
  }
  html { background: ${C.bg}; }
  body { margin: 0; background: ${C.bg}; }
  a { color: inherit; text-decoration: none; transition: color .25s ease, opacity .25s ease; }
  a:hover { color: ${C.muted62}; opacity: 0.7; }
  button { transition: opacity .25s ease, color .25s ease; }
  button:hover { opacity: 0.7; }
  p { margin: 0; }
  h2 { margin: 0; }
  ::selection { background: ${C.muted62}; color: #0a0a0a; }
  .toc-link:hover { color: ${C.text} !important; }
  input::placeholder { color: ${C.muted45}; }
`

export default function LocaleChrome({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&family=Manrope:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <style dangerouslySetInnerHTML={{ __html: GLOBAL_CSS }} />
      <div style={{ background: C.bg, color: C.text, fontFamily: F.sans, minHeight: '100vh' }}>
        <UnderConstructionBanner lang={lang} />
        {children}
      </div>
    </>
  )
}
