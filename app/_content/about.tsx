import { PortableText, type PortableTextComponents } from '@portabletext/react'
import SiteHeader from '@/components/SiteHeader'
import TranslationNotice from '@/components/TranslationNotice'
import BackHome from '@/components/BackHome'
import { Avatar } from '@/components/AuthorByline'
import { getSiteSettingsWithAbout } from '@/lib/sanity.queries'
import { UI, pick, type Lang } from '@/lib/i18n'
import { C, F } from '@/lib/design'

/**
 * About-page Portable Text serializers, matching about.dc.html:
 * - h2 → the small letterspaced Manrope section kicker ("THE BEGINNING" …)
 * - normal → Bodoni 16px/1.85 paragraphs with 14px bottom margin
 * - blockquote → the bordered italic interlude band
 */
function aboutComponents(lang: Lang): PortableTextComponents {
  return {
    block: {
      normal: ({ children }) => (
        <p
          style={{
            fontFamily: F.serif,
            fontSize: lang === 'ko' ? 17 : 16,
            lineHeight: lang === 'ko' ? 1.95 : 1.85,
            color: C.body,
            margin: '0 0 14px',
          }}
        >
          {children}
        </p>
      ),
      h2: ({ children }) => (
        <div
          style={{
            fontFamily: F.sans,
            fontSize: 13,
            letterSpacing: '0.14em',
            color: C.muted58,
            margin: '56px 0 18px',
            textTransform: 'uppercase',
          }}
        >
          {children}
        </div>
      ),
      blockquote: ({ children }) => (
        <div
          style={{
            margin: '56px 0',
            padding: '32px 0',
            borderTop: `1px solid ${C.borderDark}`,
            borderBottom: `1px solid ${C.borderDark}`,
          }}
        >
          <div style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 20, lineHeight: 1.5, color: C.text }}>
            {children}
          </div>
        </div>
      ),
    },
    marks: {
      strong: ({ children }) => <strong>{children}</strong>,
      em: ({ children }) => <em>{children}</em>,
      link: ({ value, children }) => (
        <a href={value?.href} style={{ borderBottom: `1px solid ${C.muted62}` }}>
          {children}
        </a>
      ),
    },
  }
}

export default async function AboutContent({ lang }: { lang: Lang }) {
  const settings = await getSiteSettingsWithAbout()
  const author = settings.defaultAuthor
  const body = pick(lang, settings.aboutBody, settings.aboutBodyKo)
  const disclaimer = pick(lang, settings.translationDisclaimer, settings.translationDisclaimerKo)

  return (
    <>
      <SiteHeader lang={lang} />

      <div style={{ maxWidth: 720, margin: '0 auto', padding: '64px 40px 0' }}>
        <div style={{ fontFamily: F.sans, fontSize: 11, letterSpacing: '0.16em', color: C.muted62, marginBottom: 32 }}>
          {pick(lang, UI.aboutLabel.en, UI.aboutLabel.ko)}
        </div>

        {author && (
          <div
            style={{ display: 'flex', gap: 20, alignItems: 'center', paddingBottom: 40, borderBottom: `1px solid ${C.border22}` }}
          >
            <Avatar author={author} size={56} />
            <div>
              <div style={{ fontFamily: F.serif, fontSize: 17, marginBottom: 3 }}>{pick(lang, author.name, author.nameKo)}</div>
              <div style={{ fontSize: 12, letterSpacing: '0.04em', color: C.muted60 }}>
                {pick(lang, author.role ?? '', author.roleKo ?? '')}
              </div>
            </div>
          </div>
        )}

        {pick(lang, settings.aboutLead, settings.aboutLeadKo) && (
          <div style={{ fontFamily: F.serif, fontSize: 30, lineHeight: 1.3, fontWeight: 500, color: C.text, marginTop: 40 }}>
            {pick(lang, settings.aboutLead, settings.aboutLeadKo)}
          </div>
        )}

        {body && body.length > 0 && (
          <div style={{ marginTop: lang === 'ko' ? 80 : 24 }}>
            <PortableText value={body} components={aboutComponents(lang)} />
          </div>
        )}

        <div style={{ height: 56 }} />
      </div>

      <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 40px 100px' }}>
        <TranslationNotice text={disclaimer} />
        <div style={{ marginTop: 32, paddingTop: 32, borderTop: `1px solid ${C.borderDark}` }}>
          <BackHome lang={lang} />
        </div>
      </div>
    </>
  )
}
