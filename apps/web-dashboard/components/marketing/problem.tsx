'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, Clock, FileSpreadsheet } from 'lucide-react'

const problems = [
  {
    icon: Clock,
    title: 'ผู้ปกครองต้องรอโดยไม่รู้อะไร',
    description:
      'ไม่รู้ว่ารถถึงไหนแล้ว ต้องโทรหาคนขับ หรือยืนรอที่จุดจอดโดยไม่มีข้อมูลใดๆ ทำให้เสียเวลาและเกิดความกังวล',
  },
  {
    icon: FileSpreadsheet,
    title: 'จัดการข้อมูลด้วยมือ ผิดพลาดง่าย',
    description:
      'บันทึกการขึ้น-ลงรถด้วยกระดาษ ข้อมูลหาย ไม่มีประวัติ ไม่รู้ว่านักเรียนคนไหนขึ้นรถหรือยัง ทำให้เกิดความเสี่ยงด้านความปลอดภัย',
  },
  {
    icon: AlertTriangle,
    title: 'คนขับไม่มีเครื่องมือที่เหมาะสม',
    description:
      'ต้องจำชื่อและที่อยู่นักเรียนเอง ไม่มีระบบแจ้งเตือนเมื่อถึงจุดจอด ไม่มีการบันทึกเส้นทาง ทำให้คุณภาพบริการไม่สม่ำเสมอ',
  },
] as const

export function ProblemSection() {
  return (
    <section className="bg-slate-950 px-4 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            ปัญหาที่เกิดขึ้นทุกวัน
          </p>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            การขนส่งนักเรียนแบบเดิม
            <br />
            <span className="text-slate-500">ยังขาดอะไรบางอย่าง</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-3">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-xl border border-white/5 bg-white/[0.03] p-6 transition-colors hover:border-white/10 hover:bg-white/[0.06]"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-danger/10">
                <p.icon className="h-5 w-5 text-danger" />
              </div>
              <h3 className="mb-2 font-display text-base font-semibold text-white">{p.title}</h3>
              <p className="text-sm leading-relaxed text-slate-500">{p.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
