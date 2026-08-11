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

  const plugins: Record<string, unknown> = {}

  if (useCloudinary) {
    plugins.upload = {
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
    }
  }

  // Transactional email via SMTP (nodemailer). Powers users-permissions emails —
  // notably forgot-password / reset-password. Without this Strapi falls back to
  // the `sendmail` provider, which cannot deliver on Render (no local MTA), so
  // the reset email silently never arrives even though the API returns ok.
  //
  // Works with any SMTP host. For Resend, set:
  //   SMTP_HOST=smtp.resend.com  SMTP_PORT=465  SMTP_USERNAME=resend
  //   SMTP_PASSWORD=<RESEND_API_KEY>  EMAIL_FROM=no-reply@acecustomtailors.com
  // Only activates when SMTP_HOST + credentials are present, so local dev and
  // the current deployment keep working until the env vars are added on Render.
  const smtpHost = env('SMTP_HOST')
  const smtpUser = env('SMTP_USERNAME')
  const smtpPass = env('SMTP_PASSWORD')
  if (smtpHost && smtpUser && smtpPass) {
    const fromAddress =
      env('EMAIL_FROM') || 'no-reply@acecustomtailors.com'
    plugins.email = {
      config: {
        provider: 'nodemailer',
        providerOptions: {
          host: smtpHost,
          port: env.int('SMTP_PORT', 465),
          secure: env.bool('SMTP_SECURE', true),
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        },
        settings: {
          defaultFrom: fromAddress,
          defaultReplyTo: env('EMAIL_REPLY_TO') || fromAddress,
        },
      },
    }
  }

  return plugins
}
