FROM oven/bun:1.3-alpine AS base
WORKDIR /app

# ── Install stage (cache deps separately) ──────────────────────────────────
FROM base AS installer

# Copy workspace manifests only (better layer caching)
COPY package.json bun.lockb ./
COPY apps/backend-api/package.json ./apps/backend-api/package.json
COPY packages/configs/package.json   ./packages/configs/package.json
COPY packages/database/package.json  ./packages/database/package.json
COPY packages/types/package.json     ./packages/types/package.json

RUN bun install --frozen-lockfile --production=false

# ── Build stage ─────────────────────────────────────────────────────────────
FROM base AS builder

COPY --from=installer /app/node_modules ./node_modules
COPY --from=installer /app/apps/backend-api/node_modules ./apps/backend-api/node_modules
COPY . .

RUN cd apps/backend-api && \
    bun build ./src/index.ts \
      --outdir ./dist \
      --target bun \
      --minify \
      --sourcemap=linked

# ── Runner stage (minimal image) ────────────────────────────────────────────
FROM oven/bun:1.3-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# Copy only what's needed to run
COPY --from=builder /app/apps/backend-api/dist ./dist
COPY --from=builder /app/apps/backend-api/package.json ./package.json

# Non-root user
RUN addgroup --system --gid 1001 schoolflow && \
    adduser --system --uid 1001 schoolflow
USER schoolflow

EXPOSE 3001

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:3001/health || exit 1

CMD ["bun", "run", "./dist/index.js"]
