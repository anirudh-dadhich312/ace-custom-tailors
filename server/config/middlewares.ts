export default [
  'strapi::logger',
  'strapi::errors',
  'strapi::security',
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
