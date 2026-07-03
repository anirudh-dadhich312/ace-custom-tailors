import { instantMeiliSearch } from '@meilisearch/instant-meilisearch'
import { Meilisearch } from 'meilisearch'

const MEILISEARCH_URL =
  process.env.NEXT_PUBLIC_MEILISEARCH_URL || 'http://localhost:7700'
const MEILISEARCH_KEY = process.env.NEXT_PUBLIC_MEILISEARCH_KEY || ''

// Index name used for the product catalog.
export const PRODUCTS_INDEX = 'products'

// InstantSearch-compatible search client for use with react-instantsearch /
// instantsearch.js widgets (client-side product search UI).
export const { searchClient } = instantMeiliSearch(
  MEILISEARCH_URL,
  MEILISEARCH_KEY
)

// Raw Meilisearch JS client for direct queries (e.g. a custom SearchBar that
// does not use the InstantSearch widget layer).
export const meiliClient = new Meilisearch({
  host: MEILISEARCH_URL,
  apiKey: MEILISEARCH_KEY,
})

export interface ProductSearchHit {
  id: number | string
  name: string
  slug: string
  shortDescription?: string
  price?: number
  salePrice?: number
  category?: string
  image?: string
}

// Lightweight direct search helper for the SearchBar autocomplete.
export async function searchProducts(
  query: string,
  limit = 8
): Promise<ProductSearchHit[]> {
  if (!query.trim()) return []
  const index = meiliClient.index<ProductSearchHit>(PRODUCTS_INDEX)
  const res = await index.search(query, { limit })
  return res.hits
}
