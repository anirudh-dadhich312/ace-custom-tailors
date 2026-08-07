import { REDIRECTS } from './lib/redirects.mjs'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lint is enforced in CI, not as a deploy gate — don't fail production
  // builds on ESLint warnings (unused vars, unescaped quotes, etc.).
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      { protocol: 'http', hostname: 'localhost', port: '1337' },
      { protocol: 'https', hostname: 'www.acecustomtailors.com' },
      // Strapi backend hosted on Render (any *.onrender.com subdomain).
      { protocol: 'https', hostname: '*.onrender.com' },
      // Media served from Cloudinary (Strapi upload provider in production).
      { protocol: 'https', hostname: 'res.cloudinary.com' },
    ],
  },
  async redirects() {
    // 301 redirect map for legacy URLs preserved from the old site.
    // See docs/redirect-map.md — extend as the old-site URL export is finalised.
    return REDIRECTS
  },
}

export default nextConfig
