import { uploadImage, assetPath } from './upload'
import { womenCategories, womenProducts } from './womenData'

// One-time migration: seed the Women's Hub + wedding "all-suits" catalog as real
// Strapi products (with categories + images), so the new pages can read them
// from the API. Reuses the flat asset filenames copied into scripts/figma/assets
// (w-<folder>-<basename>.png). Idempotent: skips products/categories that already
// exist, and uploadImage() dedupes by filename.
//
// Runnable on-demand (returns a report) or via the SEED_WOMEN=true boot flag.

function assetName(imageSrc: string): string {
  // Mirror the copy step: w-<parentFolder>-<basename>
  const parts = imageSrc.split('/')
  const base = parts[parts.length - 1]
  const parent = parts[parts.length - 2]
  return `w-${parent}-${base}`
}

export async function runWomenSeed(strapi: any) {
  const report: any = { categories: [], created: [], skipped: [], errors: [] }

  // 1. Ensure the group categories exist.
  const catIdBySlug: Record<string, number> = {}
  for (const c of womenCategories) {
    try {
      const existing = await strapi.entityService.findMany('api::category.category', {
        filters: { slug: c.slug },
        limit: 1,
      })
      const found = Array.isArray(existing) ? existing[0] : existing
      if (found) {
        catIdBySlug[c.slug] = found.id
        report.categories.push({ slug: c.slug, status: 'exists', id: found.id })
      } else {
        const created = await strapi.entityService.create('api::category.category', {
          data: {
            name: c.name,
            slug: c.slug,
            displayOrder: c.displayOrder,
            isActive: true,
          },
        })
        catIdBySlug[c.slug] = created.id
        report.categories.push({ slug: c.slug, status: 'created', id: created.id })
      }
    } catch (e: any) {
      report.errors.push({ where: `category ${c.slug}`, error: e?.message ?? String(e) })
    }
  }

  // Resolve the pre-existing wedding-suits category too (products reference it).
  try {
    const w = await strapi.entityService.findMany('api::category.category', {
      filters: { slug: 'wedding-suits' },
      limit: 1,
    })
    const wf = Array.isArray(w) ? w[0] : w
    if (wf) catIdBySlug['wedding-suits'] = wf.id
  } catch {
    /* ignore */
  }

  // 2. Create products (skip if slug already exists).
  for (const p of womenProducts) {
    try {
      const existing = await strapi.entityService.findMany('api::product.product', {
        filters: { slug: p.slug },
        limit: 1,
      })
      const found = Array.isArray(existing) ? existing[0] : existing
      if (found) {
        // Already created — but publish it if it's still a draft (earlier runs
        // created drafts that the public API hides).
        if (!found.publishedAt) {
          await strapi.entityService.update('api::product.product', found.id, {
            data: { publishedAt: new Date().toISOString() },
          })
          report.created.push({ slug: p.slug, republished: true })
        } else {
          report.skipped.push(p.slug)
        }
        continue
      }

      const imgId = await uploadImage(strapi, assetPath(assetName(p.imageSrc)))
      const catId = catIdBySlug[p.categorySlug]

      await strapi.entityService.create('api::product.product', {
        data: {
          name: p.name,
          slug: p.slug,
          price: p.price,
          productType: p.subType, // sub-style slug — page tabs filter on this
          ...(catId ? { category: catId } : {}),
          ...(imgId ? { images: [imgId] } : {}),
          isActive: true,
          isCustomizable: true,
          shortDescription: p.name,
          // product has draftAndPublish on — publish immediately so the public
          // API returns these (otherwise they're hidden drafts).
          publishedAt: new Date().toISOString(),
        },
      })
      report.created.push({ slug: p.slug, img: !!imgId, cat: !!catId })
    } catch (e: any) {
      report.errors.push({ slug: p.slug, error: e?.message ?? String(e) })
    }
  }

  report.summary = {
    categories: report.categories.length,
    created: report.created.length,
    skipped: report.skipped.length,
    errors: report.errors.length,
  }
  strapi.log.info(
    `[womenSeed] done — ${report.created.length} created, ${report.skipped.length} skipped, ${report.errors.length} errors`
  )
  return report
}

// Boot entry (gated by SEED_WOMEN).
export async function seedWomen(strapi: any) {
  const flag = process.env.SEED_WOMEN
  if (!(flag === 'true' || flag === '1')) return
  strapi.log.info('[womenSeed] SEED_WOMEN set — seeding women/wedding catalog…')
  await runWomenSeed(strapi)
}
