/** @type {import('next').NextConfig} */

// Permanent redirects are kept in the repo, in `src/data/redirects.json`.
const staticRedirects = require('./src/data/redirects.json')

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 828, 1080, 1280, 1600, 2000],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async redirects() {
    return staticRedirects
  },
  async headers() {
    return [
      { source: '/(.*)', headers: securityHeaders },
      // Keep temporary Vercel addresses out of search results.
      {
        source: '/(.*)',
        has: [{ type: 'host', value: '(?<sub>.*)\\.vercel\\.app' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/images/(.*)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ]
  },
}
