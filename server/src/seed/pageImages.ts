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
// These use the ACTUAL page images copied from client/public/images into the
// asset folder (page-*.png), so the CMS holds the correct designed images — not
// the generic mosaic collages the first migration cycled in. We only set hero,
// hero background, and gallery (the big, visible slots). We deliberately do NOT
// cycle generic images into fabrics/features/process — that caused mismatched,
// repeated images. Those stay empty so the frontend uses its proper static art.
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
  cyclePool?: string[]
}> = [
  {
    uid: 'api::custom-suits-page.custom-suits-page',
    heroImage: 'page-customsuits-hero.png',
    heroBackground: 'page-customsuits-hero.png',
    galleryImage: 'page-customsuits-gallery.png',
  },
  {
    uid: 'api::made-to-measure-page.made-to-measure-page',
    heroImage: 'page-m2m-hero.png',
    heroBackground: 'page-m2m-hero.png',
    introImage: 'page-m2m-intro.png',
    galleryImage: 'page-m2m-gallery.png',
  },
  {
    uid: 'api::wedding-suits-page.wedding-suits-page',
    heroImage: 'page-wedding-hero.png',
    heroBackground: 'page-wedding-hero.png',
    galleryImage: 'page-wedding-gallery.png',
  },
  {
    uid: 'api::custom-dresses-page.custom-dresses-page',
    heroImage: 'page-women-hero.png',
    heroBackground: 'page-women-hero.png',
    galleryImage: 'page-women-gallery.png',
  },
  {
    uid: 'api::alterations-page.alterations-page',
    heroImage: 'page-alterations-hero.png',
    heroBackground: 'page-alterations-hero.png',
    // Distinct image per slot so each CMS field has its own media key (not all
    // pointing at "page-alterations-hero"). whyChooseUs + fitCta reuse the two
    // real alterations assets that exist; the frontend prefers these CMS images.
    whyChooseUsImage: 'page-alterations-gallery.png',
    fitCtaImage: 'page-alterations-hero.png',
    galleryImage: 'page-alterations-gallery.png',
  },
  {
    uid: 'api::about-page.about-page',
    heroImage: 'page-about-hero.png',
    heroBackground: 'page-about-hero.png',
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

      // Repeatable components: the first migration cycled generic mosaic/shop
      // images into these, causing mismatched/repeated images. Clear those
      // images (set to null) so the frontend uses its proper static art. Only
      // set images if a cyclePool is explicitly provided (none are now).
      const clearOrCycle = async (items: any) => {
        if (!Array.isArray(items) || items.length === 0) return undefined
        if (plan.cyclePool && plan.cyclePool.length) {
          return cycleImages(items, plan.cyclePool, upload)
        }
        // Rebuild each item WITHOUT an image (null clears the media relation).
        return items.map((it: any) => ({ ...stripComponentMeta(it), image: null }))
      }
      data.features = await clearOrCycle(current.features)
      data.serviceHighlights = await clearOrCycle(current.serviceHighlights)
      data.processSteps = await clearOrCycle(current.processSteps)
      data.fabrics = await clearOrCycle(current.fabrics)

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
