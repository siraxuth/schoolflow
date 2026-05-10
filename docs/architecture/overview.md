# SchoolFlow Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                          CLIENTS                                     │
├───────────────────────┬─────────────────────┬───────────────────────┤
│   Web Dashboard       │   Mobile Driver App │   Parent Mobile App   │
│   (Next.js 16)        │   (Expo SDK 53)     │   (Future)            │
│   Port: 3000          │   Expo Go / EAS     │                       │
└───────────────────────┴─────────────────────┴───────────────────────┘
                                │ HTTP + WebSocket
                ┌───────────────▼───────────────┐
                │         Backend API            │
                │     ElysiaJS + Bun             │
                │     Port: 3001                 │
                │  - REST endpoints              │
                │  - WebSocket /ws/live          │
                │  - Swagger docs /docs          │
                └───────────────┬───────────────┘
                                │
                ┌───────────────▼───────────────┐
                │         PostgreSQL             │
                │     Neon (serverless)          │
                │     Drizzle ORM               │
                └───────────────────────────────┘
```

## Monorepo Dependency Graph

```
apps/web-dashboard
  → @schoolflow/ui
  → @schoolflow/types
  → @schoolflow/database

apps/mobile-driver
  → @schoolflow/types

apps/backend-api
  → @schoolflow/database
  → @schoolflow/types

packages/database
  → @schoolflow/configs

packages/ui
  → @schoolflow/configs

packages/geofence-engine (standalone)
packages/notification-core (standalone)
packages/analytics-core (standalone)
```

## Technology Decisions

| Decision | Choice | Reason |
|----------|--------|--------|
| Runtime (API) | Bun | Native WebSocket, fast startup, TS-first |
| API Framework | ElysiaJS | Type-safe Eden, built for Bun, excellent DX |
| ORM | Drizzle | SQL-like API, zero runtime, Neon-optimized |
| Database host | Neon | Serverless PostgreSQL, branching, auto-suspend |
| Auth | Better Auth | Framework-agnostic, sessions + OAuth |
| State (web) | Zustand | Minimal, no providers, easy DevTools |
| State (mobile) | Zustand | Same API across platforms |
| Data fetching | TanStack Query v5 | Caching, background refresh, optimistic UI |
| Styling (web) | Tailwind v4 | CSS-first config, faster HMR, smaller output |
| Styling (mobile) | NativeWind v4 | Tailwind classes in React Native |
| Validation | Zod | Single schema = types + validation |
| Maps | Mapbox | Custom styling, Driver SDK, real-time |
| Animation (web) | Framer Motion | Declarative, accessible, performant |
| Animation (mobile) | Moti + Reanimated | Native thread animations |
