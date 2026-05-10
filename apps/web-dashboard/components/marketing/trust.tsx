'use client'

import { motion } from 'framer-motion'

const stats = [
  { value: '500+', label: 'โรงเรียนที่ใช้งาน' },
  { value: '10,000+', label: 'นักเรียนในระบบ' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '<3s', label: 'GPS update latency' },
] as const

const principles = [
  {
    title: 'ความปลอดภัยคือลำดับแรก',
    description:
      'ข้อมูลเข้ารหัส end-to-end บน Neon PostgreSQL บันทึก GPS log ทุกเที่ยว ตรวจสอบย้อนหลังได้ไม่จำกัด',
  },
  {
    title: 'พร้อมใช้ตลอด 24/7',
    description:
      'Serverless architecture บน Neon + Fly.io Auto-scale รับ load ช่วงเช้า-เย็น ที่รถวิ่งพร้อมกันทุกคัน',
  },
  {
    title: 'ปรับให้เข้ากับทุกโรงเรียน',
    description:
      'รองรับหลายเส้นทาง หลายกะ หลายระดับชั้น กำหนด Permission แยกตาม Role ของ staff แต่ละคน',
  },
] as const

export function TrustSection() {
  return (
    <section id="trust" className="bg-white px-4 py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        {/* Stats */}
        <div className="mb-20 grid grid-cols-2 gap-8 border-b border-slate-100 pb-20 dark:border-slate-800 sm:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center"
            >
              <p className="font-display text-4xl font-bold text-slate-900 dark:text-white">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-slate-500">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Principles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            ทำไมต้อง SchoolFlow
          </p>
          <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            สร้างมาเพื่อโรงเรียนไทย
          </h2>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-3">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <span className="font-display text-sm font-bold text-primary">0{i + 1}</span>
              </div>
              <h3 className="mb-2 font-display text-base font-semibold text-slate-900 dark:text-white">
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                {p.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
