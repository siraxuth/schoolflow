# Component API Reference

Components ทั้งหมดใน `@schoolflow/ui`

---

## Button

```tsx
import { Button } from '@schoolflow/ui'

<Button
  variant="default"     // default | secondary | outline | ghost | danger | success | link
  size="md"             // sm | md | lg | icon
  isLoading={false}     // แสดง spinner + disable
  disabled={false}
  onClick={handler}
>
  ข้อความ
</Button>
```

| variant | ใช้สำหรับ |
|---------|----------|
| `default` | Primary action — บันทึก, ยืนยัน |
| `secondary` | Secondary action — ยกเลิก, ย้อนกลับ |
| `outline` | Tertiary — filter, export |
| `ghost` | Nav items, icon buttons |
| `danger` | Delete, remove |
| `success` | Confirm positive action |
| `link` | Inline text links |

---

## Card

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@schoolflow/ui'

<Card className="optional-extra-class">
  <CardHeader>
    <CardTitle>หัวข้อ Card</CardTitle>
    <CardDescription>คำอธิบายสั้นๆ</CardDescription>
  </CardHeader>
  <CardContent>
    {/* content */}
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

---

## StatCard

```tsx
import { StatCard } from '@schoolflow/ui'
import { Bus } from 'lucide-react'

<StatCard
  title="รถที่วิ่งอยู่"
  value={12}                          // string | number
  description="จากทั้งหมด 20 คัน"    // optional
  icon={<Bus className="h-5 w-5" />} // optional
  trend={{                            // optional
    value: 8,
    label: "จากเมื่อวาน",
    direction: "up",                  // up | down | neutral
  }}
  className="col-span-1"             // optional
/>
```

---

## StatusBadge

```tsx
import { StatusBadge } from '@schoolflow/ui'

<StatusBadge
  variant="active"    // active | idle | warning | danger | offline | info
  label="กำลังวิ่ง"
  dot={true}          // แสดง dot indicator (default: true)
/>
```

| variant | สี | ใช้สำหรับ |
|---------|----|----------|
| `active` | เขียว | bus วิ่งอยู่, driver on route |
| `idle` | เทา | bus จอด, driver available |
| `warning` | เหลือง | รอ, ล่าช้า |
| `danger` | แดง | emergency, error |
| `offline` | เทาอ่อน | ไม่มีสัญญาณ |
| `info` | น้ำเงิน | ข้อมูลทั่วไป |

---

## PageContainer

```tsx
import { PageContainer } from '@schoolflow/ui'

<PageContainer
  maxWidth="xl"    // sm | md | lg | xl | 2xl | full (default: xl)
  className=""     // optional extra classes
>
  {/* page content */}
</PageContainer>
```

| maxWidth | ความกว้าง | ใช้สำหรับ |
|----------|----------|----------|
| `sm` | max-w-2xl | หน้า narrow (auth, settings) |
| `md` | max-w-4xl | หน้า form |
| `lg` | max-w-5xl | หน้า content |
| `xl` | max-w-6xl | dashboard pages — **default** |
| `2xl` | max-w-7xl | หน้า data-heavy |
| `full` | 100% | map, full-width layout |

---

## SectionHeader

```tsx
import { SectionHeader } from '@schoolflow/ui'
import { Button } from '@schoolflow/ui'

<SectionHeader
  title="รายการรถ"
  description="รถทั้งหมดในระบบ"      // optional
  action={                            // optional — node ด้านขวา
    <Button size="sm">+ เพิ่มรถ</Button>
  }
/>
```

---

## cn() utility

```tsx
import { cn } from '@schoolflow/ui'

// รวม class แบบ conditional
<div className={cn(
  'base-class',
  isActive && 'active-class',
  variant === 'danger' && 'text-danger',
  className,   // รับ className prop ต่อท้ายเสมอ
)} />
```

---

## Design Tokens (constants)

```tsx
import { colors, radius, fontFamily, spacing } from '@schoolflow/ui/tokens'

// ใช้ใน JavaScript contexts (เช่น chart config, map style)
colors.primary    // '#2563EB'
colors.success    // '#10B981'
colors.danger     // '#EF4444'
radius.md         // '12px'
fontFamily.display // 'Kanit, Inter, system-ui, sans-serif'
```
