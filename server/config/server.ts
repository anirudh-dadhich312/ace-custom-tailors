export default ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  // Public absolute URL (set PUBLIC_URL on Render). `proxy` must be true behind
  // Render/Vercel TLS termination so Strapi builds https:// redirects/URLs
  // instead of the internal http:// host.
  url: env('PUBLIC_URL', undefined),
  proxy: env.bool('IS_PROXIED', false),
  app: {
    keys: env.array('APP_KEYS'),
  },
  webhooks: {
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
  },
});
