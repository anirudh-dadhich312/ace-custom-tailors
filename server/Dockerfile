# ---------------------------------------------------------------------------
# Strapi v4 production image (multi-stage).
# Strapi v4 requires Node 18-22 -> we pin Node 20 LTS.
# ---------------------------------------------------------------------------

# ---- Stage 1: build (installs ALL deps, compiles admin panel) --------------
FROM node:20-alpine AS builder

# Native build tooling some Strapi deps (sharp, better-sqlite3, swc) need.
RUN apk add --no-cache build-base gcc autoconf automake zlib-dev libpng-dev \
    vips-dev git python3

WORKDIR /app

# Install deps first (layer caching: only re-runs if package files change).
COPY package.json package-lock.json ./
RUN npm ci

# Copy source and build the admin panel + TS.
COPY . .
RUN npm run build

# ---- Stage 2: runtime (production deps only, smaller & safer) --------------
FROM node:20-alpine AS runner

RUN apk add --no-cache vips-dev

ENV NODE_ENV=production
WORKDIR /app

# Install ONLY production dependencies.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Bring over the built app from the builder stage.
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/build ./build
COPY --from=builder /app/config ./config
COPY --from=builder /app/src ./src
COPY --from=builder /app/public ./public
COPY --from=builder /app/database ./database
COPY --from=builder /app/favicon.png ./favicon.png
COPY --from=builder /app/tsconfig.json ./tsconfig.json

# Uploaded media persists via a volume mounted at /app/public/uploads.
RUN mkdir -p public/uploads && chown -R node:node /app
USER node

EXPOSE 1337
CMD ["npm", "run", "start"]
