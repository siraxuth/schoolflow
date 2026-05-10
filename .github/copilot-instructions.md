# SchoolFlow — GitHub Copilot Instructions

## Project
Real-time school bus tracking SaaS. Bun workspace monorepo. Thai market.

## Apps
- `apps/web-dashboard` — Next.js 16 App Router. Port 3000.
- `apps/backend-api` — ElysiaJS + Bun. Port 3001. REST + WebSocket.
- `apps/mobile-driver` — Expo SDK 53. NativeWind v4.

## Shared packages — import via alias, never relative
```typescript
import { Button, Card, cn } from '@schoolflow/ui'
import { db, users, buses } from '@schoolflow/database'
import type { Bus, ApiResponse } from '@schoolflow/types'
```

## TypeScript requirements
- Strict mode — no `any`, no type assertions to silence errors
- `unknown` + narrowing instead of `any`
- exactOptionalPropertyTypes is ON — don't add `undefined` to optional already
- noUncheckedIndexedAccess is ON — guard array/record access

## UI patterns (web)
```typescript
// Page (server component — no 'use client')
import { PageContainer, SectionHeader, StatCard } from '@schoolflow/ui'

export default function Page() {
  return (
    <PageContainer>
      <SectionHeader title="Title" description="desc" />
      <StatCard title="Metric" value={42} icon={<Icon />} />
    </PageContainer>
  )
}
```

## API patterns (ElysiaJS)
```typescript
import { Elysia, t } from 'elysia'
import { env } from '@/config/env'

export const busRoutes = new Elysia({ prefix: '/buses' })
  .get('/', async () => {
    const data = await db.select().from(buses)
    return { data }   // always { data: T }
  })
```

## Design tokens — exact values only
primary=#2563EB · success=#10B981 · danger=#EF4444 · amber=#F59E0B
Tailwind class convention: `text-primary`, `bg-success`, `border-danger`
Radius: `rounded-md` (12px default). Fonts: Kanit display, Inter body.

## Rules
- No inline styles (`style={{}}`)
- No `any` type
- No relative cross-package imports
- `'use client'` only when hooks/events required
- All API env vars via `env` from config/env.ts
- All external data validated with Zod
- API response shape: `{ data: T }` always
