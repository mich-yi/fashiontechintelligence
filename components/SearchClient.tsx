'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { UI, pick, localeHref, type Lang } from '@/lib/i18n'
import { C, F } from '@/lib/design'

interface SearchItem {
  slug: string
  title: string
  titleKo: string
  cat: string
  catKo: string
}

export default function SearchClient({ lang, items }: { lang: Lang; items: SearchItem[] }) {
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = q
      ? items.filter((a) => a.title.toLowerCase().includes(q) || a.cat.toLowerCase().includes(q))
      : items
    return list
  }, [query, items])

  return (
    <>
      <div style={{ borderBottom: `1px solid ${C.text}`, paddingBottom: 16, marginBottom: 56 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          type="text"
          placeholder={pick(lang, UI.searchPlaceholder.en, UI.searchPlaceholder.ko)}
          style={{
            width: '100%',
            background: 'transparent',
            border: 'none',
            outline: 'none',
            fontFamily: F.serif,
            fontStyle: 'italic',
            fontSize: 20,
            color: C.text,
          }}
        />
      </div>

      <div style={{ fontSize: 11, letterSpacing: '0.14em', color: C.muted62, marginBottom: 24 }}>
        {pick(lang, UI.results.en, UI.results.ko)}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {results.map((item) => (
          <Link
            key={item.slug}
            href={localeHref(lang, `articles/${item.slug}`)}
            style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '22px 0', borderBottom: `1px solid ${C.borderDark}` }}
          >
            <span style={{ fontSize: 11, letterSpacing: '0.08em', color: C.muted62 }}>
              {pick(lang, item.cat, item.catKo)}
            </span>
            <span style={{ fontFamily: F.serif, fontSize: 23 }}>{pick(lang, item.title, item.titleKo)}</span>
          </Link>
        ))}
        {results.length === 0 && (
          <div style={{ padding: '22px 0', color: C.muted55, fontSize: 14 }}>
            {pick(lang, UI.noResults.en, UI.noResults.ko)}
          </div>
        )}
      </div>
    </>
  )
}
