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

// ---------------------------------------------------------------------------
// Shop: map a Strapi product entity -> the frontend's `Product` shape
// (client/types/shop.ts). Lets the shop page consume the API with no UI change.
// ---------------------------------------------------------------------------
export interface ShopProduct {
  id: string
  slug: string
  category: string
  name: string
  image: string
  originalPrice: number
  salePrice: number
  isFavorite?: boolean
}

export function mapStrapiProduct(entity: any): ShopProduct {
  const a = entity?.attributes ?? entity ?? {}
  const imgUrl =
    a.images?.data?.[0]?.attributes?.url ??
    a.images?.[0]?.url ??
    ''
  const original = Number(a.compareAtPrice ?? a.price ?? 0)
  const sale = Number(a.salePrice ?? a.price ?? 0)
  return {
    id: String(entity?.id ?? a.slug),
    slug: a.slug,
    category: a.productType ?? a.category?.data?.attributes?.name ?? 'Suit',
    name: a.name,
    image: strapiMediaUrl(imgUrl),
    originalPrice: original || sale,
    salePrice: sale,
    isFavorite: false,
  }
}

// Fetch all active shop products, mapped to the frontend shape.
export async function getShopProducts(): Promise<ShopProduct[]> {
  try {
    const res = await strapiGet(
      'products?filters[isActive][$eq]=true&populate=*&pagination[pageSize]=100',
      { revalidate: 60 }
    )
    return (res?.data ?? []).map(mapStrapiProduct)
  } catch {
    return []
  }
}

// Global product search — matches name / productType (server-side, case-insensitive).
export async function searchProducts(query: string): Promise<ShopProduct[]> {
  const q = query.trim()
  if (!q) return []
  try {
    const enc = encodeURIComponent(q)
    const res = await strapiGet(
      `products?filters[$or][0][name][$containsi]=${enc}` +
        `&filters[$or][1][productType][$containsi]=${enc}` +
        `&filters[$or][2][shortDescription][$containsi]=${enc}` +
        `&populate=*&pagination[pageSize]=50`,
      { revalidate: 0 }
    )
    return (res?.data ?? []).map(mapStrapiProduct)
  } catch {
    return []
  }
}
