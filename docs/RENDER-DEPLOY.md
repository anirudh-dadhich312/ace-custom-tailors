# Deploy the Backend to Render (free tier) — Client Demo

This deploys the **Strapi backend + PostgreSQL** to Render's free tier using the
`render.yaml` blueprint at the repo root. Good for a client demo.

> ⚠️ **Free-tier caveats (fine for a demo, not production):**
> - **Cold starts:** the free web service sleeps after ~15 min idle; the next
>   request takes ~30–50s to wake. Open the site a minute before showing the client.
> - **Postgres expires ~30 days** after creation on the free plan. Upgrade the DB
>   plan (or recreate) before it lapses if the demo runs long.
> - Free web service has limited RAM — Strapi's admin build is heavy but fits.

---

## Steps

### 1. Push the deploy files to `main`
`render.yaml` and the seed flag must be on the branch Render tracks (done by the
repo owner). Confirm `render.yaml` exists at the repo root on `main`.

### 2. Create a Render account
Sign up at https://render.com with the **GitHub account that owns the repo**
(`anirudh-dadhich312`) so Render can access the private repo.

### 3. Deploy the Blueprint
1. Render dashboard → **New +** → **Blueprint**.
2. Connect the **`ace-custom-tailors`** repo. Render detects `render.yaml`.
3. Review the plan: it will create
   - **`ace-tailors-db`** — free PostgreSQL
   - **`ace-tailors-strapi`** — free web service (from `server/`)
   All secrets (`APP_KEYS`, JWT, etc.) are auto-generated; the DB connection is
   auto-wired. `SEED_ENABLED=true` for this first deploy.
4. Click **Apply**. First build takes ~5–10 min (Strapi compiles the admin panel).

### 4. Watch the deploy
Open the `ace-tailors-strapi` service → **Logs**. Look for:
```
[seed] done
Strapi started ... /admin
```
Your backend URL will be like `https://ace-tailors-strapi.onrender.com`.

### 5. Create the Strapi admin user
Visit `https://<your-service>.onrender.com/admin` and register the first admin
(super-admin). Use the owner's details; later create a limited "Editor" role for
the client under **Settings → Administration Panel → Users**.

### 6. Verify the API
```
https://<your-service>.onrender.com/api/products?populate=*
https://<your-service>.onrender.com/api/custom-suits-page?populate=deep
```
Should return the seeded content with image URLs.

### 7. Turn OFF seeding (after first successful deploy)
In the `ace-tailors-strapi` service → **Environment** → set `SEED_ENABLED=false`
→ **Save** (this triggers a redeploy). Prevents any re-seeding over client edits.

---

## Connect the frontend (Vercel) to this backend
When deploying the frontend to Vercel, set:
```
NEXT_PUBLIC_STRAPI_URL=https://<your-service>.onrender.com
```
Also add that Render hostname to `client/next.config.mjs` `images.remotePatterns`
so Next can render Strapi-hosted images. (Frontend team can do this in the merge.)

---

## Media uploads note
Render's free web service has an **ephemeral filesystem** — uploaded media via
the Strapi admin is **lost on redeploy**. The seeded images survive (they re-seed),
but for the client to upload lasting media, configure a Render **persistent disk**
(paid) or an upload provider (Cloudinary/S3 via `@strapi/provider-upload-*`).
For a short demo this usually doesn't matter.

---

## Troubleshooting
- **Build OOM / killed:** free RAM is tight. Retry the deploy; if it persists,
  temporarily bump the instance to a paid tier for the build, then back.
- **DB SSL errors:** ensure `DATABASE_SSL=true` and
  `DATABASE_SSL_REJECT_UNAUTHORIZED=false` (both set in `render.yaml`).
- **Admin login loops over HTTPS:** add env `STRAPI_ADMIN_BACKEND_URL` =
  your full `https://<service>.onrender.com` and redeploy.
- **Cold start feels broken:** first request after idle just needs ~30–50s.
