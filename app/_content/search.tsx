import SiteHeader from '@/components/SiteHeader'
import SearchClient from '@/components/SearchClient'
import BackHome from '@/components/BackHome'
import { getAllArticleCards } from '@/lib/sanity.queries'
import { UI, pick, type Lang } from '@/lib/i18n'
import { C, F } from '@/lib/design'

/**
 * Search page (search.dc.html): a big italic input + live-filtered results.
 * All article titles/categories are fetched once on the server (cheap at
 * this scale — see README on revisiting past ~200 articles) and filtered
 * client-side, matching the original ALL-array + oninput behavior exactly.
 */
export default async function SearchContent({ lang }: { lang: Lang }) {
  const articles = await getAllArticleCards()
  const items = articles.map((a) => ({
    slug: a.slug,
    title: a.titleEn,
    titleKo: a.titleKo,
    cat: (a.category?.title ?? '').toUpperCase(),
    catKo: (a.category?.titleKo ?? a.category?.title ?? '').toUpperCase(),
  }))

  return (
    <>
      <SiteHeader lang={lang} />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '80px 40px 120px' }}>
        <div style={{ fontFamily: F.serif, fontSize: 40, marginBottom: 32 }}>
          {pick(lang, UI.searchTitle.en, UI.searchTitle.ko)}
        </div>

        <SearchClient lang={lang} items={items} />

        <div style={{ marginTop: 64, paddingTop: 32, borderTop: `1px solid ${C.borderDark}` }}>
          <BackHome lang={lang} />
        </div>
      </div>
    </>
  )
}
