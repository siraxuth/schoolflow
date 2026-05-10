import { Button } from '@schoolflow/ui'
import { Bus, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const links = {
  product: [
    { label: 'ฟีเจอร์', href: '#features' },
    { label: 'ราคา', href: '#' },
    { label: 'Release Notes', href: '#' },
    { label: 'Roadmap', href: '#' },
  ],
  company: [
    { label: 'เกี่ยวกับเรา', href: '#' },
    { label: 'ติดต่อ', href: '#' },
    { label: 'Blog', href: '#' },
  ],
  legal: [
    { label: 'นโยบายความเป็นส่วนตัว', href: '#' },
    { label: 'ข้อตกลงการใช้บริการ', href: '#' },
  ],
} as const

export function Footer() {
  return (
    <footer className="bg-slate-950">
      {/* CTA Banner */}
      <div className="border-b border-white/5 px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            พร้อมเริ่มใช้งานแล้วหรือยัง?
          </h2>
          <p className="mt-3 text-slate-400">
            ทดลองใช้ฟรี 14 วัน ไม่ต้องใช้บัตรเครดิต ยกเลิกได้ทุกเมื่อ
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link href="/dashboard">
              <Button size="lg" className="gap-2">
                เริ่มใช้งานฟรี
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="lg"
              className="text-slate-400 hover:text-white"
            >
              คุยกับทีมงาน
            </Button>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 sm:grid-cols-4">
            {/* Brand */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
                  <Bus className="h-4 w-4 text-white" />
                </div>
                <span className="font-display font-bold text-white">SchoolFlow</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-500">
                แพลตฟอร์มจัดการรถรับส่งนักเรียน สำหรับโรงเรียนยุคใหม่
              </p>
            </div>

            {/* Product */}
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
                ผลิตภัณฑ์
              </p>
              <ul className="space-y-2">
                {links.product.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="text-sm text-slate-500 transition-colors hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
                บริษัท
              </p>
              <ul className="space-y-2">
                {links.company.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="text-sm text-slate-500 transition-colors hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
                กฎหมาย
              </p>
              <ul className="space-y-2">
                {links.legal.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="text-sm text-slate-500 transition-colors hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-8 sm:flex-row">
            <p className="text-xs text-slate-600">© 2026 SchoolFlow. All rights reserved.</p>
            <p className="text-xs text-slate-600">Built with ❤️ in Thailand</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
