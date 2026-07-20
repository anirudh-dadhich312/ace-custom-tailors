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
      { protocol: 'https', hostname: 'your-strapi-domain.com' },
      { protocol: 'https', hostname: 'www.acecustomtailors.com' },
      // Strapi backend hosted on Render (any *.onrender.com subdomain).
      { protocol: 'https', hostname: '*.onrender.com' },
      // Media served from Cloudinary (Strapi upload provider in production).
      { protocol: 'https', hostname: 'res.cloudinary.com' },
    ],
  },
  async redirects() {
    return [
      // Preserve all existing URLs — no SEO loss.
      // Add any changed URLs here as 301 redirects, e.g.:
      // { source: '/old-url', destination: '/new-url', permanent: true },
    ]
  },
}

export default nextConfig
