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

// Read timeout so a cold/slow/hanging Strapi (Render free tier) can NEVER block
// a request indefinitely. Callers like getLandingPage catch the resulting error
// and fall back to static content. Without this, a hanging fetch during static
// page generation exceeds Next's 60s limit and FAILS THE BUILD.
const STRAPI_GET_TIMEOUT_MS = 15_000

export async function strapiGet(
  endpoint: string,
  options: { revalidate?: number } = {}
) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), STRAPI_GET_TIMEOUT_MS)
  try {
    const res = await fetch(`${STRAPI_URL}/api/${endpoint}`, {
      headers: authHeaders(),
      next: { revalidate: options.revalidate ?? 60 },
      signal: controller.signal,
    })
    if (!res.ok)
      throw new Error(`Strapi GET failed: ${endpoint} (${res.status})`)
    return res.json()
  } finally {
    clearTimeout(timer)
  }
}

export async function strapiPost(endpoint: string, data: unknown) {
  const body = JSON.stringify({ data })
  const res = await fetch(`${STRAPI_URL}/api/${endpoint}`, {
    method: 'POST',
    headers: authHeaders(),
    body,
  })
  if (res.ok) return res.json()

  // Public form submissions (contact / rental / suit-build) are also permitted
  // for the Public role in Strapi. If the API token's role happens to lack
  // `create` on this collection (401/403) — a common permission-drift footgun —
  // retry once WITHOUT the token so a genuinely-public create still succeeds,
  // rather than losing the customer's submission.
  if ((res.status === 401 || res.status === 403) && STRAPI_TOKEN) {
    const retry = await fetch(`${STRAPI_URL}/api/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    })
    if (retry.ok) return retry.json()
    throw new Error(
      `Strapi POST failed: ${endpoint} (${res.status}; public retry ${retry.status})`,
    )
  }
  throw new Error(`Strapi POST failed: ${endpoint} (${res.status})`)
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

// Fetch a landing-page single-type with deep nested populate. Returns a
// normalized object surfacing every section (hero, intro, fabrics, features,
// process, banners, faqs, seo…) or null on any error.
// Strapi v4 needs explicit nested populate — `populate=deep` is not supported.
// Media fields resolve to absolute URLs (or undefined when unset in the CMS),
// so callers can fall back to their static image paths.

export interface CmsStat {
  number: string
  label: string
}
export interface CmsHero {
  eyebrow?: string
  heading?: string
  highlight?: string
  subheading?: string
  primaryCtaLabel?: string
  primaryCtaHref?: string
  secondaryCtaLabel?: string
  secondaryCtaHref?: string
  image?: string
  backgroundImage?: string
}
export interface CmsContentWithImage {
  eyebrow?: string
  title?: string
  paragraphs?: string[]
  image?: string
  imagePosition?: 'left' | 'right'
  stats?: CmsStat[]
}
export interface CmsFabric {
  name?: string
  subtitle?: string
  image?: string
}
export interface CmsFeature {
  title?: string
  description?: string
  icon?: string
  image?: string
}
export interface CmsProcessStep {
  stepNumber?: string
  title?: string
  description?: string
  image?: string
}
export interface CmsCtaBanner {
  title?: string
  subtitle?: string
  description?: string
  buttonText?: string
  buttonHref?: string
  image?: string
}
export interface CmsFaq {
  question: string
  answer: string
}

export interface LandingPageContent {
  // Flat hero fields kept for backward-compat with existing callers.
  heroEyebrow?: string
  heroHeading?: string
  heroHighlight?: string
  heroSubheading?: string
  // Full structured sections.
  hero?: CmsHero
  intro?: CmsContentWithImage
  fabrics?: CmsFabric[]
  features?: CmsFeature[]
  processSteps?: CmsProcessStep[]
  consultationBanner?: CmsCtaBanner
  galleryImage?: string
  whyChooseEyebrow?: string
  whyChooseTitle?: string
  // Alterations-page specific sections (also optional/additive).
  whyChooseUs?: CmsContentWithImage
  serviceHighlights?: CmsFeature[]
  requestedServices?: CmsRequestedService[]
  fitCta?: CmsCtaBanner
  processIntroHeading?: string
  processIntroText?: string
  faqs?: CmsFaq[]
  seoTitle?: string
  seoDescription?: string
}

export interface CmsRequestedService {
  title?: string
  description?: string
  items?: string[]
  image?: string
}

// Pull a single media URL out of a Strapi relation ({ data: { attributes: { url } } }).
function cmsMedia(field: any): string | undefined {
  const url = field?.data?.attributes?.url
  return url ? strapiMediaUrl(url) : undefined
}

export async function getLandingPage(
  singleType: string
): Promise<LandingPageContent | null> {
  try {
    const populate = [
      'populate[hero][populate]=*',
      'populate[intro][populate]=*',
      'populate[fabrics][populate]=*',
      'populate[features][populate]=*',
      'populate[processSteps][populate]=*',
      'populate[consultationBanner][populate]=*',
      'populate[galleryImage][populate]=*',
      'populate[sections][populate]=*',
      'populate[faqs][populate]=*',
      // Alterations-page specific
      'populate[whyChooseUs][populate]=*',
      'populate[serviceHighlights][populate]=*',
      'populate[requestedServices][populate]=*',
      'populate[fitCta][populate]=*',
    ].join('&')
    const res = await strapiGet(`${singleType}?${populate}`, { revalidate: 60 })
    const a = res?.data?.attributes
    if (!a) return null

    const hero: CmsHero | undefined = a.hero
      ? {
          eyebrow: a.hero.eyebrow,
          heading: a.hero.heading,
          highlight: a.hero.highlight,
          subheading: a.hero.subheading,
          primaryCtaLabel: a.hero.primaryCtaLabel,
          primaryCtaHref: a.hero.primaryCtaHref,
          secondaryCtaLabel: a.hero.secondaryCtaLabel,
          secondaryCtaHref: a.hero.secondaryCtaHref,
          image: cmsMedia(a.hero.image),
          backgroundImage: cmsMedia(a.hero.backgroundImage),
        }
      : undefined

    const intro: CmsContentWithImage | undefined = a.intro
      ? {
          eyebrow: a.intro.eyebrow,
          title: a.intro.title,
          paragraphs: Array.isArray(a.intro.paragraphs)
            ? a.intro.paragraphs
            : undefined,
          image: cmsMedia(a.intro.image),
          imagePosition: a.intro.imagePosition,
          stats: Array.isArray(a.intro.stats)
            ? a.intro.stats.map((s: any) => ({
                number: s.number,
                label: s.label,
              }))
            : undefined,
        }
      : undefined

    return {
      heroEyebrow: hero?.eyebrow,
      heroHeading: hero?.heading,
      heroHighlight: hero?.highlight,
      heroSubheading: hero?.subheading,
      hero,
      intro,
      fabrics: Array.isArray(a.fabrics)
        ? a.fabrics.map((f: any) => ({
            name: f.name,
            subtitle: f.subtitle,
            image: cmsMedia(f.image),
          }))
        : undefined,
      features: Array.isArray(a.features)
        ? a.features.map((f: any) => ({
            title: f.title,
            description: f.description,
            icon: f.icon,
            image: cmsMedia(f.image),
          }))
        : undefined,
      processSteps: Array.isArray(a.processSteps)
        ? a.processSteps.map((p: any) => ({
            stepNumber: p.stepNumber,
            title: p.title,
            description: p.description,
            image: cmsMedia(p.image),
          }))
        : undefined,
      consultationBanner: a.consultationBanner
        ? {
            title: a.consultationBanner.title,
            subtitle: a.consultationBanner.subtitle,
            description: a.consultationBanner.description,
            buttonText: a.consultationBanner.buttonText,
            buttonHref: a.consultationBanner.buttonHref,
            image: cmsMedia(a.consultationBanner.image),
          }
        : undefined,
      galleryImage: cmsMedia(a.galleryImage?.image),
      whyChooseEyebrow: a.whyChooseEyebrow,
      whyChooseTitle: a.whyChooseTitle,
      whyChooseUs: a.whyChooseUs
        ? {
            eyebrow: a.whyChooseUs.eyebrow,
            title: a.whyChooseUs.title,
            paragraphs: Array.isArray(a.whyChooseUs.paragraphs)
              ? a.whyChooseUs.paragraphs
              : undefined,
            image: cmsMedia(a.whyChooseUs.image),
            imagePosition: a.whyChooseUs.imagePosition,
            stats: Array.isArray(a.whyChooseUs.stats)
              ? a.whyChooseUs.stats.map((s: any) => ({
                  number: s.number,
                  label: s.label,
                }))
              : undefined,
          }
        : undefined,
      serviceHighlights: Array.isArray(a.serviceHighlights)
        ? a.serviceHighlights.map((f: any) => ({
            title: f.title,
            description: f.description,
            icon: f.icon,
            image: cmsMedia(f.image),
          }))
        : undefined,
      requestedServices: Array.isArray(a.requestedServices)
        ? a.requestedServices.map((r: any) => ({
            title: r.title,
            description: r.description,
            items: Array.isArray(r.items) ? r.items : undefined,
            image: cmsMedia(r.image),
          }))
        : undefined,
      fitCta: a.fitCta
        ? {
            title: a.fitCta.title,
            subtitle: a.fitCta.subtitle,
            description: a.fitCta.description,
            buttonText: a.fitCta.buttonText,
            buttonHref: a.fitCta.buttonHref,
            image: cmsMedia(a.fitCta.image),
          }
        : undefined,
      processIntroHeading: a.processIntroHeading,
      processIntroText: a.processIntroText,
      faqs: Array.isArray(a.faqs)
        ? a.faqs.map((f: any) => ({ question: f.question, answer: f.answer }))
        : [],
      seoTitle: a.seoTitle,
      seoDescription: a.seoDescription,
    }
  } catch {
    return null
  }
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
  strapiGet(`products?populate=*&pagination[pageSize]=100&${params}`)

export const getProductBySlug = (slug: string) =>
  strapiGet(
    `products?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`,
  )

export const getCategories = () =>
  strapiGet('categories?sort=displayOrder:asc&populate=*')

// Categories mapped to the "Shop by Category" tile shape ({ src, label }).
export interface CategoryTile {
  src: string
  label: string
  slug: string
}

export async function getCategoryTiles(): Promise<CategoryTile[]> {
  try {
    const res = await getCategories()
    const rows = Array.isArray(res?.data) ? res.data : []
    return rows
      .map((r: any) => {
        const a = r.attributes ?? r
        const img = a.image?.data?.attributes?.url
        return {
          src: img ? strapiMediaUrl(img) : '',
          label: a.name,
          slug: a.slug,
        }
      })
      .filter((t: CategoryTile) => t.src && t.label)
  } catch {
    return []
  }
}

export const getFeaturedProducts = () =>
  strapiGet('products?filters[isFeatured][$eq]=true&populate=*&pagination[pageSize]=100')

// Note: testimonials are now sourced from Google reviews (lib/google-reviews.ts
// → lib/review-cards.ts), not Strapi. The Strapi `testimonial` content-type and
// its getTestimonials/getTestimonialCards helpers were removed to avoid a
// CMS section that looked editable but never reached the site.

export const getWeddingPackages = () =>
  strapiGet('wedding-packages?filters[isActive][$eq]=true&populate=*')

// ---------------------------------------------------------------------------
// Rental catalog (rental-category / rental-item / rental-package content-types)
// Each returns the frontend's static shape so /rental-suit can swap with no UI
// change; returns [] on error so the page falls back to its static data.
// ---------------------------------------------------------------------------
export async function getRentalCategories(): Promise<
  { id: number; title: string; image: string }[]
> {
  try {
    const res = await strapiGet(
      'rental-categories?filters[isActive][$eq]=true&sort=displayOrder:asc&populate=image',
      { revalidate: 60 },
    )
    const rows = Array.isArray(res?.data) ? res.data : []
    return rows
      .map((r: any) => {
        const a = r.attributes ?? r
        const img = a.image?.data?.attributes?.url
        return { id: r.id, title: a.title, image: img ? strapiMediaUrl(img) : '' }
      })
      .filter((c: any) => c.image && c.title)
  } catch {
    return []
  }
}

export async function getRentalItems(): Promise<
  { id: number; title: string; price: string; image: string }[]
> {
  try {
    const res = await strapiGet(
      'rental-items?filters[isActive][$eq]=true&sort=displayOrder:asc&populate=image',
      { revalidate: 60 },
    )
    const rows = Array.isArray(res?.data) ? res.data : []
    return rows
      .map((r: any) => {
        const a = r.attributes ?? r
        const img = a.image?.data?.attributes?.url
        return {
          id: r.id,
          title: a.title,
          price: a.rentalPrice != null ? `$${a.rentalPrice}` : '',
          image: img ? strapiMediaUrl(img) : '',
        }
      })
      .filter((i: any) => i.image && i.title)
  } catch {
    return []
  }
}

export async function getRentalPackages(): Promise<
  {
    title: string
    description: string
    image: string
    price: string
    featured: boolean
    features: string[]
  }[]
> {
  try {
    const res = await strapiGet(
      'rental-packages?filters[isActive][$eq]=true&sort=displayOrder:asc&populate=image',
      { revalidate: 60 },
    )
    const rows = Array.isArray(res?.data) ? res.data : []
    return rows.map((r: any) => {
      const a = r.attributes ?? r
      const img = a.image?.data?.attributes?.url
      return {
        title: a.title,
        description: a.description ?? '',
        image: img ? strapiMediaUrl(img) : '',
        price: a.price != null ? `$${a.price}` : '',
        featured: Boolean(a.featured),
        features: Array.isArray(a.features) ? a.features : [],
      }
    })
  } catch {
    return []
  }
}

// Homepage hero slides (home-page single-type → repeatable sections.hero),
// mapped to the HeroSlider's Slide shape. Returns [] on error → static fallback.
export interface HomeSlide {
  eyebrow?: string
  titleStart: string
  titleAccent: string
  subtitle: string
  primary: { label: string; href: string }
  secondary?: { label: string; href: string }
  image: string
}

export async function getHomeSlides(): Promise<HomeSlide[]> {
  try {
    const res = await strapiGet('home-page?populate[heroSlides][populate]=*', {
      revalidate: 60,
    })
    const slides = res?.data?.attributes?.heroSlides
    if (!Array.isArray(slides) || slides.length === 0) return []
    return slides
      .map((s: any) => {
        const img = s.image?.data?.attributes?.url
        return {
          eyebrow: s.eyebrow || undefined,
          titleStart: s.heading ?? '',
          titleAccent: s.highlight ?? '',
          subtitle: s.subheading ?? '',
          primary: {
            label: s.primaryCtaLabel ?? 'Learn More',
            href: s.primaryCtaHref ?? '/',
          },
          secondary: s.secondaryCtaLabel
            ? { label: s.secondaryCtaLabel, href: s.secondaryCtaHref ?? '/' }
            : undefined,
          image: img ? strapiMediaUrl(img) : '',
        }
      })
      .filter((s: HomeSlide) => s.image && s.titleStart)
  } catch {
    return []
  }
}

// Global FAQ list (Strapi single-type) mapped to the FaqAccordion {q,a} shape.
// Returns undefined when empty so the accordion uses its built-in defaults.
export async function getFaqs(): Promise<
  { q: string; a: string }[] | undefined
> {
  try {
    const res = await strapiGet('faq?populate=*', { revalidate: 300 })
    const items = res?.data?.attributes?.items
    if (!Array.isArray(items) || items.length === 0) return undefined
    return items.map((i: any) => ({ q: i.question, a: i.answer }))
  } catch {
    return undefined
  }
}

// Products in a group category (women-shirts/pants/skirts, wedding-suits),
// mapped to the CollectionItem shape the women/wedding pages use. `category`
// carries the sub-style slug (from productType) for client-side tab filtering.
// Returns [] on error/empty so callers fall back to their static data.
export interface CollectionProduct {
  id: number
  slug: string
  title: string
  image: string
  price: string
  category: string
}

export async function getCollectionByCategory(
  categorySlug: string,
): Promise<CollectionProduct[]> {
  try {
    const q =
      `products?filters[category][slug][$eq]=${encodeURIComponent(categorySlug)}` +
      `&filters[isActive][$eq]=true&populate=images&pagination[pageSize]=100`
    const res = await strapiGet(q, { revalidate: 60 })
    const rows = Array.isArray(res?.data) ? res.data : []
    return rows
      .map((r: any) => {
        const a = r.attributes ?? r
        const img = a.images?.data?.[0]?.attributes?.url
        return {
          id: r.id,
          slug: a.slug,
          title: a.name,
          image: img ? strapiMediaUrl(img) : '',
          price: String(a.price ?? ''),
          category: a.productType ?? '',
        }
      })
      .filter((p: CollectionProduct) => p.slug && p.image)
  } catch {
    return []
  }
}

// Orders for a given customer email, newest first. Used by /my-account/orders.
export interface CustomerOrder {
  id: number
  orderNumber: string
  total: number
  orderStatus: string
  paymentStatus: string
  items: any[]
  createdAt: string
}

export async function getOrdersByEmail(
  email: string,
  token?: string,
): Promise<CustomerOrder[]> {
  if (!email) return []
  try {
    const q =
      `orders?filters[customerEmail][$eq]=${encodeURIComponent(email)}` +
      `&sort=createdAt:desc&pagination[pageSize]=50`
    const res = await fetch(`${STRAPI_URL}/api/${q}`, {
      headers: token
        ? { Authorization: `Bearer ${token}` }
        : authHeaders(),
      cache: 'no-store',
    })
    if (!res.ok) return []
    const json = await res.json()
    const rows = Array.isArray(json?.data) ? json.data : []
    return rows.map((r: any) => {
      const a = r.attributes ?? r
      return {
        id: r.id,
        orderNumber: a.orderNumber,
        total: Number(a.total) || 0,
        orderStatus: a.orderStatus || 'placed',
        paymentStatus: a.paymentStatus || 'pending',
        items: Array.isArray(a.items) ? a.items : [],
        createdAt: a.createdAt,
      }
    })
  } catch {
    return []
  }
}

// Appointments for a given customer email, soonest first. Used by the
// /my-account dashboard to surface the next upcoming booking.
export interface CustomerAppointment {
  id: number
  serviceType: string
  preferredDate: string
  preferredTime: string
  status: string
  notes?: string
}

export async function getAppointmentsByEmail(
  email: string,
  token?: string,
): Promise<CustomerAppointment[]> {
  if (!email) return []
  try {
    const q =
      `appointments?filters[email][$eq]=${encodeURIComponent(email)}` +
      `&sort=preferredDate:asc&pagination[pageSize]=50`
    const res = await fetch(`${STRAPI_URL}/api/${q}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : authHeaders(),
      cache: 'no-store',
    })
    if (!res.ok) return []
    const json = await res.json()
    const rows = Array.isArray(json?.data) ? json.data : []
    return rows.map((r: any) => {
      const a = r.attributes ?? r
      return {
        id: r.id,
        serviceType: a.serviceType || '',
        preferredDate: a.preferredDate,
        preferredTime: a.preferredTime || '',
        status: a.status || 'pending',
        notes: a.notes || undefined,
      }
    })
  } catch {
    return []
  }
}

// ---------------------------------------------------------------------------
// Authenticated user profile (uses the user's JWT, NOT the shared API token).
// Backed by /api/users/me (GET) and our custom PUT /api/users/me self-update.
// ---------------------------------------------------------------------------
export interface MeProfile {
  id: number
  username: string
  email: string
  firstName?: string
  lastName?: string
  phone?: string
  dateOfBirth?: string
  gender?: string
  addresses?: any
  preferences?: any
  measurements?: any
  cart?: any
  wishlist?: any
}

// Dedupe concurrent getMe() calls. The profile page mounts several sections
// (ProfileHeader, PersonalInformation, Address, Measurements, Preferences) that
// each independently fetch the profile — without this they fire ~5 identical
// GET /api/users/me requests. Cache the in-flight promise (and its result for a
// short window) per token so those collapse into one request. updateMe clears
// the cache so edits are reflected immediately.
const ME_CACHE_TTL_MS = 5000
let _meCache: {
  token: string
  promise: Promise<MeProfile | null>
  at: number
} | null = null

export function clearMeCache(): void {
  _meCache = null
}

export async function getMe(token: string): Promise<MeProfile | null> {
  if (!token) return null

  const now = Date.now()
  if (
    _meCache &&
    _meCache.token === token &&
    now - _meCache.at < ME_CACHE_TTL_MS
  ) {
    return _meCache.promise
  }

  const promise = (async () => {
    try {
      const res = await fetch(`${STRAPI_URL}/api/users/me`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      })
      if (!res.ok) return null
      return (await res.json()) as MeProfile
    } catch {
      return null
    }
  })()

  _meCache = { token, promise, at: now }
  // If the request fails/returns null, drop the cache so the next mount can
  // retry rather than being stuck with a cached null for the whole TTL.
  promise
    .then((v) => {
      if (v === null && _meCache?.promise === promise) _meCache = null
    })
    .catch(() => {
      if (_meCache?.promise === promise) _meCache = null
    })

  return promise
}

// Update the caller's own profile. Body fields are whitelisted server-side.
export async function updateMe(
  token: string,
  data: Record<string, unknown>,
): Promise<MeProfile | null> {
  if (!token) return null
  // A write invalidates the cached profile so subsequent getMe() reflects it.
  clearMeCache()
  try {
    const res = await fetch(`${STRAPI_URL}/api/users/me`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    })
    if (!res.ok) return null
    return res.json()
  } catch {
    return null
  }
}

// About page content (Strapi single-type). Falls back to null.
export interface AboutPageContent {
  story?: string
  yearsOfExperience?: number
  // Editable hero stats ({ number, label }), e.g. "23+ Products Delivered".
  stats?: CmsStat[]
  seoTitle?: string
  seoDescription?: string
}

export async function getAboutPage(): Promise<AboutPageContent | null> {
  try {
    const res = await strapiGet(
      'about-page?populate[hero][populate]=*&populate[features][populate]=*&populate[sections][populate]=*&populate[stats][populate]=*',
      { revalidate: 300 },
    )
    const a = res?.data?.attributes
    if (!a) return null
    return {
      story: a.story,
      yearsOfExperience: a.yearsOfExperience,
      stats: Array.isArray(a.stats)
        ? a.stats.map((s: any) => ({ number: s.number, label: s.label }))
        : undefined,
      seoTitle: a.seoTitle,
      seoDescription: a.seoDescription,
    }
  } catch {
    return null
  }
}

// Global contact info + social links (Strapi single-type). Falls back to null.
export interface ContactInfo {
  businessName?: string
  addressLine?: string
  city?: string
  state?: string
  postalCode?: string
  phone?: string
  email?: string
  hours?: string
  mapEmbedUrl?: string
  instagram?: string
  facebook?: string
  twitter?: string
  linkedin?: string
}

export async function getContactInfo(): Promise<ContactInfo | null> {
  try {
    const res = await strapiGet('contact-info', { revalidate: 300 })
    const a = res?.data?.attributes
    if (!a) return null
    return {
      businessName: a.businessName,
      addressLine: a.addressLine,
      city: a.city,
      state: a.state,
      postalCode: a.postalCode,
      phone: a.phone,
      email: a.email,
      hours: a.hours,
      mapEmbedUrl: a.mapEmbedUrl,
      instagram: a.instagram,
      facebook: a.facebook,
      twitter: a.twitter,
      linkedin: a.linkedin,
    }
  } catch {
    return null
  }
}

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
  sizes?: string[]
  colors?: string[]
  pattern?: string
}

export function mapStrapiProduct(entity: any): ShopProduct {
  const a = entity?.attributes ?? entity ?? {}
  const imgUrl =
    a.images?.data?.[0]?.attributes?.url ??
    a.images?.[0]?.url ??
    ''
  const list = Number(a.price ?? 0)
  const rawSale = Number(a.salePrice ?? a.price ?? 0)
  // Only treat salePrice as the sale when it's genuinely below list — matches
  // the server's charged-unit logic so the displayed price can never exceed it.
  const sale = rawSale > 0 && rawSale < list ? rawSale : list
  const original = Number(a.compareAtPrice ?? list ?? 0)
  return {
    id: String(entity?.id ?? a.slug ?? ''),
    slug: a.slug,
    category: a.productType ?? a.category?.data?.attributes?.name ?? 'Suit',
    name: a.name,
    // Never emit an empty src — next/image throws on "". Fall back to placeholder.
    image: strapiMediaUrl(imgUrl) || '/images/no_image.jpg',
    originalPrice: original || sale,
    salePrice: sale,
    isFavorite: false,
    sizes: Array.isArray(a.sizes) ? a.sizes.map(String) : [],
    colors: Array.isArray(a.colors) ? a.colors.map(String) : [],
    pattern: a.pattern ?? undefined,
  }
}

// Fetch all active shop products, mapped to the frontend shape.
export async function getShopProducts(): Promise<ShopProduct[]> {
  try {
    const res = await strapiGet(
      'products?filters[isActive][$eq]=true&populate=*&pagination[pageSize]=100',
      { revalidate: 60 }
    )
    return (res?.data ?? []).map(mapStrapiProduct).filter((p: ShopProduct) => p.name && p.slug)
  } catch {
    return []
  }
}

// Featured shop products (isFeatured=true), mapped to the shop card shape.
export async function getFeaturedShopProducts(): Promise<ShopProduct[]> {
  try {
    const res = await strapiGet(
      'products?filters[isFeatured][$eq]=true&filters[isActive][$eq]=true&populate=*&pagination[pageSize]=8',
      { revalidate: 60 }
    )
    return (res?.data ?? []).map(mapStrapiProduct).filter((p: ShopProduct) => p.name && p.slug)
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
    return (res?.data ?? []).map(mapStrapiProduct).filter((p: ShopProduct) => p.name && p.slug)
  } catch {
    return []
  }
}

// ---------------------------------------------------------------------------
// Product DETAIL page mappers (shape from app/shop/[slug]/types.ts)
// ---------------------------------------------------------------------------

// Maps a fully-populated Strapi product entity to the detail-page Product shape.
export function mapStrapiProductDetail(entity: any): any {
  const a = entity?.attributes ?? entity ?? {}
  const imgsRaw = a.images?.data ?? a.images ?? []
  const imgs: string[] = (Array.isArray(imgsRaw) ? imgsRaw : [])
    .map((m: any) => strapiMediaUrl(m?.attributes?.url ?? m?.url))
    .filter(Boolean)
  // fabricSwatches may arrive as a bare array, a { data: [...] } relation, or be
  // absent — normalise to an array and skip null items so .map can't crash.
  const swatchesRaw = a.fabricSwatches?.data ?? a.fabricSwatches ?? []
  const swatches = (Array.isArray(swatchesRaw) ? swatchesRaw : [])
    .filter(Boolean)
    .map((s: any, i: number) => {
      const sa = s?.attributes ?? s ?? {}
      return {
        id: String(sa.name ?? i).toLowerCase().replace(/\s+/g, '-'),
        name: sa.name ?? 'Fabric',
        // Never emit an empty src — next/image throws on "". Fall back to placeholder.
        swatchUrl:
          strapiMediaUrl(sa.image?.data?.attributes?.url ?? sa.image?.url) ||
          '/images/no_image.jpg',
      }
    })
  const fits = (Array.isArray(a.fits) ? a.fits : []).map((f: any) => {
    const label = typeof f === 'string' ? f : f.label ?? 'Fit'
    const type = label.toLowerCase().includes('slim')
      ? 'slim'
      : label.toLowerCase().includes('classic')
        ? 'classic'
        : 'modern'
    return { type, label }
  })
  const sizes = (Array.isArray(a.sizes) ? a.sizes : []).map((s: any) => ({
    label: String(s),
    available: true,
  }))
  const sections = [
    { id: 'description', title: 'Description', content: a.descriptionTab },
    { id: 'fabric', title: 'Fabric', content: a.fabricTab },
    { id: 'instruction', title: 'Instruction', content: a.instructionTab },
    { id: 'shipping', title: 'Shipping', content: a.shippingTab },
  ].filter((s) => s.content)

  return {
    id: String(entity?.id ?? a.slug),
    slug: a.slug,
    category: a.productType ?? a.category?.data?.attributes?.name ?? 'Suit',
    name: a.name,
    price: Number(a.salePrice ?? a.price ?? 0),
    compareAtPrice: a.compareAtPrice
      ? Number(a.compareAtPrice)
      : a.price
        ? Number(a.price)
        : undefined,
    rating: Number(a.rating ?? 4.5),
    reviewCount: Number(a.reviewCount ?? 0),
    description: a.shortDescription ?? a.description ?? '',
    images: imgs.length ? imgs : [],
    fabricLabel: a.fabricDetail ?? '',
    fabrics: swatches,
    sizes,
    fits: fits.length
      ? fits
      : [
          { type: 'slim', label: 'Slim Fit' },
          { type: 'modern', label: 'Modern Fit' },
          { type: 'classic', label: 'Classic Fit' },
        ],
    sections,
  }
}

// Fetch a single product by slug for the detail page (null if not found/error).
export async function getStrapiProductDetail(slug: string): Promise<any | null> {
  try {
    const res = await strapiGet(
      `products?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`,
      { revalidate: 60 }
    )
    const entity = res?.data?.[0]
    if (!entity) return null
    const mapped = mapStrapiProductDetail(entity)
    // Require at least a name + image to be considered usable.
    return mapped.name ? mapped : null
  } catch {
    return null
  }
}

// Related products (same productType), mapped to the RelatedProduct shape.
export async function getStrapiRelated(
  category: string,
  excludeSlug: string
): Promise<any[]> {
  try {
    const res = await strapiGet(
      `products?filters[productType][$eq]=${encodeURIComponent(
        category
      )}&filters[slug][$ne]=${encodeURIComponent(
        excludeSlug
      )}&populate=*&pagination[pageSize]=8`,
      { revalidate: 60 }
    )
    return (res?.data ?? []).map((e: any) => {
      const a = e.attributes ?? e
      const img = a.images?.data?.[0]?.attributes?.url ?? a.images?.[0]?.url
      return {
        id: String(e.id ?? a.slug),
        slug: a.slug,
        name: a.name,
        category: a.productType ?? 'Suit',
        price: Number(a.salePrice ?? a.price ?? 0),
        imageUrl: strapiMediaUrl(img),
      }
    })
  } catch {
    return []
  }
}
