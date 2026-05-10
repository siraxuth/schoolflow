---
name: code-gen
description: Pattern library for generating SchoolFlow code. Use this to ensure consistent output across all AI tools.
trigger: /gen, /scaffold, "generate", "create a new"
---

# SchoolFlow Code Generation Patterns

## New API Route

```typescript
// apps/backend-api/src/routes/<name>.ts
import { Elysia, t } from 'elysia'
import { db } from '@schoolflow/database'
import { env } from '@/config/env'

export const <name>Routes = new Elysia({ prefix: '/<name>s' })
  .get('/', async () => {
    const data = await db.select().from(<table>)
    return { data }
  }, { tags: ['<name>s'] })
  .get('/:id', async ({ params, error }) => {
    const [row] = await db.select().from(<table>).where(eq(<table>.id, params.id))
    if (!row) return error(404, { code: 'NOT_FOUND', message: '<Name> not found' })
    return { data: row }
  }, { tags: ['<name>s'] })
  .post('/', async ({ body }) => {
    const [created] = await db.insert(<table>).values(body).returning()
    return { data: created, message: 'Created' }
  }, {
    body: t.Object({ /* zod/typebox schema */ }),
    tags: ['<name>s']
  })
```

Register in `apps/backend-api/src/index.ts`:
```typescript
import { <name>Routes } from './routes/<name>'
// add to app:
.use(<name>Routes)
```

## New Drizzle Table

```typescript
// packages/database/src/schema/<name>.ts
import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

export const <plural> = pgTable('<plural>', {
  id: uuid('id').primaryKey().defaultRandom(),
  // ... columns
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})

export type <Name> = typeof <plural>.$inferSelect
export type New<Name> = typeof <plural>.$inferInsert
```

Export from `packages/database/src/schema/index.ts`:
```typescript
export * from './<name>'
```

## New Web Page

```typescript
// apps/web-dashboard/app/dashboard/<name>/page.tsx
import { PageContainer, SectionHeader } from '@schoolflow/ui'

export const metadata = { title: '<Name>' }

export default async function <Name>Page() {
  return (
    <PageContainer>
      <SectionHeader title="<Name>" description="description here" />
      {/* content */}
    </PageContainer>
  )
}
```

## New Web Client Component

```typescript
// apps/web-dashboard/components/<name>.tsx
'use client'

import { Button, cn } from '@schoolflow/ui'
import { useState } from 'react'

interface <Name>Props {
  className?: string
}

export function <Name>({ className }: <Name>Props) {
  return (
    <div className={cn('', className)}>
      {/* content */}
    </div>
  )
}
```

## New Zustand Store

```typescript
// apps/web-dashboard/lib/store/<name>.ts
import { create } from 'zustand'

interface <Name>State {
  // state fields
  // actions
  set<Field>: (value: Type) => void
}

export const use<Name>Store = create<<Name>State>()((set) => ({
  // initial state
  set<Field>: (value) => set({ field: value }),
}))
```

## New TanStack Query Hook

```typescript
// apps/web-dashboard/lib/queries/<name>.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { ApiResponse, <Name> } from '@schoolflow/types'

const API = process.env.NEXT_PUBLIC_API_URL

export function use<Name>s() {
  return useQuery({
    queryKey: ['<name>s'],
    queryFn: async () => {
      const res = await fetch(`${API}/<name>s`)
      const json = await res.json() as ApiResponse<<Name>[]>
      return json.data
    },
  })
}
```

## New Type Definition

```typescript
// packages/types/src/<name>.ts
export type <Name>Status = 'active' | 'inactive'

export interface <Name> {
  id: string
  // fields
  createdAt: Date
  updatedAt: Date
}
```

Export from `packages/types/src/index.ts`:
```typescript
export type * from './<name>'
```

## New UI Component (shared)

```typescript
// packages/ui/src/components/<name>.tsx
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { cn } from '../lib/utils'

const <name>Variants = cva('base-classes', {
  variants: {
    variant: {
      default: 'default-classes',
    },
  },
  defaultVariants: { variant: 'default' },
})

export interface <Name>Props
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof <name>Variants> {}

export function <Name>({ className, variant, ...props }: <Name>Props) {
  return (
    <div className={cn(<name>Variants({ variant, className }))} {...props} />
  )
}
```

Export from `packages/ui/src/index.ts`.
