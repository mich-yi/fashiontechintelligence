import Link from 'next/link'
import { UI, pick, localeHref, type Lang } from '@/lib/i18n'
import { C, F } from '@/lib/design'
import { Avatar } from './AuthorByline'
import type { AuthorDoc } from '@/lib/sanity.queries'

/** Homepage "About the Editor" band (88px avatar). */
export default function EditorTeaser({ author, lang }: { author?: AuthorDoc; lang: Lang }) {
  if (!author) return null
  return (
    <Link
      href={localeHref(lang, 'about')}
      style={{ display: 'flex', gap: 32, alignItems: 'center', padding: '44px 0', borderTop: `1px solid ${C.borderLight}` }}
    >
      <Avatar author={author} size={88} />
      <div>
        <div style={{ fontSize: 11, letterSpacing: '0.14em', color: C.muted62, marginBottom: 8 }}>
          {pick(lang, UI.aboutEditor.en, UI.aboutEditor.ko)}
        </div>
        <div style={{ fontFamily: F.serif, fontSize: 22, marginBottom: 6 }}>{pick(lang, author.name, author.nameKo)}</div>
        <div style={{ fontSize: 14, lineHeight: 1.6, color: C.sub70, maxWidth: 640 }}>
          {pick(
            lang,
            'Fashion & IT Consultant, formerly with Oracle Korea. Writing at the intersection of fashion, artificial intelligence, and enterprise data systems.',
            '오라클코리아 출신 패션 & IT 컨설턴트. 패션, 인공지능, 엔터프라이즈 데이터 시스템이 만나는 지점에서 글을 씁니다.'          )}
        </div>
      </div>
    </Link>
  )
}
