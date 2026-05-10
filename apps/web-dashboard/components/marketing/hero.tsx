'use client'

import { Button } from '@schoolflow/ui'
import { type Variants, motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import Link from 'next/link'

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
}

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-950 px-4 pt-16">
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Glow */}
      <div className="absolute top-1/3 left-1/2 h-125 w-175 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        {/* Badge */}
        <motion.div variants={item} className="mb-6 inline-flex">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
            Real-time GPS · WebSocket · AI-powered
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          ระบบติดตามรถรับส่ง
          <br />
          <span className="bg-linear-to-r from-primary to-blue-400 bg-clip-text text-transparent">
            รู้ทุกเที่ยว ในเวลาจริง
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
        >
          แพลตฟอร์มจัดการรถรับส่งนักเรียนอัจฉริยะ ติดตาม GPS แบบเรียลไทม์ แจ้งเตือนผู้ปกครองอัตโนมัติ
          และวิเคราะห์ประสิทธิภาพเส้นทาง — สำหรับโรงเรียนยุคใหม่
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link href="/dashboard">
            <Button size="lg" className="gap-2">
              เริ่มใช้งานฟรี 14 วัน
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Button variant="outline" size="lg" className="gap-2 border-white/10 bg-white/5 text-white hover:bg-white/10">
            <Play className="h-4 w-4" />
            ดูการสาธิต
          </Button>
        </motion.div>

        {/* Trust line */}
        <motion.p variants={item} className="mt-6 text-xs text-slate-600">
          ไม่ต้องใช้บัตรเครดิต · ยกเลิกได้ทุกเมื่อ · ข้อมูลปลอดภัย ISO 27001
        </motion.p>

        {/* Dashboard mockup */}
        <motion.div
          variants={item}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <div className="overflow-hidden rounded-xl border border-white/10 bg-slate-900 shadow-2xl shadow-black/40">
            {/* Mockup topbar */}
            <div className="flex h-10 items-center gap-2 border-b border-white/5 bg-slate-950 px-4">
              <div className="h-3 w-3 rounded-full bg-slate-700" />
              <div className="h-3 w-3 rounded-full bg-slate-700" />
              <div className="h-3 w-3 rounded-full bg-slate-700" />
              <div className="mx-auto h-5 w-48 rounded-md bg-slate-800" />
            </div>

            <div className="flex">
              {/* Sidebar mockup */}
              <div className="hidden w-44 flex-col gap-1.5 border-r border-white/5 bg-slate-900 p-3 sm:flex">
                <div className="h-5 w-24 rounded-md bg-primary/30" />
                {['w-20', 'w-28', 'w-16', 'w-24', 'w-20'].map((w, i) => (
                  <div key={i} className={`h-4 ${w} rounded-md bg-slate-700`} />
                ))}
              </div>

              {/* Content mockup */}
              <div className="flex-1 p-4">
                {/* KPI row */}
                <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { label: 'รถที่วิ่ง', value: '12', color: 'bg-primary/20' },
                    { label: 'เส้นทาง', value: '8', color: 'bg-success/20' },
                    { label: 'นักเรียน', value: '320', color: 'bg-amber/20' },
                    { label: 'แจ้งเตือน', value: '3', color: 'bg-danger/20' },
                  ].map((kpi) => (
                    <div key={kpi.label} className={`rounded-lg ${kpi.color} p-3`}>
                      <div className="mb-1 h-3 w-12 rounded-sm bg-white/10" />
                      <div className="h-5 w-8 rounded-md bg-white/20" />
                    </div>
                  ))}
                </div>

                {/* Map placeholder */}
                <div className="relative h-36 overflow-hidden rounded-lg bg-slate-800">
                  <div className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: `linear-gradient(#4B5563 1px, transparent 1px), linear-gradient(90deg, #4B5563 1px, transparent 1px)`,
                      backgroundSize: '20px 20px',
                    }}
                  />
                  {/* Animated bus dots */}
                  {[
                    { left: '20%', top: '40%', delay: 0 },
                    { left: '55%', top: '60%', delay: 0.3 },
                    { left: '75%', top: '30%', delay: 0.6 },
                  ].map((dot, i) => (
                    <motion.div
                      key={i}
                      className="absolute h-3 w-3 rounded-full bg-primary shadow-lg shadow-primary/50"
                      style={{ left: dot.left, top: dot.top }}
                      animate={{ scale: [1, 1.4, 1], opacity: [1, 0.7, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: dot.delay }}
                    />
                  ))}
                  <div className="absolute bottom-3 left-3 rounded-md bg-slate-900/80 px-2 py-1">
                    <div className="h-3 w-20 rounded-sm bg-white/20" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Reflection */}
          <div className="absolute inset-x-8 -bottom-4 h-12 rounded-xl bg-primary/5 blur-xl" />
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-slate-950 to-transparent" />
    </section>
  )
}
