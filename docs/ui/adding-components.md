# การเพิ่ม UI Components

## ภาพรวม

SchoolFlow มีระบบ UI 3 ชั้น ใช้ให้ถูกชั้น จะได้ไม่ duplicate งาน

```
┌─────────────────────────────────────────────────────┐
│  ชั้น 3: shadcn/ui                                  │
│  Complex headless components (Dialog, Table, etc.)  │
│  อยู่ที่: apps/web-dashboard/components/ui/         │
│  ใช้: web เท่านั้น                                  │
├─────────────────────────────────────────────────────┤
│  ชั้น 2: @schoolflow/ui                             │
│  Shared design system primitives                    │
│  อยู่ที่: packages/ui/src/components/               │
│  ใช้: web (ทุก dashboard page)                      │
├─────────────────────────────────────────────────────┤
│  ชั้น 1: NativeWind / Gluestack                     │
│  React Native components                            │
│  อยู่ที่: apps/mobile-driver/components/            │
│  ใช้: mobile เท่านั้น                               │
└─────────────────────────────────────────────────────┘
```

---

## Decision Tree — เลือกใช้ชั้นไหน

```
ต้องการ component ใหม่?
│
├── เป็น Web หรือ Mobile?
│   │
│   ├── Web
│   │   │
│   │   ├── มีใน shadcn/ui แล้ว? (Dialog, Table, Select, Tabs, Toast, ...)
│   │   │   └── ใช้ shadcn → bunx shadcn@latest add <name>
│   │   │
│   │   └── ไม่มีใน shadcn / ต้องการ custom
│   │       │
│   │       ├── ใช้หลายหน้า / เป็น domain-specific (เช่น BusStatusChip)?
│   │       │   └── เพิ่มใน packages/ui
│   │       │
│   │       └── ใช้หน้าเดียว / เฉพาะ feature นั้น?
│   │           └── สร้างใน apps/web-dashboard/components/<feature>/
│   │
│   └── Mobile
│       │
│       ├── Layout / Typography / ใช้ NativeWind class ได้?
│       │   └── สร้าง custom component ใน apps/mobile-driver/components/
│       │
│       └── ต้องการ component สำเร็จรูป (BottomSheet, Toast, etc.)?
│           └── ติดตั้ง Gluestack UI
```

---

## ชั้น 3: shadcn/ui (Web)

### Setup (ทำครั้งเดียว — ทำแล้ว)

`components.json` อยู่ที่ `apps/web-dashboard/components.json` พร้อมใช้งาน

### ติดตั้ง Component

```bash
# รันจาก apps/web-dashboard เสมอ
cd apps/web-dashboard

# ดู list component ทั้งหมด
bunx shadcn@latest add --list

# ติดตั้ง
bunx shadcn@latest add dialog
bunx shadcn@latest add table
bunx shadcn@latest add select
bunx shadcn@latest add tabs
bunx shadcn@latest add toast
bunx shadcn@latest add sonner         # toast ทันสมัยกว่า
bunx shadcn@latest add command        # command palette / search
bunx shadcn@latest add date-picker
bunx shadcn@latest add data-table     # table + sorting + pagination
bunx shadcn@latest add form           # react-hook-form integration
bunx shadcn@latest add sheet          # side drawer
bunx shadcn@latest add dropdown-menu
bunx shadcn@latest add popover
bunx shadcn@latest add calendar
bunx shadcn@latest add chart          # recharts wrapper

# ติดตั้งหลายตัวพร้อมกัน
bunx shadcn@latest add dialog table select tabs form
```

Component จะถูกสร้างที่: `apps/web-dashboard/components/ui/<name>.tsx`

### ใช้งาน

```tsx
// import จาก @/components/ui/...
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

import { Button } from '@schoolflow/ui'  // ← ใช้ Button จาก shared ui

export function DeleteBusDialog({ busId }: { busId: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="danger" size="sm">ลบรถ</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>ยืนยันการลบ</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted">การลบรถจะไม่สามารถกู้คืนได้</p>
      </DialogContent>
    </Dialog>
  )
}
```

```tsx
// ตัวอย่าง Table
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { StatusBadge } from '@schoolflow/ui'
import type { Bus } from '@schoolflow/types'

export function BusTable({ buses }: { buses: Bus[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>ทะเบียน</TableHead>
          <TableHead>ความจุ</TableHead>
          <TableHead>สถานะ</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {buses.map((bus) => (
          <TableRow key={bus.id}>
            <TableCell className="font-medium">{bus.plateNumber}</TableCell>
            <TableCell>{bus.capacity} คน</TableCell>
            <TableCell>
              <StatusBadge
                variant={bus.status === 'active' ? 'active' : 'idle'}
                label={bus.status}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
```

### Shadcn + Form (react-hook-form + Zod)

```bash
bunx shadcn@latest add form input label textarea
```

```tsx
'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@schoolflow/ui'

const schema = z.object({
  plateNumber: z.string().min(4, 'กรุณากรอกทะเบียนรถ'),
  capacity: z.coerce.number().min(1).max(100),
})

type FormValues = z.infer<typeof schema>

export function AddBusForm() {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { plateNumber: '', capacity: 40 },
  })

  function onSubmit(values: FormValues) {
    console.log(values)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="plateNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>ทะเบียนรถ</FormLabel>
              <FormControl>
                <Input placeholder="กก-1234" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" isLoading={form.formState.isSubmitting}>
          บันทึก
        </Button>
      </form>
    </Form>
  )
}
```

---

## ชั้น 2: @schoolflow/ui (Shared Design System)

### เมื่อไหรควรเพิ่มที่นี่

- Component ใช้ใน **หลายกว่า 1 หน้า** ของ dashboard
- เป็น **domain-specific primitive** ของ SchoolFlow (เช่น BusStatusChip, RouteCard)
- ต้องการ **design token ที่ consistent** ทั่ว project

### ขั้นตอน

**1. สร้างไฟล์ component**

```tsx
// packages/ui/src/components/<name>.tsx

import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { cn } from '../lib/utils'

// ตัวอย่าง: BusStatusChip
import type { BusStatus } from '@schoolflow/types'

const chipVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium',
  {
    variants: {
      status: {
        active:      'bg-success/10 text-success',
        idle:        'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
        maintenance: 'bg-amber/10 text-amber-600',
        offline:     'bg-slate-200 text-slate-500',
      },
    },
    defaultVariants: { status: 'idle' },
  },
)

const statusLabels: Record<BusStatus, string> = {
  active:      'กำลังวิ่ง',
  idle:        'จอดนิ่ง',
  maintenance: 'ซ่อมบำรุง',
  offline:     'ออฟไลน์',
}

interface BusStatusChipProps extends VariantProps<typeof chipVariants> {
  status: BusStatus
  className?: string
}

export function BusStatusChip({ status, className }: BusStatusChipProps) {
  return (
    <span className={cn(chipVariants({ status }), className)}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {statusLabels[status]}
    </span>
  )
}
```

**2. Export จาก index**

```ts
// packages/ui/src/index.ts — เพิ่ม export
export { BusStatusChip } from './components/bus-status-chip'
export type { BusStatusChipProps } from './components/bus-status-chip'
```

**3. ใช้งานได้เลยทุก app**

```tsx
// apps/web-dashboard/app/dashboard/buses/page.tsx
import { BusStatusChip } from '@schoolflow/ui'

<BusStatusChip status="active" />
```

### Component ที่มีอยู่แล้ว

| Component | Props หลัก |
|-----------|-----------|
| `Button` | `variant` · `size` · `isLoading` |
| `Card` + `CardHeader` + `CardContent` + `CardFooter` | — |
| `CardTitle` + `CardDescription` | — |
| `StatusBadge` | `variant` · `label` · `dot` |
| `PageContainer` | `maxWidth` |
| `SectionHeader` | `title` · `description` · `action` |
| `StatCard` | `title` · `value` · `description` · `icon` · `trend` |
| `cn()` | utility |

### Design Rules (ห้ามทำผิด)

```tsx
// ✅ ถูก — ใช้ token สี
<div className="bg-primary text-white" />
<div className="border-danger text-danger" />

// ❌ ผิด — hardcode สี
<div style={{ backgroundColor: '#2563EB' }} />
<div className="bg-blue-600" />   // ← ใช้ bg-primary แทน

// ✅ ถูก — radius
<div className="rounded-md" />    // 12px default

// ✅ ถูก — font
<h2 className="font-display font-semibold" />  // Kanit
<p className="font-sans" />                    // Inter
```

---

## ชั้น 1: React Native / Mobile

### 1A — Custom Component ด้วย NativeWind (แนะนำ)

```tsx
// apps/mobile-driver/components/bus-card.tsx
import { MotiView } from 'moti'
import { Pressable, Text, View } from 'react-native'
import type { Bus } from '@schoolflow/types'

interface BusCardProps {
  bus: Bus
  onPress?: () => void
}

const statusConfig = {
  active:      { label: 'กำลังวิ่ง', className: 'bg-green-100',  textClass: 'text-green-700' },
  idle:        { label: 'จอดนิ่ง',   className: 'bg-slate-100',  textClass: 'text-slate-600' },
  maintenance: { label: 'ซ่อมบำรุง', className: 'bg-amber-100', textClass: 'text-amber-700' },
  offline:     { label: 'ออฟไลน์',  className: 'bg-slate-200',  textClass: 'text-slate-500' },
} as const

export function BusCard({ bus, onPress }: BusCardProps) {
  const status = statusConfig[bus.status]

  return (
    <MotiView
      from={{ opacity: 0, translateY: 8 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 300 }}
      className="mb-3 rounded-xl border border-slate-200 bg-white shadow-sm"
    >
      <Pressable
        onPress={onPress}
        className="flex-row items-center justify-between p-4 active:opacity-70"
      >
        <View className="flex-1">
          <Text className="font-display text-base font-semibold text-slate-900">
            {bus.plateNumber}
          </Text>
          <Text className="mt-0.5 text-sm text-slate-500">
            {bus.capacity} ที่นั่ง
          </Text>
        </View>

        <View className={`rounded-full px-3 py-1 ${status.className}`}>
          <Text className={`text-xs font-medium ${status.textClass}`}>
            {status.label}
          </Text>
        </View>
      </Pressable>
    </MotiView>
  )
}
```

### 1B — ลง Gluestack UI (สำหรับ complex components)

```bash
cd apps/mobile-driver
bun add @gluestack-ui/themed @gluestack-style/react @gluestack-ui/config
```

Setup provider ใน `app/_layout.tsx`:

```tsx
import { GluestackUIProvider, config } from '@gluestack-ui/themed'

export default function RootLayout() {
  return (
    <GluestackUIProvider config={config}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        {/* ... */}
      </GestureHandlerRootView>
    </GluestackUIProvider>
  )
}
```

ใช้งาน:

```tsx
import {
  Button,
  ButtonText,
  Toast,
  ToastTitle,
  useToast,
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogBody,
} from '@gluestack-ui/themed'

export function StartRouteButton() {
  const toast = useToast()

  function handleStart() {
    toast.show({
      render: () => (
        <Toast action="success">
          <ToastTitle>เริ่มเส้นทางแล้ว</ToastTitle>
        </Toast>
      ),
    })
  }

  return (
    <Button onPress={handleStart} className="bg-primary">
      <ButtonText>เริ่มเส้นทาง</ButtonText>
    </Button>
  )
}
```

### 1C — Moti Animations

```tsx
// ใช้ Moti สำหรับ animation แทน Animated API
import { MotiView, MotiText } from 'moti'
import { Skeleton } from 'moti/skeleton'

// Loading skeleton
export function BusCardSkeleton() {
  return (
    <Skeleton colorMode="light" radius={12}>
      <View className="h-20 w-full" />
    </Skeleton>
  )
}

// Fade in list
export function BusList({ buses }: { buses: Bus[] }) {
  return (
    <View>
      {buses.map((bus, index) => (
        <MotiView
          key={bus.id}
          from={{ opacity: 0, translateX: -20 }}
          animate={{ opacity: 1, translateX: 0 }}
          transition={{ delay: index * 50, type: 'timing', duration: 250 }}
        >
          <BusCard bus={bus} />
        </MotiView>
      ))}
    </View>
  )
}
```

---

## สรุปคำสั่งทั้งหมด

### Web — shadcn

```bash
cd apps/web-dashboard

# ดู list
bunx shadcn@latest add --list

# ลง component ที่ใช้บ่อย
bunx shadcn@latest add dialog
bunx shadcn@latest add table
bunx shadcn@latest add select
bunx shadcn@latest add form input label
bunx shadcn@latest add tabs
bunx shadcn@latest add sonner          # toast notifications
bunx shadcn@latest add sheet           # side drawer
bunx shadcn@latest add command         # search / command palette
bunx shadcn@latest add dropdown-menu
bunx shadcn@latest add popover
bunx shadcn@latest add calendar date-picker
bunx shadcn@latest add badge           # ถ้าต้องการแบบ shadcn style
bunx shadcn@latest add separator
bunx shadcn@latest add skeleton        # loading state
bunx shadcn@latest add progress
bunx shadcn@latest add avatar
bunx shadcn@latest add chart           # recharts wrapper
```

### Web — @schoolflow/ui (ทำเอง)

```bash
# 1. สร้างไฟล์ใน packages/ui/src/components/<name>.tsx
# 2. เพิ่ม export ใน packages/ui/src/index.ts
# 3. ใช้ผ่าน import { X } from '@schoolflow/ui'
# ไม่ต้อง bun install อะไรเพิ่ม
```

### Mobile — Gluestack (ถ้าต้องการ)

```bash
cd apps/mobile-driver
bun add @gluestack-ui/themed @gluestack-style/react @gluestack-ui/config
```

---

## ตารางเปรียบเทียบ

| ต้องการ | ที่ไหน | คำสั่ง / วิธี |
|---------|--------|--------------|
| Dialog / Modal | shadcn | `bunx shadcn@latest add dialog` |
| Table | shadcn | `bunx shadcn@latest add table` |
| Select / Dropdown | shadcn | `bunx shadcn@latest add select` |
| Form fields | shadcn | `bunx shadcn@latest add form input label` |
| Date picker | shadcn | `bunx shadcn@latest add date-picker` |
| Toast / Notification | shadcn | `bunx shadcn@latest add sonner` |
| Tab navigation (web) | shadcn | `bunx shadcn@latest add tabs` |
| Chart / Graph | shadcn | `bunx shadcn@latest add chart` |
| Status chip / badge (domain) | packages/ui | สร้างเอง + export |
| Card variants | packages/ui | สร้างเอง + export |
| Reusable stat displays | packages/ui | สร้างเอง + export |
| Mobile list card | NativeWind | สร้างใน `mobile/components/` |
| Mobile bottom sheet | Gluestack | `bun add @gluestack-ui/themed` |
| Mobile toast | Gluestack | `bun add @gluestack-ui/themed` |
| Mobile animation | Moti | มีแล้ว — `import { MotiView } from 'moti'` |

---

## ข้อควรระวัง

```tsx
// ❌ อย่า import shadcn component จาก packages/ui
// shadcn components เป็น local file ของ web-dashboard เท่านั้น

// ❌ อย่า import ข้าม apps
import { BusCard } from '../../mobile-driver/components/bus-card'  // ผิด

// ✅ ถ้าต้องการ share logic → ใส่ใน packages/
// ✅ ถ้าต้องการ share types → ใส่ใน packages/types/
// ✅ ถ้าต้องการ share UI → ใส่ใน packages/ui/
```
