# Design Tokens

ค่าทั้งหมดนี้เป็น **single source of truth** — ห้ามใช้ค่านอกตาราง

## สี (Colors)

| Token | Hex | Tailwind class | ใช้สำหรับ |
|-------|-----|----------------|----------|
| `primary` | `#2563EB` | `bg-primary` / `text-primary` / `border-primary` | CTA, active nav, links |
| `secondary` | `#F8FAFC` | `bg-secondary` | Page background |
| `success` | `#10B981` | `bg-success` / `text-success` | Active status, success state |
| `danger` | `#EF4444` | `bg-danger` / `text-danger` | Error, delete, critical alert |
| `amber` | `#F59E0B` | `bg-amber` / `text-amber-600` | Warning, maintenance |
| `muted` | `#64748B` | `text-muted` | Secondary text, descriptions |
| `muted-foreground` | `#94A3B8` | `text-muted-foreground` | Placeholder, hint text |
| `border` | `#E2E8F0` | `border-border` | Card borders, dividers |
| `surface` | `#FFFFFF` | `bg-surface` | Card backgrounds |

### Opacity variants

```tsx
// ใช้ / สำหรับ opacity — ไม่ต้อง define ใหม่
'bg-primary/10'   // primary 10% — icon background, badge bg
'bg-primary/20'   // primary 20%
'bg-success/10'   // success 10% — status badge bg
'bg-danger/10'    // danger 10% — error badge bg
```

## Border Radius

| Token | ค่า | Tailwind class | ใช้สำหรับ |
|-------|-----|----------------|----------|
| `sm` | `8px` | `rounded-sm` | Input fields, small chips |
| `md` | `12px` | `rounded-md` | Cards, buttons, modals — **default** |
| `lg` | `16px` | `rounded-lg` | Large cards, containers |
| `xl` | `20px` | `rounded-xl` | Feature cards |
| `full` | `9999px` | `rounded-full` | Pills, avatars, status dots |

> **Default:** ถ้าไม่แน่ใจ ใช้ `rounded-md` (12px)

## Typography

### Font Family

| Token | Font | Tailwind class | ใช้สำหรับ |
|-------|------|----------------|----------|
| `display` | Kanit | `font-display` | หัวข้อ (h1-h3), stat values, card titles |
| `sans` | Inter | `font-sans` | body text ทั่วไป (default) |

### Font Size Scale

```tsx
// ขนาดมาตรฐาน — ใช้ตาม Tailwind scale ปกติ
'text-xs'    // 12px — badge, timestamp, hint
'text-sm'    // 14px — body, table cell, description
'text-base'  // 16px — primary body
'text-lg'    // 18px — section title
'text-xl'    // 20px — page title
'text-2xl'   // 24px — stat value (ใช้กับ font-display)
'text-3xl'   // 30px — hero stat
```

### Font Weight

```tsx
'font-normal'    // 400 — body text
'font-medium'    // 500 — label, nav item
'font-semibold'  // 600 — card title, section header
'font-bold'      // 700 — stat value, hero text (ใช้กับ font-display)
```

## Shadows

```tsx
'shadow-card'     // subtle — card default
'shadow-card-md'  // medium — hover state, focused card
'shadow-card-lg'  // large — modal, floating element
```

## Spacing

ใช้ Tailwind spacing scale มาตรฐาน ไม่มีการ override

```tsx
// Pattern ที่ใช้บ่อย
'p-4'         // 16px — card content padding
'p-6'         // 24px — card generous padding
'gap-4'       // 16px — grid gap ทั่วไป
'gap-6'       // 24px — section gap
'mt-6'        // 24px — section spacing
'px-4 py-6'   // PageContainer default
'px-6'        // Sidebar padding
```

## Dark Mode

dark mode ใช้ `class` strategy — toggle ผ่าน `next-themes`

```tsx
// Pattern dark mode
'bg-white dark:bg-slate-900'
'text-slate-900 dark:text-slate-100'
'border-slate-200 dark:border-slate-800'
'text-slate-500 dark:text-slate-400'
```

## ตัวอย่างการใช้งาน

```tsx
// ✅ ถูก
<div className="rounded-md border border-border bg-surface p-4 shadow-card">
  <h3 className="font-display text-lg font-semibold text-slate-900">
    หัวข้อ
  </h3>
  <p className="mt-1 text-sm text-muted">คำอธิบาย</p>
  <span className="mt-3 inline-flex items-center rounded-full bg-success/10 px-2.5 py-0.5 text-xs font-medium text-success">
    Active
  </span>
</div>

// ❌ ผิด — hardcode ค่า
<div style={{ borderRadius: '12px', color: '#2563EB' }}>
<div className="bg-blue-600 rounded-[12px]">
```
