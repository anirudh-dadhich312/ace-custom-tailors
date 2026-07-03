/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'http', hostname: 'localhost', port: '1337' },
      { protocol: 'https', hostname: 'your-strapi-domain.com' },
      { protocol: 'https', hostname: 'www.acecustomtailors.com' },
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
