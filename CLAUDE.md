# SchoolFlow — AI Context (auto-loaded, read fully before acting)

## Project
Real-time school bus tracking SaaS. Bun workspace monorepo. Thai-market focused.

## Stack (exact versions)
| Layer | Tech | Version |
|-------|------|---------|
| Pkg manager | Bun workspace | 1.3.11 |
| Orchestrator | Turborepo | 2.9.x |
| Web | Next.js App Router | 16.2.x |
| Mobile | Expo + NativeWind | 53.x / 4.x |
| API | ElysiaJS + Bun | 1.3.x |
| DB | Drizzle ORM + Neon | 0.43.x |
| Auth | Better Auth | 1.2.x |
| UI web | Tailwind v4 + shadcn/ui | 4.1.x |
| UI mobile | NativeWind | 4.x |
| State | Zustand | 5.x |
| Data fetch | TanStack Query | 5.x |
| Validation | Zod | 3.x |
| Animation web | Framer Motion | 12.x |
| Animation mobile | Moti + Reanimated | 0.30.x / 3.17.x |

## Workspace Map
```
apps/web-dashboard    → Next.js 15, port 3000, @/... paths
apps/mobile-driver    → Expo 53, expo-router file-based routing
apps/backend-api      → ElysiaJS/Bun, port 3001, REST + WebSocket /ws/live

packages/ui               → @schoolflow/ui — design system primitives
packages/database         → @schoolflow/database — Drizzle client + schema
packages/types            → @schoolflow/types — shared TS types only
packages/configs          → @schoolflow/configs — tsconfig + tailwind preset
packages/geofence-engine  → @schoolflow/geofence-engine — Haversine geofence
packages/notification-core → @schoolflow/notification-core — push/sms/email
packages/analytics-core   → @schoolflow/analytics-core — event tracking
```

## Commands
```bash
bun install                              # install all (run from root)
bun run dev                              # all apps parallel
bun run dev --filter backend-api         # single app
bun run dev --filter web-dashboard
bun run dev --filter mobile-driver
bun run build / typecheck / lint         # all via turbo
cd packages/database && bun run db:push  # push schema (dev)
cd packages/database && bun run db:generate && bun run db:migrate  # prod
cd packages/database && bun run db:studio  # Drizzle Studio UI
```

## DB Schema (Drizzle, PostgreSQL)
All tables: `uuid PK defaultRandom()`, `created_at`/`updated_at` with timezone

| Table | Key columns |
|-------|-------------|
| users | email, name, role(admin\|driver\|parent\|school_staff) |
| schools | name, address, phone |
| buses | plateNumber, capacity, status(active\|idle\|maintenance\|offline), schoolId, currentLat/Lng |
| drivers | userId→users, licenseNumber, status(available\|on_route\|off_duty) |
| routes | name, schoolId, stops(jsonb), activeAt |
| students | name, grade, schoolId, parentId→users, routeId→routes |

## Design Tokens (EXACT — do not invent new values)
```ts
primary   = '#2563EB'   // blue — CTAs, active states
secondary = '#F8FAFC'   // near-white — backgrounds
amber     = '#F59E0B'   // warnings
success   = '#10B981'   // active/ok
danger    = '#EF4444'   // errors/critical
muted     = '#64748B'
border    = '#E2E8F0'
radius    = 12px (default), 8px (sm), 16px (lg)
fonts     = Kanit (display/headings) + Inter (body)
```

## UI Components — @schoolflow/ui
Import from `@schoolflow/ui`, NOT from relative paths.
```ts
Button          // variant: default|secondary|outline|ghost|danger|success|link; size: sm|md|lg|icon; isLoading
Card + CardHeader + CardTitle + CardDescription + CardContent + CardFooter
StatusBadge     // variant: active|idle|warning|danger|offline|info; dot; label
PageContainer   // maxWidth: sm|md|lg|xl|2xl|full; wraps page content
SectionHeader   // title, description?, action?
StatCard        // title, value, description?, icon?, trend?{value,label,direction}
cn()            // clsx + tailwind-merge utility
```

## TypeScript Types — @schoolflow/types
```ts
// bus.ts
Bus, BusStatus('active'|'idle'|'maintenance'|'offline'), GeoPoint{lat,lng,heading?,speed?,timestamp}

// driver.ts
Driver, DriverStatus('available'|'on_route'|'off_duty')

// student.ts
Student{id,name,grade,schoolId,parentId,routeId?,stopId?}

// route.ts
Route, RouteStop{id,name,lat,lng,order,estimatedArrival?}

// notification.ts
Notification, NotificationType('bus_approaching'|'bus_arrived'|'bus_departed'|'bus_delayed'|'route_started'|'route_completed'|'emergency')

// api.ts
ApiResponse<T>{data,message?}
ApiError{code,message,details?}
PaginatedResponse<T>{data[],total,page,limit,hasNext}
WebSocketMessage<T>{event,payload,timestamp}
```

## Coding Rules — NON-NEGOTIABLE
- **No `any`** — use `unknown` + narrowing or proper types
- **No inline styles** — Tailwind classes only
- **No relative imports across packages** — use `@schoolflow/*` aliases
- **Strict TypeScript** — noImplicitAny, strictNullChecks, noUncheckedIndexedAccess, exactOptionalPropertyTypes
- **Server components default** in Next.js — add `'use client'` only for hooks/events
- **Zod** for ALL external input validation (API params, env vars, form data)
- **`ApiResponse<T>`** shape for all API responses
- **`cn()`** for all class merging, never string concatenation
- **No comments** unless WHY is non-obvious constraint/invariant
- **No `any` cast workarounds** — fix the type properly

## File Patterns

### Web (Next.js App Router)
```
app/
  (auth)/           → auth pages, no sidebar layout
  dashboard/        → admin layout with sidebar + topbar
    layout.tsx      → DashboardLayout wraps all dashboard pages
    page.tsx        → server component, uses PageContainer + StatCard
  layout.tsx        → root layout: ThemeProvider + QueryProvider + fonts

components/layout/  → sidebar.tsx, topbar.tsx (client components)
lib/
  query-provider.tsx → QueryClient setup
  store.ts          → Zustand stores (useAppStore, etc.)
```

### API (ElysiaJS)
```
src/
  index.ts           → Elysia instance, plugins, routes, listen()
  config/env.ts      → Zod env validation, export `env`
  routes/<name>.ts   → new Elysia({ prefix: '/route' }).get/post/put/delete
  modules/<name>/    → complex features: routes.ts + service.ts + repository.ts
  middleware/        → Elysia plugin functions
  websocket/index.ts → .ws('/live', { message, open, close })
```

### Mobile (Expo Router)
```
app/
  _layout.tsx        → GestureHandlerRootView + QueryClientProvider + Stack
  index.tsx          → home screen
  tracking.tsx       → map/tracking screen
```

## API Patterns
```ts
// Route definition
export const busRoutes = new Elysia({ prefix: '/buses' })
  .get('/', handler, { tags: ['buses'] })
  .post('/', handler, { body: zodSchema, tags: ['buses'] })

// Response shape — always
return { data: result }           // ApiResponse<T>
return { data: result, message: 'Created' }

// Env access — always via env object, never process.env direct
import { env } from '@/config/env'
env.DATABASE_URL
```

## Environment Variables
```
# Backend (apps/backend-api/.env)
DATABASE_URL            postgresql://...
BETTER_AUTH_SECRET      ≥32 chars random
BETTER_AUTH_URL         http://localhost:3001
PORT                    3001
NODE_ENV                development|production
CORS_ORIGIN             http://localhost:3000

# Web (apps/web-dashboard/.env.local)
NEXT_PUBLIC_API_URL     http://localhost:3001
NEXT_PUBLIC_WS_URL      ws://localhost:3001
NEXT_PUBLIC_MAPBOX_TOKEN pk.xxx
DATABASE_URL            postgresql://...
BETTER_AUTH_SECRET      same as API
```

## Deploy Targets
| App | Platform | Notes |
|-----|----------|-------|
| web-dashboard | Vercel | auto-deploy on push to main |
| backend-api | Fly.io | region=sin (Singapore), see fly.toml |
| mobile-driver | Expo EAS | OTA via `eas update` |
| database | Neon | serverless PG, use pool port 6432 on prod |
| self-hosted | Coolify | docker-compose.yml, Hetzner VPS |

## Documentation
```
docs/ui/adding-components.md  → how to add shadcn / packages/ui / RN components
docs/ui/design-tokens.md      → all color/radius/font tokens
docs/ui/component-api.md      → @schoolflow/ui component props reference
docs/architecture/overview.md → system diagram + tech decisions
docs/architecture/setup.md    → local dev setup guide
DEPLOY.md                     → Docker / Vercel / Fly.io / Coolify deployment
```

## What NOT to Do
- Don't add `any` to silence TS errors — fix the type
- Don't create new color values — use tokens above
- Don't import across apps directly — go through packages/
- Don't use `process.env` directly in API — use `env` from config/env.ts
- Don't commit .env files — .gitignore covers them
- Don't use `db:push` on production — use `db:migrate`
- Don't add glassmorphism, heavy gradients, colorful shadows — keep operational/professional
