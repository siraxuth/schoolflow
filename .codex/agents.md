# SchoolFlow — Agent Context

> Shared context for all AI agents (Codex, GPT-4, Gemini, etc.)
> Read this before touching any file. Do not re-read project source unless you need a specific implementation detail.

## Project Identity
SchoolFlow — real-time school bus tracking SaaS. Thai market. Monorepo.

## Runtime
- Package manager: **Bun** (`bun install`, `bun run dev`)
- Orchestrator: Turborepo (`turbo.json` at root)
- TypeScript everywhere, strict mode

## App Locations & Ports
| Dir | Tech | Port | Purpose |
|-----|------|------|---------|
| `apps/web-dashboard` | Next.js 16 App Router | 3000 | Admin + parent portal |
| `apps/backend-api` | ElysiaJS + Bun | 3001 | REST API + WebSocket |
| `apps/mobile-driver` | Expo 53 + NativeWind | expo | Driver mobile app |

## Shared Packages (import via alias, not relative)
```
@schoolflow/ui           → Button, Card, StatCard, StatusBadge, PageContainer, SectionHeader, cn()
@schoolflow/database     → db (Drizzle client), all schema exports
@schoolflow/types        → Bus, Driver, Student, Route, Notification, ApiResponse<T>
@schoolflow/configs      → tsconfig/*, tailwind preset
@schoolflow/geofence-engine  → isPointInCircle()
@schoolflow/notification-core → NotificationProvider interface
@schoolflow/analytics-core   → AnalyticsProvider interface, EVENTS
```

## Database Tables
`users` `schools` `buses` `drivers` `routes` `students`
All: UUID PK, created_at/updated_at (withTimezone). Relations via foreign keys.

## Design System
- Colors: primary `#2563EB` · success `#10B981` · danger `#EF4444` · amber `#F59E0B` · secondary `#F8FAFC`
- Radius: 12px default · 8px sm · 16px lg
- Fonts: Kanit (headings) + Inter (body)
- UI library: shadcn/ui on web, NativeWind on mobile
- Dark mode: `class` strategy via next-themes

## Non-Negotiable Rules
1. TypeScript strict — no `any`, use `unknown` + type narrowing
2. No inline styles — Tailwind only (`cn()` for merging)
3. No relative cross-package imports — use `@schoolflow/*`
4. API responses: always `{ data: T }` shape (`ApiResponse<T>`)
5. Env vars: validate with Zod in `apps/backend-api/src/config/env.ts`
6. External input: always validate with Zod
7. Next.js: server components by default, `'use client'` only when needed
8. No new color tokens — use existing design tokens
9. No business logic in UI components — components are presentational

## Key File Paths
```
packages/ui/src/index.ts          → all UI exports
packages/ui/src/tokens/index.ts   → design token constants
packages/database/src/schema/     → Drizzle table definitions
packages/types/src/               → shared type definitions
apps/backend-api/src/config/env.ts → validated env (import this, not process.env)
apps/backend-api/src/index.ts     → Elysia app setup + listen
apps/web-dashboard/app/layout.tsx → root layout
apps/web-dashboard/app/globals.css → Tailwind v4 @theme tokens
```

## Adding New Features — Checklist
- [ ] Types needed? → add to `packages/types/src/`
- [ ] DB table needed? → add to `packages/database/src/schema/`, export from index
- [ ] UI component needed? → check `@schoolflow/ui` first
- [ ] API endpoint? → new file in `apps/backend-api/src/routes/`, use `Elysia({ prefix })`
- [ ] Web page? → `apps/web-dashboard/app/<path>/page.tsx` (server component)
- [ ] Mobile screen? → `apps/mobile-driver/app/<name>.tsx`

## Never Do
- `import { X } from '../../packages/ui'` — use `@schoolflow/ui`
- `process.env.DATABASE_URL` in API — use `env.DATABASE_URL`
- `style={{ color: 'red' }}` — use `className="text-danger"`
- Add a new shade of blue — use `primary` token
- Export from `packages/database/src/client.ts` — export from `packages/database/src/index.ts`
