import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
  async redirects() {
    return [
      // Known pages from the previous site (flat .html URLs) — sent
      // straight to their new equivalents so old/shared/Google-indexed
      // links keep working instead of 404ing.
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/about.html', destination: '/about', permanent: true },
      { source: '/archive.html', destination: '/archive', permanent: true },
      { source: '/search.html', destination: '/search', permanent: true },
      // Generic fallback: any other old "/whatever.html" link forwards to
      // "/whatever" (no extension) — the new site's closest equivalent
      // route, or a normal 404 if nothing matches there.
      { source: '/:path*.html', destination: '/:path*', permanent: true },
    ]
  },
}

export default nextConfig
