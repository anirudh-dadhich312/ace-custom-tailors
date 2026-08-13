// Extends the users-permissions plugin with a SAFE "update my own profile"
// endpoint. We deliberately do NOT grant the built-in `user.update` action
// (which lets an authenticated user update ANY user by id). Instead we add
// `PUT /api/users/me`, which only ever updates ctx.state.user (the caller),
// and whitelists profile fields so role/password/blocked can never be set here.

const EDITABLE_FIELDS = [
  'firstName',
  'lastName',
  'phone',
  'altPhone',
  'preferredContact',
  'dateOfBirth',
  'gender',
  'addresses',
  'preferences',
  'measurements',
  'cart',
  'wishlist',
] as const;

// These are unbounded json columns — cap their serialized size so a client
// can't PUT multi-MB blobs to bloat the DB (cheap storage-exhaustion).
const JSON_FIELDS = [
  'addresses',
  'preferences',
  'measurements',
  'cart',
  'wishlist',
] as const;
const MAX_JSON_BYTES = 64 * 1024; // 64 KB — cart can hold more lines than a profile field.

export default (plugin: any) => {
  // Custom controller action: update the authenticated user's own profile.
  plugin.controllers.user.updateMe = async (ctx: any) => {
    const user = ctx.state.user;
    if (!user || !user.id) {
      return ctx.unauthorized('You must be logged in.');
    }

    const body = ctx.request.body ?? {};
    const data: Record<string, unknown> = {};
    for (const key of EDITABLE_FIELDS) {
      if (key in body) data[key] = body[key];
    }

    // Reject oversized JSON payloads before writing.
    for (const key of JSON_FIELDS) {
      if (key in data) {
        let size = 0;
        try {
          size = Buffer.byteLength(JSON.stringify(data[key] ?? null), 'utf8');
        } catch {
          return ctx.badRequest(`Invalid ${key} payload.`);
        }
        if (size > MAX_JSON_BYTES) {
          return ctx.badRequest(`${key} is too large.`);
        }
      }
    }

    const updated = await strapi
      .plugin('users-permissions')
      .service('user')
      .edit(user.id, data);

    // Strip sensitive fields before returning.
    const {
      password,
      resetPasswordToken,
      confirmationToken,
      ...safe
    } = updated;
    ctx.body = safe;
  };

  // Register the route. Must come before the plugin's `/users/:id` route so
  // "me" isn't captured as an :id param.
  plugin.routes['content-api'].routes.unshift({
    method: 'PUT',
    path: '/users/me',
    handler: 'user.updateMe',
    config: {
      prefix: '',
      policies: [],
    },
  });

  return plugin;
};
