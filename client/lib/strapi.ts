const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN || ''

function authHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }
  if (STRAPI_TOKEN) headers.Authorization = `Bearer ${STRAPI_TOKEN}`
  return headers
}

export async function strapiGet(
  endpoint: string,
  options: { revalidate?: number } = {}
) {
  const res = await fetch(`${STRAPI_URL}/api/${endpoint}`, {
    headers: authHeaders(),
    next: { revalidate: options.revalidate ?? 60 },
  })
  if (!res.ok) throw new Error(`Strapi GET failed: ${endpoint} (${res.status})`)
  return res.json()
}

export async function strapiPost(endpoint: string, data: unknown) {
  const res = await fetch(`${STRAPI_URL}/api/${endpoint}`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ data }),
  })
  if (!res.ok) throw new Error(`Strapi POST failed: ${endpoint} (${res.status})`)
  return res.json()
}

export async function strapiPut(endpoint: string, data: unknown) {
  const res = await fetch(`${STRAPI_URL}/api/${endpoint}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify({ data }),
  })
  if (!res.ok) throw new Error(`Strapi PUT failed: ${endpoint} (${res.status})`)
  return res.json()
}

// Resolve a (possibly relative) Strapi media URL to an absolute URL.
export function strapiMediaUrl(url: string | undefined | null): string {
  if (!url) return ''
  if (url.startsWith('http://') || url.startsWith('https://')) return url
  return `${STRAPI_URL}${url}`
}

// ---------------------------------------------------------------------------
// Typed helpers
// ---------------------------------------------------------------------------

export const getProducts = (params = '') =>
  strapiGet(`products?populate=*&${params}`)

export const getProductBySlug = (slug: string) =>
  strapiGet(`products?filters[slug][$eq]=${slug}&populate=*`)

export const getCategories = () =>
  strapiGet('categories?sort=displayOrder:asc&populate=*')

export const getFeaturedProducts = () =>
  strapiGet('products?filters[isFeatured][$eq]=true&populate=*')

export const getTestimonials = () =>
  strapiGet('testimonials?filters[isApproved][$eq]=true&sort=displayOrder:asc')

export const getWeddingPackages = () =>
  strapiGet('wedding-packages?filters[isActive][$eq]=true&populate=*')
