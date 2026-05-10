# SchoolFlow — Real-Time Transportation Intelligence Platform

Production-grade monorepo SaaS platform for school transportation management.

## Stack

| Layer | Technology |
|-------|-----------|
| Monorepo | Turborepo + pnpm workspaces |
| Web | Next.js 16 App Router |
| Mobile | Expo SDK 53 + NativeWind |
| API | ElysiaJS + Bun |
| Database | PostgreSQL + Drizzle ORM + Neon |
| Auth | Better Auth |
| UI | shadcn/ui + TailwindCSS v4 |
| State | Zustand v5 |
| Data | TanStack Query v5 |
| Validation | Zod v3 |
| Maps | Mapbox |
| Animation | Framer Motion / Moti |

## Repository Structure

```
schoolflow/
├── apps/
│   ├── web-dashboard/     # Next.js 15 admin & parent portal
│   ├── mobile-driver/     # Expo driver app
│   └── backend-api/       # ElysiaJS REST + WebSocket API
├── packages/
│   ├── ui/                # Shared design system
│   ├── database/          # Drizzle schema + client
│   ├── types/             # Shared TypeScript types
│   ├── configs/           # Shared TS, ESLint, Tailwind configs
│   ├── geofence-engine/   # Geofencing logic
│   ├── notification-core/ # Push notification helpers
│   └── analytics-core/    # Analytics primitives
└── docs/
    ├── architecture/
    ├── api/
    ├── diagrams/
    └── reports/
```

## Getting Started

### Prerequisites

- Node.js >= 22
- pnpm >= 10
- Bun >= 1.2
- PostgreSQL (or Neon account)

### Install

```bash
pnpm install
```

### Environment Setup

```bash
cp apps/backend-api/.env.example apps/backend-api/.env
cp apps/web-dashboard/.env.example apps/web-dashboard/.env.local
```

Fill in database URL, auth secrets, and Mapbox token.

### Development

```bash
# Run all apps in parallel
pnpm dev

# Run specific app
pnpm dev --filter web-dashboard
pnpm dev --filter backend-api
pnpm dev --filter mobile-driver
```

### Build

```bash
pnpm build
```

### Type Check

```bash
pnpm typecheck
```

### Lint

```bash
pnpm lint
```

## Workspace Aliases

| Alias | Package |
|-------|---------|
| `@schoolflow/ui` | packages/ui |
| `@schoolflow/database` | packages/database |
| `@schoolflow/types` | packages/types |
| `@schoolflow/configs` | packages/configs |
| `@schoolflow/geofence-engine` | packages/geofence-engine |
| `@schoolflow/notification-core` | packages/notification-core |
| `@schoolflow/analytics-core` | packages/analytics-core |

## Deployment

| App | Platform |
|-----|---------|
| web-dashboard | Vercel |
| backend-api | Fly.io / Railway (Bun container) |
| mobile-driver | Expo EAS |
| database | Neon (serverless PostgreSQL) |
