'use client'

import { Button } from '@schoolflow/ui'
import { motion } from 'framer-motion'
import { Bus, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const links = [
  { href: '#features', label: 'ฟีเจอร์' },
  { href: '#showcase', label: 'ผลิตภัณฑ์' },
  { href: '#trust', label: 'ทำไมต้อง SchoolFlow' },
] as const

export function MarketingNav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Bus className="h-4.5 w-4.5 text-white" />
          </div>
          <span className="font-display text-lg font-bold text-white">SchoolFlow</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-sm font-medium text-slate-400 transition-colors hover:text-white"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white">
              เข้าสู่ระบบ
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button size="sm">เริ่มใช้งานฟรี</Button>
          </Link>
        </div>

        <button
          onClick={() => { setOpen(!open) }}
          className="rounded-md p-2 text-slate-400 hover:text-white md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-white/10 bg-slate-950 px-4 py-4 md:hidden"
        >
          <nav className="flex flex-col gap-4">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => { setOpen(false) }}
                className="text-sm font-medium text-slate-400"
              >
                {label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-2">
              <Link href="/dashboard">
                <Button variant="outline" size="sm" className="w-full">
                  เข้าสู่ระบบ
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="sm" className="w-full">
                  เริ่มใช้งานฟรี
                </Button>
              </Link>
            </div>
          </nav>
        </motion.div>
      )}
    </header>
  )
}
