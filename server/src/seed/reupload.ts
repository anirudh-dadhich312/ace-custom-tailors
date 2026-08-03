import { uploadImage, assetPath } from './upload'
import {
  productImageFiles,
  shopImageFiles,
  shopProducts,
} from './data'

// One-time migration: re-upload seed images (to the ACTIVE upload provider,
// i.e. Cloudinary in production) and re-attach them to existing products.
//
// Why: images were first uploaded to Render's ephemeral local disk and wiped on
// redeploy, leaving broken /uploads URLs. Setting Cloudinary keys only affects
// NEW uploads — existing records must be re-uploaded. Guarded by REUPLOAD_IMAGES
// so it runs once, then you unset the flag.
//
// Steps:
//   1) delete all existing media files (clears broken /uploads records so the
//      uploader doesn't "reuse by name")
//   2) re-upload the asset pool -> Cloudinary
//   3) re-link shop products (matched by slug) to their Cloudinary image
export async function reuploadImages(strapi: any) {
  const flag = process.env.REUPLOAD_IMAGES
  if (!(flag === 'true' || flag === '1')) return

  strapi.log.info('[reupload] REUPLOAD_IMAGES set — re-uploading media…')

  // 1) Delete existing media files so uploadImage() can't reuse broken records.
  // NOTE: the low-level query() API rejects limit:-1 — use a large positive cap.
  const existingFiles = await strapi.query('plugin::upload.file').findMany({
    limit: 1000,
  })
  for (const f of existingFiles) {
    try {
      await strapi.plugins.upload.services.upload.remove(f)
    } catch {
      // fall back to a raw delete if the provider remove fails
      try {
        await strapi.query('plugin::upload.file').delete({ where: { id: f.id } })
      } catch {}
    }
  }
  strapi.log.info(`[reupload] cleared ${existingFiles.length} old media files`)

  // 2) Re-upload the full asset pool (now goes to Cloudinary).
  const imageIdByFile: Record<string, number | null> = {}
  for (const file of [...productImageFiles, ...shopImageFiles]) {
    imageIdByFile[file] = await uploadImage(strapi, assetPath(file))
  }
  const uploaded = Object.values(imageIdByFile).filter(Boolean).length
  strapi.log.info(`[reupload] uploaded ${uploaded} images to provider`)

  // 3) Re-link shop products (by slug) to their image AND correct their
  //    productType/pattern (an earlier seed spread enrichment over these, so
  //    every product wrongly became "Formal Suit" / "Solid"). This restores the
  //    variety the shop filters need.
  let relinked = 0
  for (const sp of shopProducts) {
    const imgId = imageIdByFile[sp.img]
    const found = await strapi.entityService.findMany('api::product.product', {
      filters: { slug: sp.slug },
      limit: 1,
    })
    const product = Array.isArray(found) ? found[0] : found
    if (product) {
      await strapi.entityService.update('api::product.product', product.id, {
        data: {
          ...(imgId ? { images: [imgId] } : {}),
          productType: sp.productType,
          pattern: (sp as any).pattern ?? 'Solid',
        },
      })
      relinked++
    }
  }

  // Re-link the original enriched products + categories + wedding packages to a
  // cycled image so nothing is left with a broken picture.
  const pool = [...productImageFiles, ...shopImageFiles]
    .map((f) => imageIdByFile[f])
    .filter(Boolean) as number[]
  if (pool.length) {
    const allProducts = await strapi.entityService.findMany(
      'api::product.product',
      { fields: ['id'], populate: { images: true }, limit: 1000 }
    )
    let i = 0
    for (const p of allProducts) {
      const hasImg = p.images && p.images.length
      if (!hasImg) {
        await strapi.entityService.update('api::product.product', p.id, {
          data: { images: [pool[i % pool.length]] },
        })
        i++
      }
    }
    const cats = await strapi.entityService.findMany('api::category.category', {
      fields: ['id'],
      limit: 1000,
    })
    let ci = 0
    for (const c of cats) {
      await strapi.entityService.update('api::category.category', c.id, {
        data: { image: pool[ci % pool.length] },
      })
      ci++
    }
  }

  strapi.log.info(
    `[reupload] done — relinked ${relinked} shop products (+ fallbacks)`
  )
}
