export type Lang = 'en' | 'ko'

export const LANGS: Lang[] = ['en', 'ko']

export function isLang(v: string): v is Lang {
  return v === 'en' || v === 'ko'
}

/** Pick the language-appropriate value of a parallel EN/KO field pair. */
export function pick<T>(lang: Lang, en: T, ko: T): T {
  return lang === 'ko' ? (ko ?? en) : (en ?? ko)
}

/** Static UI strings (chrome copy that isn't CMS content). */
export const UI = {
  nav: {
    categories: { en: 'Categories', ko: '카테고리' },
    search: { en: 'Search', ko: '검색' },
    about: { en: 'About', ko: '소개' },
  },
  featured: { en: 'FEATURED', ko: '주요 기사' },
  latestStories: { en: 'LATEST STORIES', ko: '최신 기사' },
  editorsPicks: { en: "EDITOR'S PICKS", ko: '편집장의 선택' },
  aboutEditor: { en: 'ABOUT THE EDITOR', ko: '편집장 소개' },
  inThisArticle: { en: 'IN THIS ARTICLE', ko: '목차' },
  references: { en: 'REFERENCES', ko: '참고 자료' },
  relatedStories: { en: 'RELATED STORIES', ko: '관련 기사' },
  results: { en: 'RESULTS', ko: '검색 결과' },
  noResults: { en: 'No stories match your search.', ko: '검색 결과가 없습니다.' },
  noStoriesInCategory: { en: 'No stories in this category yet.', ko: '아직 이 카테고리에 기사가 없습니다.' },
  backHome: { en: 'Back to Fashion Tech Intelligence', ko: '홈으로 돌아가기' },
  archiveTitle: { en: 'Categories & Archive', ko: '카테고리 & 아카이브' },
  archiveSub: {
    en: 'Every story, organized by category and in chronological order.',
    ko: '모든 기사를 카테고리별, 발행일순으로 정리했습니다.',
  },
  searchTitle: { en: 'Search', ko: '검색' },
  searchPlaceholder: { en: 'Search articles, categories, authors…', ko: '기사, 카테고리, 저자 검색…' },
  aboutLabel: { en: 'ABOUT', ko: '소개' },
  minRead: (lang: Lang, min: number) => (lang === 'ko' ? `${min}분 소요` : `${min} min read`),
  noPrev: { en: '— No previous story —', ko: '— 이전 기사 없음 —' },
  noNext: { en: '— No next story —', ko: '— 다음 기사 없음 —' },
  prev: { en: 'Previous', ko: '이전' },
  next: { en: 'Next', ko: '다음' },
} as const

export function formatDate(lang: Lang, iso: string, short = false): string {
  const d = new Date(iso)
  if (lang === 'ko') {
    return `${d.getUTCFullYear()}년 ${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일`
  }
  const months = short
    ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`
}

/**
 * Builds an href for a given locale + path segment.
 * English is the unprefixed default: localeHref('en', 'about') -> '/about'.
 * Korean is prefixed: localeHref('ko', 'about') -> '/ko/about'.
 * Omit `sub` (or pass '') for the homepage: localeHref('en') -> '/', localeHref('ko') -> '/ko'.
 */
export function localeHref(lang: Lang, sub = ''): string {
  const path = sub ? `/${sub}` : ''
  return lang === 'ko' ? `/ko${path}` : path || '/'
}

/** Swap the locale of a pathname, keeping everything else (article slug etc.) unchanged. */
export function switchLangPath(pathname: string, target: Lang): string {
  const isKo = pathname === '/ko' || pathname.startsWith('/ko/')
  let rest = isKo ? pathname.slice(3) : pathname
  if (rest === '/') rest = ''
  return target === 'ko' ? `/ko${rest}` || '/ko' : rest || '/'
}
