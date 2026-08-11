// Google Reviews source. Reads live reviews from the Google Places API when
// GOOGLE_PLACES_API_KEY + GOOGLE_PLACE_ID are configured; otherwise returns a
// curated static set so the section always renders with real content.
//
// To go live: set these env vars (server-side, NOT NEXT_PUBLIC_):
//   GOOGLE_PLACES_API_KEY=...        (a Places API key)
//   GOOGLE_PLACE_ID=...              (the business's Place ID)

export interface GoogleReview {
  author: string
  rating: number
  text: string
  relativeTime?: string
  profilePhoto?: string
}

export interface ReviewsResult {
  reviews: GoogleReview[]
  rating: number
  total: number
  live: boolean
}

// Curated fallback (the real Louisville reviews already used across the site).
// Exported so other surfaces (e.g. the sub-page Testimonials carousel) render
// the same curated set until the live Google API is configured.
export const FALLBACK_REVIEWS: GoogleReview[] = [
  {
    author: 'Keith L.',
    rating: 5,
    text: 'First suit I have made for me and I am very satisfied. Harry made the process easy and understandable. Quite fair pricing as I can tell but keep in mind the quality of material dictates the price.',
    relativeTime: 'a month ago',
  },
  {
    author: 'Taylor S.',
    rating: 5,
    text: 'They did a beautiful job on my jumpsuit — it was too long in the legs and the waist, they fixed that and helped me keep it from gapping open with a hook and eye in the front. About a week and $80.',
    relativeTime: '2 months ago',
  },
  {
    author: 'Danny B.',
    rating: 5,
    text: "I've been using Harry and Ace for 25 years! He's always pleasant, efficient and most importantly does a great job. Needed a quick turn for my son's baseball pants before his season — they saved me.",
    relativeTime: '3 months ago',
  },
  {
    author: 'Sidney J.',
    rating: 5,
    text: 'This place is awesome! Quaint and hospitable, and it has been in business for over 25 years. The quality of work was amazing. I highly recommend this place!',
    relativeTime: '4 months ago',
  },
  {
    author: 'Marcus W.',
    rating: 5,
    text: 'Harry tailored my wedding suit and it fit like a glove. The attention to detail on the lapels and the fit through the shoulders was exactly what I wanted. Worth every penny.',
    relativeTime: '5 months ago',
  },
]

function fallbackResult(): ReviewsResult {
  const rating =
    Math.round(
      (FALLBACK_REVIEWS.reduce((s, r) => s + r.rating, 0) /
        FALLBACK_REVIEWS.length) *
        10,
    ) / 10
  return {
    reviews: FALLBACK_REVIEWS,
    rating,
    total: FALLBACK_REVIEWS.length,
    live: false,
  }
}

export async function getGoogleReviews(): Promise<ReviewsResult> {
  const key = process.env.GOOGLE_PLACES_API_KEY
  const placeId = process.env.GOOGLE_PLACE_ID
  if (!key || !placeId) return fallbackResult()

  try {
    const url =
      `https://maps.googleapis.com/maps/api/place/details/json` +
      `?place_id=${encodeURIComponent(placeId)}` +
      `&fields=rating,user_ratings_total,reviews` +
      `&reviews_sort=newest&key=${encodeURIComponent(key)}`
    const res = await fetch(url, { next: { revalidate: 86_400 } })
    if (!res.ok) return fallbackResult()
    const data = await res.json()
    const result = data?.result
    const raw = Array.isArray(result?.reviews) ? result.reviews : []
    if (raw.length === 0) return fallbackResult()

    const reviews: GoogleReview[] = raw
      .filter((r: any) => Number(r?.rating) >= 4 && r?.text)
      .slice(0, 8)
      .map((r: any) => ({
        author: String(r.author_name ?? 'Google user'),
        rating: Number(r.rating) || 5,
        text: String(r.text),
        relativeTime: r.relative_time_description,
        profilePhoto: r.profile_photo_url,
      }))
    if (reviews.length === 0) return fallbackResult()

    return {
      reviews,
      rating: Number(result.rating) || 5,
      total: Number(result.user_ratings_total) || reviews.length,
      live: true,
    }
  } catch {
    return fallbackResult()
  }
}
