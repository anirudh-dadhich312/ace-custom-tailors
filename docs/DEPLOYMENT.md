# Ace Custom Tailors — Deployment Guide (DevOps)

This guide explains **what the app is, how it's structured, and exactly how to
deploy it** on a single Linux server using Docker Compose. It's written to be
followed step-by-step *and* to explain the "why" behind each step.

---

## 1. Architecture (what you're deploying)

Three containers on one private Docker network:

```
                 Internet (HTTPS)
                       │
              ┌────────▼────────┐
              │  Reverse proxy  │  nginx / Caddy / Traefik  (you provide)
              │  (TLS, routing) │  - terminates HTTPS
              └───┬─────────┬───┘  - routes by domain
                  │         │
   www.acecustomtailors.com │ api.acecustomtailors.com
                  │         │
          ┌───────▼──┐  ┌───▼────────┐
          │  client  │  │   strapi   │   (Next.js / Strapi containers)
          │  :3000   │  │   :1337    │
          └──────────┘  └─────┬──────┘
                              │  (private network only)
                        ┌─────▼──────┐
                        │  postgres  │   (never exposed publicly)
                        │   :5432    │
                        └────────────┘
```

- **client** — Next.js 14 frontend (the website).
- **strapi** — Strapi v4 headless CMS + REST API (products, pages, form submissions).
- **postgres** — the database. Only the other containers can reach it.
- **Reverse proxy** — you run this on the host (or as another container) to add
  HTTPS and route domains to the right container. **We do not ship one** so you
  can use your standard (nginx/Caddy/Traefik). A sample nginx config is in §7.

Repo layout:
```
ace-custom-tailors/
├── client/            Next.js app     (Dockerfile inside)
├── server/            Strapi app      (Dockerfile inside)
├── docker-compose.prod.yml            production stack
├── .env.production.example            copy -> .env, fill secrets
└── docs/              this guide + API docs
```

---

## 2. Server prerequisites

- A Linux VPS (Ubuntu 22.04+ recommended), 2 vCPU / 4 GB RAM minimum
  (Strapi's admin build is memory-hungry; 4 GB avoids OOM during build).
- **Docker Engine + Docker Compose plugin** installed:
  ```bash
  curl -fsSL https://get.docker.com | sh
  sudo usermod -aG docker $USER   # log out/in after this
  docker compose version          # verify the plugin is present
  ```
- A domain with DNS A-records pointing at the server, e.g.
  `www.acecustomtailors.com` and `api.acecustomtailors.com`.
- Ports 80/443 open in the firewall (for the reverse proxy). Do **not** open 5432.

---

## 3. Get the code + configure secrets

```bash
git clone <repo-url> ace-custom-tailors
cd ace-custom-tailors

cp .env.production.example .env
```

Now edit `.env` and fill EVERY `CHANGE_ME`. Generate secrets on the server:

```bash
# Database password
openssl rand -base64 24

# Strapi APP_KEYS need FOUR values (comma-separated in the file):
for i in 1 2 3 4; do openssl rand -base64 16; done

# The remaining Strapi salts/secrets (one each):
openssl rand -base64 16   # API_TOKEN_SALT
openssl rand -base64 16   # ADMIN_JWT_SECRET
openssl rand -base64 16   # TRANSFER_TOKEN_SALT
openssl rand -base64 16   # JWT_SECRET

# CRON_SECRET (any long random string)
openssl rand -hex 24
```

> **Why fresh secrets?** The dev `.env` values are public-ish (they're on the
> developer's machine). Production must use unique, secret values or the admin
> panel / tokens can be forged.

Set the public URLs in `.env`:
- `NEXT_PUBLIC_STRAPI_URL=https://api.acecustomtailors.com` (the browser calls
  this directly for media/images, so it must be the **public** proxied URL).
- `NEXT_PUBLIC_SITE_URL=https://www.acecustomtailors.com`

Leave optional integrations (Resend, Twilio, Tawk, Meilisearch) blank if not
ready — the app degrades gracefully without them.

---

## 4. First deploy (with starter content)

For the **first** deploy we let the seed load starter data. Confirm `.env` has:
```
SEED_ENABLED=true
```

Build and start everything:
```bash
docker compose -f docker-compose.prod.yml up -d --build
```

What happens:
1. `postgres` starts, creates the DB + user, becomes healthy.
2. `strapi` builds (first build takes several minutes — it compiles the admin
   panel), connects to Postgres, **creates all tables**, grants public API
   permissions, and **seeds** starter products/testimonials/pages + uploads
   sample images.
3. `client` builds and starts.

Watch the logs:
```bash
docker compose -f docker-compose.prod.yml logs -f strapi
# look for: "[seed] done" and "Welcome back!" / server started on 1337
```

### Create the Strapi admin user
Open `https://api.acecustomtailors.com/admin` (once the proxy is set up, §7) and
register the first admin. This is the super-admin — use the client's/owner's
details or your own, then create a limited "Editor" role for the client.

---

## 5. Turn OFF seeding (important second step)

After the first deploy succeeds, edit `.env`:
```
SEED_ENABLED=false
```
Then recreate just Strapi so it never re-seeds on future restarts:
```bash
docker compose -f docker-compose.prod.yml up -d --force-recreate strapi
```

> **Why?** The seed only runs on an empty catalog, but flipping the flag off is
> a belt-and-suspenders guarantee that redeploys never touch content the client
> has edited.

---

## 6. Redeploying after code changes

```bash
git pull
docker compose -f docker-compose.prod.yml up -d --build
```
Only changed images rebuild. Data in the `ace_pgdata` and `ace_uploads` volumes
is preserved. `SEED_ENABLED=false` ensures content is untouched.

---

## 7. Reverse proxy + HTTPS (example: nginx + Let's Encrypt)

The simplest robust option is **Caddy** (auto-HTTPS). If you prefer nginx:

`/etc/nginx/sites-available/ace.conf`:
```nginx
# Frontend
server {
  server_name www.acecustomtailors.com acecustomtailors.com;
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
  listen 80;
}

# Backend (Strapi admin + API + media)
server {
  server_name api.acecustomtailors.com;
  client_max_body_size 50M;         # allow media uploads
  location / {
    proxy_pass http://127.0.0.1:1337;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
  listen 80;
}
```
For this to work, expose the container ports to localhost by uncommenting the
`ports:` lines in `docker-compose.prod.yml` (`3000:3000`, `1337:1337`) — they'll
bind to the host, and nginx proxies to them. Then:
```bash
sudo ln -s /etc/nginx/sites-available/ace.conf /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d www.acecustomtailors.com -d acecustomtailors.com -d api.acecustomtailors.com
```
`certbot` adds the HTTPS (443) blocks + auto-renewal.

> **Strapi behind a proxy:** set `url` awareness via the public URL. Strapi v4
> respects `X-Forwarded-*` headers; if the admin login misbehaves over HTTPS,
> set `STRAPI_ADMIN_BACKEND_URL=https://api.acecustomtailors.com` in the strapi
> service env and rebuild.

---

## 8. Backups (do this before launch)

**Database** (run via cron, e.g. nightly):
```bash
docker exec ace-postgres pg_dump -U ace_admin ace_tailors | gzip > backup-$(date +%F).sql.gz
```
Restore:
```bash
gunzip -c backup-YYYY-MM-DD.sql.gz | docker exec -i ace-postgres psql -U ace_admin -d ace_tailors
```

**Uploaded media** lives in the `ace_uploads` volume:
```bash
docker run --rm -v ace-custom-tailors_ace_uploads:/data -v $PWD:/backup alpine \
  tar czf /backup/uploads-$(date +%F).tar.gz -C /data .
```

Store both off-server (S3/backup service).

---

## 9. Operations cheat-sheet

```bash
# status / logs
docker compose -f docker-compose.prod.yml ps
docker compose -f docker-compose.prod.yml logs -f strapi
docker compose -f docker-compose.prod.yml logs -f client

# restart one service
docker compose -f docker-compose.prod.yml restart strapi

# stop everything (data kept)
docker compose -f docker-compose.prod.yml down

# stop AND delete data volumes (DANGER — wipes DB + uploads)
docker compose -f docker-compose.prod.yml down -v

# open a DB shell
docker exec -it ace-postgres psql -U ace_admin -d ace_tailors
```

---

## 10. Security checklist

- [ ] All `CHANGE_ME` secrets replaced with generated values.
- [ ] `.env` file permissions locked down: `chmod 600 .env`.
- [ ] `.env` is NOT committed to git (it's gitignored).
- [ ] Postgres has **no** public `ports:` mapping.
- [ ] Firewall: only 80/443 (and SSH) open; 5432/1337/3000 not public.
- [ ] HTTPS enforced (certbot/Caddy); HTTP redirects to HTTPS.
- [ ] Strapi admin uses a strong password; client gets a limited role.
- [ ] `SEED_ENABLED=false` after first deploy.
- [ ] Automated DB + uploads backups configured and tested.

---

## 11. Notes / known follow-ups

- **Node version:** images pin **Node 20** (Strapi v4 supports 18–22). The
  local `.node22/` folder is a dev convenience only — not used in Docker.
- **Frontend image size:** adding `output: 'standalone'` to
  `client/next.config.mjs` enables a much smaller runtime image. Optional.
- **Only the homepage is built on the frontend so far** — other pages' backend
  APIs exist (see `docs/FIGMA-COVERAGE.md`) and can be wired up later.
- **API reference + Postman collection:** `docs/API.md`,
  `docs/ace-api.postman_collection.json`.
