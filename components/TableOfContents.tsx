import { UI, pick, type Lang } from '@/lib/i18n'
import { C, F } from '@/lib/design'
import type { TocEntry } from '@/lib/content'

/** "IN THIS ARTICLE" — anchor list derived from the body's h2 blocks. */
export default function TableOfContents({ entries, lang }: { entries: TocEntry[]; lang: Lang }) {
  if (!entries.length) return null
  return (
    <div style={{ maxWidth: 720, margin: '56px auto 0', padding: '0 40px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ fontSize: 11, letterSpacing: '0.14em', color: C.muted62, marginBottom: 22, textAlign: 'left' }}>
        {pick(lang, UI.inThisArticle.en, UI.inThisArticle.ko)}
      </div>
      {entries.map((e) => (
        <a
          key={e.id}
          href={`#${e.id}`}
          className="toc-link"
          style={{
            fontFamily: F.serif,
            fontSize: 15,
            color: C.toc80,
            lineHeight: 1.4,
            padding: '16px 0',
            borderBottom: `1px solid ${C.borderDark}`,
            textAlign: 'left',
          }}
        >
          {e.text}
        </a>
      ))}
    </div>
  )
}
