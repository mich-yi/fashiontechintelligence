import { NextRequest, NextResponse } from 'next/server'

/**
 * English is the unprefixed default (/, /about, /articles/x, …); Korean
 * lives under /ko (/ko, /ko/about, /ko/articles/x, …). This middleware only
 * has one job now: permanently redirect any old /en/... link (from before
 * the URL structure changed) to its unprefixed equivalent, so previously
 * shared or bookmarked links keep working. Everything else — including the
 * bare '/' — is served directly by the (site) route group, no redirect
 * needed. /studio and static assets are left untouched.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (
    pathname.startsWith('/studio') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const url = req.nextUrl.clone()
    url.pathname = pathname.slice(3) || '/'
    return NextResponse.redirect(url, 301)
  }

  return NextResponse.next()
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] }
