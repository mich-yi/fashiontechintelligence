import { PortableText, type PortableTextBlock, type PortableTextComponents } from '@portabletext/react'
import { C, F } from '@/lib/design'
import { urlFor } from '@/lib/sanity.image'
import { pick, type Lang } from '@/lib/i18n'

/**
 * Renders bodyEn / bodyKo with the exact typography of the approved article
 * template:
 *  - body 16px, line-height 1.85 (EN) / 17px, 1.95 (KO — per about/article KO styles)
 *  - h2 section headings 22px EN / 21px KO, weight 600, anchor ids s1..sN for the TOC
 *  - blockquote → the left-border italic pull quote
 *  - image → <figure> + italic caption, as in the Voice-First article
 * Container is a flex column with 26px gap, exactly as the source markup.
 */
export default function PortableTextRenderer({
  value,
  lang,
}: {
  value: PortableTextBlock[]
  lang: Lang
}) {
  let h2Count = 0

  const components: PortableTextComponents = {
    block: {
      normal: ({ children }) => <p style={{ margin: 0 }}>{children}</p>,
      h2: ({ children }) => {
        h2Count += 1
        return (
          <h2
            id={`s${h2Count}`}
            style={{
              fontFamily: F.serif,
              fontSize: lang === 'ko' ? 21 : 22,
              fontWeight: 600,
              color: C.text,
              margin: 0,
              scrollMarginTop: 24,
            }}
          >
            {children}
          </h2>
        )
      },
      blockquote: ({ children }) => (
        <div style={{ borderLeft: `2px solid ${C.muted62}`, padding: '6px 0 6px 28px', margin: '12px 0' }}>
          <div
            style={{
              fontFamily: F.serif,
              fontStyle: 'italic',
              fontSize: lang === 'ko' ? 21 : 20,
              lineHeight: lang === 'ko' ? 1.6 : 1.5,
              color: C.text,
            }}
          >
            {children}
          </div>
        </div>
      ),
    },
    list: {
      bullet: ({ children }) => <ul style={{ margin: 0, paddingLeft: 24 }}>{children}</ul>,
      number: ({ children }) => <ol style={{ margin: 0, paddingLeft: 24 }}>{children}</ol>,
    },
    listItem: {
      bullet: ({ children }) => <li style={{ marginBottom: 8 }}>{children}</li>,
      number: ({ children }) => <li style={{ marginBottom: 8 }}>{children}</li>,
    },
    marks: {
      strong: ({ children }) => <strong>{children}</strong>,
      em: ({ children }) => <em>{children}</em>,
      link: ({ value: v, children }) => (
        <a
          href={v?.href}
          target={v?.href?.startsWith('http') ? '_blank' : undefined}
          rel="noopener noreferrer"
          style={{ borderBottom: `1px solid ${C.muted62}` }}
        >
          {children}
        </a>
      ),
    },
    types: {
      image: ({ value: img }: { value: any }) => {
        const src = urlFor(img, 1440)
        if (!src) return null
        const caption = pick(lang, img.caption, img.captionKo)
        return (
          <figure style={{ margin: '8px 0' }}>
            <div style={{ width: '100%', overflow: 'hidden', background: '#fff' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={img.alt ?? caption ?? ''} style={{ width: '100%', display: 'block' }} />
            </div>
            {caption && (
              <figcaption
                style={{ fontFamily: F.sans, fontSize: 13, fontStyle: 'italic', color: C.muted52, marginTop: 12 }}
              >
                {caption}
              </figcaption>
            )}
          </figure>
        )
      },
      divider: () => <div style={{ borderTop: `1px solid ${C.borderDark}` }} />,
    },
  }

  return (
    <div
      style={{
        fontFamily: F.serif,
        fontSize: lang === 'ko' ? 17 : 16,
        lineHeight: lang === 'ko' ? 1.95 : 1.85,
        color: C.body,
        display: 'flex',
        flexDirection: 'column',
        gap: 26,
      }}
    >
      <PortableText value={value} components={components} />
    </div>
  )
}
