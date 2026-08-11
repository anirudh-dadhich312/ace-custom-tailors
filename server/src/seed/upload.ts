import { existsSync, statSync } from 'node:fs'
import { basename, join } from 'node:path'

// Uploads a local image into Strapi's media library using the upload plugin's
// service, returning the created file's id (or null). Idempotent-ish: reuses an
// existing file with the same name if already uploaded.
export async function uploadImage(
  strapi: any,
  absPath: string
): Promise<number | null> {
  if (!existsSync(absPath)) {
    strapi.log.warn(`[seed] image not found: ${absPath}`)
    return null
  }

  const name = basename(absPath)
  const nameNoExt = name.replace(/\.[^.]+$/, '')

  // Reuse if already uploaded to keep re-seeds cheap and idempotent. NOTE: the
  // upload below stores the media record's `name` as `nameNoExt` (extension
  // stripped), so the dedupe MUST look up by `nameNoExt` — querying by the full
  // filename never matched, which silently re-uploaded the whole asset pool
  // (duplicate media + Cloudinary churn) on every re-seed.
  const existing = await strapi
    .query('plugin::upload.file')
    .findOne({ where: { name: nameNoExt } })
  if (existing) return existing.id

  const stats = statSync(absPath)
  const ext = name.split('.').pop()?.toLowerCase() || 'png'
  const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : 'image/png'

  // Strapi 4.26's upload service reads file.name / file.path / file.type / file.size
  // (verified in plugin-upload/server/services/upload.js: enhanceAndValidateFile
  // uses `filename: file.name` and `currentFile.filepath = file.path`).
  const uploaded = await strapi
    .plugin('upload')
    .service('upload')
    .upload({
      data: {
        fileInfo: {
          name: nameNoExt,
          alternativeText: nameNoExt,
          caption: nameNoExt,
        },
      },
      files: {
        name,
        path: absPath,
        type: mime,
        size: stats.size,
      },
    })

  const file = Array.isArray(uploaded) ? uploaded[0] : uploaded
  return file?.id ?? null
}

// Assets live in server/scripts/figma/assets.
export function assetPath(fileName: string): string {
  return join(process.cwd(), 'scripts', 'figma', 'assets', fileName)
}
