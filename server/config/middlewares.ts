export default [
  'strapi::logger',
  'strapi::errors',
  {
    // Allow Cloudinary-hosted media to load in the admin panel. Without this,
    // the default CSP blocks res.cloudinary.com in img-src/media-src, so image
    // previews show a broken-image icon in the Content Manager (the images
    // themselves are fine and serve correctly on the site).
    name: 'strapi::security',
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'connect-src': ["'self'", 'https:'],
          'img-src': [
            "'self'",
            'data:',
            'blob:',
            'market-assets.strapi.io',
            'res.cloudinary.com',
          ],
          'media-src': [
            "'self'",
            'data:',
            'blob:',
            'res.cloudinary.com',
          ],
          upgradeInsecureRequests: null,
        },
      },
    },
  },
  {
    name: 'strapi::cors',
    config: {
      // Restrict cross-origin requests to the known frontends. Extra origins
      // can be added via CORS_ORIGINS (comma-separated) without a code change.
      origin: [
        'https://www.acecustomtailors.com',
        'https://acecustomtailors.com',
        'https://ace-custom-tailors.vercel.app',
        'http://localhost:3000',
        ...(process.env.CORS_ORIGINS
          ? process.env.CORS_ORIGINS.split(',').map((o) => o.trim())
          : []),
      ],
    },
  },
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];
