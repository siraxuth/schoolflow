# Development Setup

## Prerequisites

| Tool | Version | Install |
|------|---------|---------|
| Node.js | >= 22 | https://nodejs.org or nvm |
| pnpm | >= 10 | `npm i -g pnpm@latest` |
| Bun | >= 1.2 | https://bun.sh |
| Git | any | system |

## 1. Clone & Install

```bash
git clone <repo>
cd schoolflow
pnpm install
```

## 2. Environment Variables

```bash
# Backend API
cp apps/backend-api/.env.example apps/backend-api/.env

# Web Dashboard
cp apps/web-dashboard/.env.example apps/web-dashboard/.env.local
```

Minimum required:
- `DATABASE_URL` — Neon PostgreSQL connection string
- `BETTER_AUTH_SECRET` — random 32+ char string (`openssl rand -base64 32`)
- `NEXT_PUBLIC_MAPBOX_TOKEN` — Mapbox public token

## 3. Database Setup

```bash
# Push schema to database (dev)
cd packages/database
pnpm db:push

# Or generate migration files
pnpm db:generate
pnpm db:migrate
```

## 4. Run All Apps

```bash
# From root
pnpm dev
```

Individual apps:
```bash
pnpm dev --filter backend-api    # http://localhost:3001
pnpm dev --filter web-dashboard  # http://localhost:3000
pnpm dev --filter mobile-driver  # Expo DevTools
```

## 5. Verify

| Check | URL |
|-------|-----|
| API health | http://localhost:3001/health |
| API docs | http://localhost:3001/docs |
| Web dashboard | http://localhost:3000 |
| DB studio | `pnpm db:studio` in packages/database |
