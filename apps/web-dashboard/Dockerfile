FROM oven/bun:1.3-alpine AS base
WORKDIR /app

# ── Install stage ────────────────────────────────────────────────────────────
FROM base AS installer

COPY package.json bun.lockb ./
COPY apps/web-dashboard/package.json ./apps/web-dashboard/package.json
COPY packages/configs/package.json   ./packages/configs/package.json
COPY packages/database/package.json  ./packages/database/package.json
COPY packages/types/package.json     ./packages/types/package.json
COPY packages/ui/package.json        ./packages/ui/package.json

RUN bun install --frozen-lockfile

# ── Build stage ───────────────────────────────────────────────────────────────
FROM base AS builder

COPY --from=installer /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production
# Disable env validation during build — inject real values at runtime
ENV SKIP_ENV_VALIDATION=true

RUN cd apps/web-dashboard && bun run build

# ── Runner stage ──────────────────────────────────────────────────────────────
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 schoolflow && \
    adduser --system --uid 1001 schoolflow

COPY --from=builder /app/apps/web-dashboard/public ./public
COPY --from=builder --chown=schoolflow:schoolflow \
  /app/apps/web-dashboard/.next/standalone ./
COPY --from=builder --chown=schoolflow:schoolflow \
  /app/apps/web-dashboard/.next/static ./apps/web-dashboard/.next/static

USER schoolflow

EXPOSE 3000

CMD ["node", "apps/web-dashboard/server.js"]
