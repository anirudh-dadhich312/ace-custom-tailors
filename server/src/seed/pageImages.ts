import { uploadImage, assetPath } from './upload'

// One-time migration: attach images to the landing-page SINGLE-TYPES.
//
// Why a separate migration (not the seed): the seed creates single-types with
// `entityService.create` guarded by an "already exists" check — it never
// UPDATES an existing page. Since the pages already exist in production, a
// re-seed skips them and changes nothing. This migration UPDATES the existing
// single-types in place, uploading the shared asset pool (to the active
// provider = Cloudinary in prod) and setting each component's single-media
// `image` field so the client sees a real image in Strapi they can swap.
//
// Guarded by SEED_PAGE_IMAGES so it runs once — set it true, deploy, then unset.
//
// Idempotency: uploadImage() dedupes by filename, so re-runs reuse the same
// media ids rather than piling up duplicates.

// The single-types to update and which component fields carry a single image.
// Image filenames are from the existing seed asset pool (server/scripts/figma/assets).
const PAGE_IMAGE_PLAN: Array<{
  uid: string
  heroImage?: string
  heroBackground?: string
  introImage?: string
  whyChooseUsImage?: string
  whyChooseBackground?: string
  consultationImage?: string
  fitCtaImage?: string
  galleryImage?: string
  // Cycle these across repeatable components (features, processSteps, fabrics).
  cyclePool: string[]
}> = [
  {
    uid: 'api::custom-suits-page.custom-suits-page',
    heroImage: 'hero-suit.png',
    heroBackground: 'hero-suit.png',
    introImage: 'mosaic-men.png',
    whyChooseBackground: 'mosaic-customize.png',
    consultationImage: 'mosaic-accessories.png',
    galleryImage: 'mosaic-men.png',
    cyclePool: ['shop-2843.png', 'shop-2849.png', 'shop-2855.png', 'shop-2864.png'],
  },
  {
    uid: 'api::made-to-measure-page.made-to-measure-page',
    heroImage: 'hero-suit.png',
    heroBackground: 'hero-suit.png',
    introImage: 'mosaic-customize.png',
    whyChooseBackground: 'mosaic-men.png',
    consultationImage: 'mosaic-accessories.png',
    galleryImage: 'mosaic-customize.png',
    cyclePool: ['shop-2843.png', 'shop-2849.png', 'shop-2855.png', 'shop-2864.png'],
  },
  {
    uid: 'api::wedding-suits-page.wedding-suits-page',
    heroImage: 'wedding-banner.png',
    heroBackground: 'wedding-banner.png',
    introImage: 'mosaic-men.png',
    whyChooseBackground: 'wedding-banner.png',
    consultationImage: 'mosaic-accessories.png',
    galleryImage: 'wedding-banner.png',
    cyclePool: ['shop-2843.png', 'shop-2849.png', 'shop-2855.png', 'shop-2864.png'],
  },
  {
    uid: 'api::custom-dresses-page.custom-dresses-page',
    heroImage: 'mosaic-women.png',
    heroBackground: 'mosaic-women.png',
    introImage: 'mosaic-women.png',
    whyChooseBackground: 'mosaic-customize.png',
    consultationImage: 'mosaic-accessories.png',
    galleryImage: 'mosaic-women.png',
    cyclePool: ['shop-2843.png', 'shop-2849.png', 'shop-2855.png', 'shop-2864.png'],
  },
  {
    uid: 'api::alterations-page.alterations-page',
    heroImage: 'mosaic-customize.png',
    heroBackground: 'mosaic-customize.png',
    whyChooseUsImage: 'mosaic-men.png',
    fitCtaImage: 'mosaic-accessories.png',
    galleryImage: 'mosaic-customize.png',
    cyclePool: ['shop-2843.png', 'shop-2849.png', 'shop-2855.png', 'shop-2864.png'],
  },
  {
    uid: 'api::about-page.about-page',
    heroImage: 'hero-suit.png',
    heroBackground: 'hero-suit.png',
    cyclePool: ['mosaic-men.png', 'mosaic-women.png', 'mosaic-customize.png'],
  },
]

// Boot-time entry: only runs when SEED_PAGE_IMAGES is set.
export async function seedPageImages(strapi: any) {
  const flag = process.env.SEED_PAGE_IMAGES
  if (!(flag === 'true' || flag === '1')) return
  strapi.log.info('[pageImages] SEED_PAGE_IMAGES set — attaching images…')
  await runPageImages(strapi)
}

// Core logic, returns a diagnostic report. Callable on-demand from a debug
// route so we can see exactly what happens without reading server logs.
export async function runPageImages(strapi: any) {
  const report: any = { assetDir: assetPath(''), uploads: {}, pages: [] }
  let updated = 0
  // Cache uploads by filename so repeated files across pages reuse one media id.
  const idByFile: Record<string, number | null> = {}
  const upload = async (file?: string): Promise<number | null> => {
    if (!file) return null
    if (!(file in idByFile)) {
      idByFile[file] = await uploadImage(strapi, assetPath(file))
    }
    return idByFile[file]
  }

  for (const plan of PAGE_IMAGE_PLAN) {
    try {
      // Read the current single-type with ALL components populated. Use '*' —
      // naming fields that don't exist on a given content-type (e.g. fitCta on
      // custom-suits-page) makes entityService THROW in Strapi 4.26, which would
      // skip the whole page. '*' populates whatever components the page has.
      const found: any = await strapi.entityService.findMany(plan.uid, {
        populate: '*',
      })
      // Single-types normally return an object; guard against an array too.
      const current: any = Array.isArray(found) ? found[0] : found
      if (!current || !current.id) {
        strapi.log.warn(`[pageImages] ${plan.uid} not found (or no id) — skipping`)
        continue
      }
      strapi.log.info(`[pageImages] ${plan.uid} found (id=${current.id}) — building images…`)

      const data: any = {}

      // Hero — set image + backgroundImage, preserve existing text fields.
      if (current.hero) {
        data.hero = {
          ...stripComponentMeta(current.hero),
          ...(await maybe('image', upload, plan.heroImage)),
          ...(await maybe('backgroundImage', upload, plan.heroBackground)),
        }
      }

      // Intro / whyChooseUs (content-with-image).
      if (current.intro && plan.introImage) {
        data.intro = {
          ...stripComponentMeta(current.intro),
          image: await upload(plan.introImage),
        }
      }
      if (current.whyChooseUs && plan.whyChooseUsImage) {
        data.whyChooseUs = {
          ...stripComponentMeta(current.whyChooseUs),
          image: await upload(plan.whyChooseUsImage),
        }
      }

      // Top-level whyChooseBackground media field.
      if (plan.whyChooseBackground) {
        const wb = await upload(plan.whyChooseBackground)
        if (wb) data.whyChooseBackground = wb
      }

      // CTA banners.
      if (current.consultationBanner && plan.consultationImage) {
        data.consultationBanner = {
          ...stripComponentMeta(current.consultationBanner),
          image: await upload(plan.consultationImage),
        }
      }
      if (current.fitCta && plan.fitCtaImage) {
        data.fitCta = {
          ...stripComponentMeta(current.fitCta),
          image: await upload(plan.fitCtaImage),
        }
      }

      // Gallery image-block.
      if (plan.galleryImage) {
        data.galleryImage = {
          ...(current.galleryImage ? stripComponentMeta(current.galleryImage) : {}),
          image: await upload(plan.galleryImage),
        }
      }

      // Repeatable components — cycle the pool across each item.
      data.features = await cycleImages(current.features, plan.cyclePool, upload)
      data.serviceHighlights = await cycleImages(
        current.serviceHighlights,
        plan.cyclePool,
        upload
      )
      data.processSteps = await cycleImages(current.processSteps, plan.cyclePool, upload)
      data.fabrics = await cycleImages(current.fabrics, plan.cyclePool, upload)

      // Drop undefined repeatable keys (component wasn't present on this page).
      for (const k of ['features', 'serviceHighlights', 'processSteps', 'fabrics']) {
        if (data[k] === undefined) delete data[k]
      }

      const setKeys = Object.keys(data)
      await strapi.entityService.update(plan.uid, current.id, { data })
      updated++
      report.pages.push({ uid: plan.uid, ok: true, setFields: setKeys })
      strapi.log.info(
        `[pageImages] updated ${plan.uid} — set fields: [${setKeys.join(', ')}]`
      )
    } catch (e: any) {
      report.pages.push({
        uid: plan.uid,
        ok: false,
        error: e?.message ?? String(e),
        details: e?.details,
      })
      strapi.log.error(
        `[pageImages] failed for ${plan.uid}: ${e?.message ?? e}` +
          (e?.details ? ` details=${JSON.stringify(e.details)}` : '')
      )
    }
  }
  report.uploads = idByFile
  report.updatedPages = updated

  const totalUploaded = Object.values(idByFile).filter(Boolean).length
  strapi.log.info(
    `[pageImages] done — updated ${updated}/${PAGE_IMAGE_PLAN.length} pages, ${totalUploaded} images uploaded`
  )
  report.totalUploaded = totalUploaded
  return report
}

// Strapi returns component objects with id/createdAt etc.; strip those so an
// update rebuilds the component cleanly (keeps the real content fields).
function stripComponentMeta(comp: any): any {
  if (!comp || typeof comp !== 'object') return {}
  const { id, __component, createdAt, updatedAt, image, backgroundImage, ...rest } = comp
  return rest
}

// Return { [field]: id } only when an upload succeeds, so we never null out an
// existing image with a failed upload.
async function maybe(
  field: string,
  upload: (f?: string) => Promise<number | null>,
  file?: string
): Promise<Record<string, number>> {
  const id = await upload(file)
  return id ? { [field]: id } : {}
}

// Rebuild a repeatable component array, assigning a cycled image to each item.
// Returns undefined when the input isn't a populated array.
async function cycleImages(
  items: any,
  pool: string[],
  upload: (f?: string) => Promise<number | null>
): Promise<any[] | undefined> {
  if (!Array.isArray(items) || items.length === 0) return undefined
  const ids: number[] = []
  for (const f of pool) {
    const id = await upload(f)
    if (id) ids.push(id)
  }
  if (ids.length === 0) return undefined
  return items.map((it: any, i: number) => ({
    ...stripComponentMeta(it),
    image: ids[i % ids.length],
  }))
}
