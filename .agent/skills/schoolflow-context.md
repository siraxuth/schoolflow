---
name: schoolflow-context
description: Instant compressed SchoolFlow project context — use before any task to avoid re-reading source files
trigger: /ctx, /context, "load context", "what's the project"
---

# SchoolFlow — Compressed Context

**Stack:** Bun workspace + Turborepo · Next.js 16 · Expo 53 · ElysiaJS/Bun · Drizzle/Neon · Tailwind v4 · shadcn/ui · Zustand 5 · TanStack Query 5 · Better Auth · Zod · Mapbox

**Ports:** web=3000 · api=3001 · ws=ws://localhost:3001/ws/live

**Package aliases:**
```
@schoolflow/ui        → Button,Card,StatCard,StatusBadge,PageContainer,SectionHeader,cn()
@schoolflow/database  → db, users,schools,buses,drivers,routes,students (Drizzle tables)
@schoolflow/types     → Bus,Driver,Student,Route,Notification,ApiResponse<T>,GeoPoint
@schoolflow/configs   → tsconfig/base|nextjs|rn|bun, tailwind/preset
```

**DB tables:** users · schools · buses · drivers · routes · students
All: uuid PK, created_at/updated_at (withTimezone)

**Tokens:**
primary=#2563EB success=#10B981 danger=#EF4444 amber=#F59E0B secondary=#F8FAFC
radius=12px fonts=Kanit+Inter

**Rules (enforce always):**
- no `any` · no inline styles · no relative cross-package imports
- server component default (Next.js) · `'use client'` only for hooks
- all API responses: `{ data: T }` · env via `env` object not `process.env`
- Zod for all external input · `cn()` for class merging

**Key paths:**
```
packages/ui/src/index.ts           → all ui exports
packages/database/src/schema/      → table definitions
packages/types/src/                → type definitions
apps/backend-api/src/config/env.ts → validated env object
apps/backend-api/src/index.ts      → elysia app entry
apps/web-dashboard/app/layout.tsx  → root layout
apps/web-dashboard/app/globals.css → tailwind v4 @theme
```

**Commands:**
```bash
bun install · bun run dev · bun run build · bun run typecheck
cd packages/database && bun run db:push   # dev schema sync
```

Context loaded. Proceed with task.
