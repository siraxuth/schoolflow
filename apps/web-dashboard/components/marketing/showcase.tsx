'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

const dashboardPoints = [
  'ดู Fleet ทั้งหมดในมุมมองเดียว',
  'แผนที่ Live อัปเดตทุก 3 วินาที',
  'Alerts feed แบบ Real-time',
  'KPI รายวัน / รายเดือน',
]

const mobilePoints = [
  'นำทางตามจุดจอดที่กำหนด',
  'บันทึกการขึ้น-ลงรถอัตโนมัติ',
  'ใช้งานได้แม้ไม่มีสัญญาณ',
  'ออกแบบสำหรับการขับรถ',
]

export function ShowcaseSection() {
  return (
    <section id="showcase" className="bg-slate-50 px-4 py-24 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            ผลิตภัณฑ์
          </p>
          <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Dashboard ที่ออกแบบ
            <br />
            สำหรับงานปฏิบัติการจริง
          </h2>
        </motion.div>

        {/* Web Dashboard showcase */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 grid items-center gap-12 lg:grid-cols-2"
        >
          <div>
            <span className="mb-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              Web Dashboard
            </span>
            <h3 className="mb-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
              ศูนย์ควบคุม Fleet ของโรงเรียน
            </h3>
            <p className="mb-6 text-slate-500 dark:text-slate-400">
              เห็นภาพรวมการขนส่งทั้งหมดในหน้าจอเดียว จัดการเส้นทาง นักเรียน และคนขับ ผ่าน interface ที่ใช้งานง่าย
            </p>
            <ul className="space-y-3">
              {dashboardPoints.map((pt) => (
                <li key={pt} className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                  {pt}
                </li>
              ))}
            </ul>
          </div>

          {/* Dashboard mockup */}
          <div className="rounded-xl border border-slate-200 bg-white shadow-card-lg dark:border-slate-700 dark:bg-slate-800">
            <div className="flex h-8 items-center gap-1.5 border-b border-slate-100 px-3 dark:border-slate-700">
              {['bg-slate-200', 'bg-slate-200', 'bg-slate-200'].map((c, i) => (
                <div key={i} className={`h-2.5 w-2.5 rounded-full ${c} dark:bg-slate-600`} />
              ))}
            </div>
            <div className="p-4">
              <div className="mb-3 grid grid-cols-4 gap-2">
                {[
                  { v: '12', c: 'bg-primary/10 text-primary' },
                  { v: '8', c: 'bg-success/10 text-success' },
                  { v: '320', c: 'bg-amber/10 text-amber-600' },
                  { v: '3', c: 'bg-danger/10 text-danger' },
                ].map((kpi, i) => (
                  <div key={i} className={`rounded-lg p-2 text-center ${kpi.c}`}>
                    <div className="font-display text-lg font-bold">{kpi.v}</div>
                    <div className="mt-0.5 h-2 rounded-sm bg-current opacity-30" />
                  </div>
                ))}
              </div>
              <div className="relative h-32 overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-700">
                <div className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `linear-gradient(#64748B 1px, transparent 1px), linear-gradient(90deg, #64748B 1px, transparent 1px)`,
                    backgroundSize: '16px 16px',
                  }}
                />
                {[
                  { left: '25%', top: '35%' },
                  { left: '60%', top: '55%' },
                  { left: '80%', top: '25%' },
                ].map((dot, i) => (
                  <motion.div
                    key={i}
                    className="absolute h-3 w-3 rounded-full bg-primary"
                    style={{ left: dot.left, top: dot.top }}
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }}
                  />
                ))}
                <motion.div
                  className="absolute h-1 rounded-full bg-primary/40"
                  style={{ left: '22%', top: '50%', width: '40%' }}
                  initial={{ scaleX: 0, transformOrigin: 'left' }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Mobile showcase */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid items-center gap-12 lg:grid-cols-2"
        >
          {/* Mobile mockup */}
          <div className="order-2 mx-auto w-48 lg:order-1">
            <div className="overflow-hidden rounded-[32px] border-4 border-slate-200 bg-white shadow-card-lg dark:border-slate-700 dark:bg-slate-800">
              <div className="flex h-7 items-center justify-center bg-slate-100 dark:bg-slate-700">
                <div className="h-3 w-16 rounded-full bg-slate-300 dark:bg-slate-500" />
              </div>
              <div className="p-3">
                <div className="mb-2 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-success" />
                  <div className="h-3 flex-1 rounded-md bg-slate-100 dark:bg-slate-700" />
                </div>
                <div className="mb-3 h-28 overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-700">
                  <div className="h-full w-full opacity-20"
                    style={{
                      backgroundImage: `linear-gradient(#64748B 1px, transparent 1px), linear-gradient(90deg, #64748B 1px, transparent 1px)`,
                      backgroundSize: '12px 12px',
                    }}
                  />
                </div>
                <div className="space-y-1.5">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-2 rounded-lg bg-slate-50 p-2 dark:bg-slate-700">
                      <div className={`h-2 w-2 rounded-full ${i === 1 ? 'bg-success' : 'bg-slate-300'}`} />
                      <div className="h-2 flex-1 rounded-sm bg-slate-200 dark:bg-slate-600" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="mb-3 inline-block rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success">
              Mobile Driver App
            </span>
            <h3 className="mb-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
              แอปสำหรับคนขับ ออกแบบมาเพื่อการขับจริง
            </h3>
            <p className="mb-6 text-slate-500 dark:text-slate-400">
              ขณะขับรถ ต้องการข้อมูลที่ชัด ปุ่มใหญ่ และใช้งานได้แม้สัญญาณไม่ดี แอปของเราออกแบบมาสำหรับสถานการณ์จริง
            </p>
            <ul className="space-y-3">
              {mobilePoints.map((pt) => (
                <li key={pt} className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
