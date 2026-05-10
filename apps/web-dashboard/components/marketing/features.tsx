'use client'

import { motion } from 'framer-motion'
import { Bell, MapPin, Navigation, BarChart3, Shield, Zap } from 'lucide-react'

const features = [
  {
    icon: Navigation,
    title: 'ติดตาม GPS แบบเรียลไทม์',
    description:
      'เห็นตำแหน่งรถทุกคันบนแผนที่แบบ Live อัปเดตทุก 3 วินาที ผ่าน WebSocket พร้อม GPS accuracy สูง',
    tag: 'Core',
    color: 'text-primary bg-primary/10',
  },
  {
    icon: Bell,
    title: 'แจ้งเตือนผู้ปกครองอัตโนมัติ',
    description:
      'ส่ง LINE Notify เมื่อรถใกล้ถึง มาถึง หรือออกจากจุดจอด ผู้ปกครองรู้ก่อน ไม่ต้องรอลุ้น',
    tag: 'Automation',
    color: 'text-success bg-success/10',
  },
  {
    icon: MapPin,
    title: 'ระบบ Geofence อัจฉริยะ',
    description:
      'กำหนดรัศมีรอบจุดรับส่ง เมื่อรถเข้า-ออก Geofence ระบบทำงานอัตโนมัติ ไม่ต้องกดอะไร',
    tag: 'Engine',
    color: 'text-amber-500 bg-amber/10',
  },
  {
    icon: BarChart3,
    title: 'วิเคราะห์ประสิทธิภาพเส้นทาง',
    description:
      'รายงานความตรงเวลา เส้นทางที่ล่าช้าบ่อย อัตราการขึ้นรถสำเร็จ — ข้อมูลสำหรับตัดสินใจ',
    tag: 'Analytics',
    color: 'text-purple-400 bg-purple-400/10',
  },
  {
    icon: Shield,
    title: 'บันทึกการขึ้น-ลงรถ',
    description:
      'ระบบ State Machine ตรวจจับการขึ้น-ลงรถอัตโนมัติ ประวัติครบ แม่นยำ ตรวจสอบย้อนหลังได้',
    tag: 'Safety',
    color: 'text-success bg-success/10',
  },
  {
    icon: Zap,
    title: 'ใช้งานได้แม้สัญญาณอ่อน',
    description:
      'Queue ออฟไลน์บนอุปกรณ์คนขับ ซิงค์ข้อมูลอัตโนมัติเมื่อมีสัญญาณ ไม่มีข้อมูลสูญหาย',
    tag: 'Reliability',
    color: 'text-primary bg-primary/10',
  },
] as const

export function FeaturesSection() {
  return (
    <section id="features" className="bg-white px-4 py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            ฟีเจอร์
          </p>
          <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            ทุกอย่างที่ต้องการ
            <br />
            ในแพลตฟอร์มเดียว
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-500 dark:text-slate-400">
            SchoolFlow ออกแบบมาเพื่อการขนส่งนักเรียนโดยเฉพาะ ไม่ใช่ระบบ Fleet Management ทั่วไป
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group rounded-xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-card-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${f.color}`}>
                  <f.icon className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  {f.tag}
                </span>
              </div>
              <h3 className="mb-2 font-display text-base font-semibold text-slate-900 dark:text-white">
                {f.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
