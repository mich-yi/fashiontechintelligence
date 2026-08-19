'use client'

import { usePathname, useRouter } from 'next/navigation'
import { switchLangPath, type Lang } from '@/lib/i18n'
import { C } from '@/lib/design'

/**
 * EN / KO control, styled exactly as in the approved design:
 * active language underlined (border-bottom), inactive dimmed.
 * Switching keeps the rest of the URL — on an article page you land on the
 * corresponding translation of the same article (same slug, other prefix).
 */
export default function LangSwitch({ lang }: { lang: Lang }) {
  const pathname = usePathname()
  const router = useRouter()

  const go = (target: Lang) => {
    try {
      localStorage.setItem('ftiLang', target)
      document.cookie = `ftiLang=${target};path=/;max-age=31536000;samesite=lax`
    } catch {}
    router.push(switchLangPath(pathname, target))
  }

  const active = { cursor: 'pointer', borderBottom: `1px solid ${C.muted62}` } as const
  const idle = { cursor: 'pointer', color: C.muted60 } as const

  return (
    <div style={{ fontSize: 12, letterSpacing: '0.08em' }}>
      <span onClick={() => go('en')} style={lang === 'en' ? active : idle}>EN</span>
      <span style={{ color: C.muted50 }}> / </span>
      <span onClick={() => go('ko')} style={lang === 'ko' ? active : idle}>KO</span>
    </div>
  )
}
