'use client'

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command'
import { Bus, LayoutDashboard, MapPin, Route, Settings, Users } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

const commands = [
  {
    group: 'หน้าหลัก',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
      { icon: Bus, label: 'รายการรถ', href: '/dashboard/buses' },
      { icon: Route, label: 'เส้นทาง', href: '/dashboard/routes' },
      { icon: Users, label: 'นักเรียน', href: '/dashboard/students' },
      { icon: MapPin, label: 'จุดจอด', href: '/dashboard/stops' },
      { icon: Settings, label: 'ตั้งค่า', href: '/dashboard/settings' },
    ],
  },
] as const

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    function down(e: KeyboardEvent) {
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || e.key === '/') {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    document.addEventListener('keydown', down)
    return () => { document.removeEventListener('keydown', down) }
  }, [])

  function navigate(href: string) {
    setOpen(false)
    router.push(href)
  }

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="ค้นหาหน้า หรือพิมพ์คำสั่ง..." />
      <CommandList>
        <CommandEmpty>ไม่พบผลลัพธ์</CommandEmpty>
        {commands.map((group) => (
          <CommandGroup key={group.group} heading={group.group}>
            {group.items.map(({ icon: Icon, label, href }) => (
              <CommandItem key={href} onSelect={() => { navigate(href) }}>
                <Icon className="mr-2 h-4 w-4" />
                {label}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
        <CommandSeparator />
      </CommandList>
    </CommandDialog>
  )
}
