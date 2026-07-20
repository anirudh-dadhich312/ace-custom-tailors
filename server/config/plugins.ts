export default ({ env }) => {
  // Use Cloudinary for media when credentials are present (production).
  // Falls back to Strapi's local upload provider for local dev, so the project
  // runs without Cloudinary keys.
  //
  // Why: Render's free tier uses an EPHEMERAL disk — locally-uploaded files are
  // wiped on every redeploy, leaving broken image URLs. Cloudinary stores media
  // off-box so it survives redeploys and is served from a CDN.
  const cloudName = env('CLOUDINARY_NAME')
  const apiKey = env('CLOUDINARY_KEY')
  const apiSecret = env('CLOUDINARY_SECRET')
  const useCloudinary = Boolean(cloudName && apiKey && apiSecret)

  if (!useCloudinary) return {}

  return {
    upload: {
      config: {
        provider: 'cloudinary',
        providerOptions: {
          cloud_name: cloudName,
          api_key: apiKey,
          api_secret: apiSecret,
        },
        actionOptions: {
          upload: {},
          uploadStream: {},
          delete: {},
        },
      },
    },
  }
}
