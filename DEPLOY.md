# SchoolFlow — Deployment Guide

## TL;DR — Platform Recommendation

| Service | Platform | ทำไม |
|---------|----------|-------|
| **Web Dashboard** | Vercel | Zero-config Next.js, Edge CDN ฟรี |
| **Backend API** | Fly.io | Bun container native, Singapore region, WebSocket รองรับ |
| **Database** | Neon | Serverless PostgreSQL, auto-suspend, branch per PR |
| **Mobile App** | Expo EAS | OTA updates, ไม่ต้องรอ App Store |

> **Self-hosted ทั้งหมด?** → ใช้ **Coolify** บน VPS (DigitalOcean / Hetzner)  
> ถูกที่สุด ควบคุมได้ทั้งหมด — ดูหัวข้อ Coolify ด้านล่าง

---

## สำหรับคนที่ Clone มาใหม่

### Prerequisites

```bash
# ตรวจสอบ tools ที่ต้องมี
bun --version       # >= 1.2  → https://bun.sh
node --version      # >= 22   → https://nodejs.org (ใช้สำหรับ tooling บางตัว)
docker --version    # optional, สำหรับ run local DB
```

### 1. Clone & Install

```bash
git clone <repo-url> schoolflow
cd schoolflow

bun install
```

เท่านั้น — Bun จัดการ workspace dependencies ทั้งหมดใน root

### 2. ตั้งค่า Environment Variables

```bash
# Backend API
cp apps/backend-api/.env.example apps/backend-api/.env

# Web Dashboard
cp apps/web-dashboard/.env.example apps/web-dashboard/.env.local
```

เปิดไฟล์แล้วใส่ค่า:

```bash
# apps/backend-api/.env — ค่าที่ต้องใส่
DATABASE_URL=postgresql://...        # จาก Neon หรือ local postgres
BETTER_AUTH_SECRET=<random-32-chars> # สร้างด้วย: openssl rand -base64 32

# apps/web-dashboard/.env.local — ค่าที่ต้องใส่
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_MAPBOX_TOKEN=pk.xxxx    # จาก mapbox.com
DATABASE_URL=postgresql://...
BETTER_AUTH_SECRET=<เดียวกับ API>
```

### 3. เริ่ม Database (เลือกอย่างใดอย่างหนึ่ง)

**Option A — Local Docker (แนะนำสำหรับ dev)**
```bash
docker compose -f docker-compose.dev.yml up -d
# postgres รันที่ localhost:5432
# DATABASE_URL=postgresql://schoolflow:schoolflow_dev@localhost:5432/schoolflow
```

**Option B — Neon (cloud, ฟรี tier มี)**
1. ไป neon.tech → New Project → Copy connection string
2. วาง URL ใน DATABASE_URL ทั้งสองไฟล์

### 4. Push Database Schema

```bash
cd packages/database
bun run db:push    # push schema ไป database ทันที (dev)
# หรือ
bun run db:generate && bun run db:migrate    # สร้าง migration files
```

### 5. Run Development

```bash
# จาก root — รันทุก app พร้อมกัน
bun run dev
```

| App | URL |
|-----|-----|
| Web Dashboard | http://localhost:3000 |
| Backend API | http://localhost:3001 |
| API Docs (Swagger) | http://localhost:3001/docs |
| API Health | http://localhost:3001/health |
| DB Studio | `cd packages/database && bun run db:studio` |

**รัน app เดียว:**
```bash
bun run dev --filter backend-api
bun run dev --filter web-dashboard
bun run dev --filter mobile-driver    # ต้องมี Expo Go บนมือถือ
```

---

## Docker — Self-Hosted

### Build & Run ทั้งหมด

```bash
# สร้าง .env สำหรับ docker-compose
cat > .env << 'EOF'
BETTER_AUTH_SECRET=your-32-char-secret
NEXT_PUBLIC_MAPBOX_TOKEN=pk.your-token
EOF

# Build และ run
docker compose up -d --build

# ดู logs
docker compose logs -f

# หยุด
docker compose down
```

### Build แยก App

```bash
# Backend API
docker build -f apps/backend-api/Dockerfile -t schoolflow-api .

# Web Dashboard
docker build -f apps/web-dashboard/Dockerfile -t schoolflow-web .

# Run
docker run -p 3001:3001 \
  -e DATABASE_URL="postgresql://..." \
  -e BETTER_AUTH_SECRET="..." \
  schoolflow-api

docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL="http://localhost:3001" \
  -e DATABASE_URL="postgresql://..." \
  schoolflow-web
```

### Docker Tips

```bash
# ดู resource usage
docker stats

# ล้าง unused images
docker system prune -f

# Rebuild หลัง code เปลี่ยน
docker compose up -d --build backend-api
```

---

## Vercel — Web Dashboard

วิธีที่ 1: **CLI (เร็วที่สุด)**

```bash
npm i -g vercel
cd apps/web-dashboard
vercel

# Deploy production
vercel --prod
```

วิธีที่ 2: **GitHub Integration (แนะนำสำหรับ team)**

1. Push code ขึ้น GitHub
2. ไป vercel.com → New Project → Import Repository
3. **Root Directory:** `apps/web-dashboard`
4. **Framework Preset:** Next.js (auto-detect)
5. **Install Command:** `cd ../.. && bun install`
6. **Build Command:** `bun run build`
7. เพิ่ม Environment Variables:

```
NEXT_PUBLIC_API_URL       = https://schoolflow-api.fly.dev
NEXT_PUBLIC_WS_URL        = wss://schoolflow-api.fly.dev
NEXT_PUBLIC_MAPBOX_TOKEN  = pk.xxxx
DATABASE_URL              = postgresql://... (from Neon)
BETTER_AUTH_SECRET        = your-secret
```

8. Deploy → ได้ URL `schoolflow.vercel.app`

**Auto-deploy:** ทุก push ไป `main` → deploy production อัตโนมัติ

---

## Fly.io — Backend API

```bash
# Install flyctl
curl -L https://fly.io/install.sh | sh

# Login
fly auth login

# Deploy ครั้งแรก (จาก root)
cd apps/backend-api
fly launch --name schoolflow-api --region sin --no-deploy

# Set secrets (environment variables)
fly secrets set \
  DATABASE_URL="postgresql://..." \
  BETTER_AUTH_SECRET="your-secret" \
  CORS_ORIGIN="https://schoolflow.vercel.app"

# Deploy
fly deploy --dockerfile Dockerfile \
           --build-arg BUN_VERSION=1.3 \
           --remote-only

# ดู logs
fly logs

# Scale (เพิ่ม instances)
fly scale count 2
```

**URL:** `https://schoolflow-api.fly.dev`

**ทำไม Fly.io ดีกว่า Railway/Render สำหรับ Bun:**
- รอง rับ WebSocket แบบ native
- Region `sin` (Singapore) ใกล้ไทยที่สุด
- Cold start < 1s (vs Railway ~3-5s)
- Machine-based pricing ชัดเจน

---

## Expo EAS — Mobile App

```bash
# Install EAS CLI
bun add -g eas-cli

cd apps/mobile-driver

# Login
eas login

# Configure (ครั้งแรก)
eas build:configure

# Build
eas build --platform android    # APK
eas build --platform ios        # ต้องมี Apple Developer Account
eas build --platform all        # ทั้งคู่

# OTA Update (ไม่ต้องผ่าน store)
eas update --branch production --message "Fix tracking bug"

# Submit ขึ้น store
eas submit --platform android
eas submit --platform ios
```

---

## Coolify — Self-Hosted ทั้งระบบ (ถูกที่สุด)

ดีสำหรับ: ควบคุม infra เอง, ข้อมูลไม่ออกนอก, ค่าใช้จ่ายต่ำ

**เซิร์ฟเวอร์ที่แนะนำ:**
| Provider | Spec | ราคา/เดือน |
|----------|------|-----------|
| Hetzner CX22 | 2 vCPU / 4GB | ~€4 (~150 บาท) |
| DigitalOcean Basic | 2 vCPU / 4GB | $18 (~650 บาท) |

```bash
# ติดตั้ง Coolify บน VPS (SSH เข้าก่อน)
curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash

# เข้า UI ที่ http://<server-ip>:8000
```

ใน Coolify UI:
1. **Source** → Connect GitHub repo
2. **Service: Backend API**
   - Type: Dockerfile
   - Dockerfile: `apps/backend-api/Dockerfile`
   - Domain: `api.yourdomain.com`
   - Port: 3001
3. **Service: Web Dashboard**
   - Type: Dockerfile
   - Dockerfile: `apps/web-dashboard/Dockerfile`
   - Domain: `yourdomain.com`
   - Port: 3000
4. **Service: PostgreSQL** — เพิ่มจาก template built-in
5. ใส่ Environment Variables ทั้งหมด
6. Deploy

Coolify จัดการ SSL certificate (Let's Encrypt), reverse proxy, auto-deploy จาก GitHub อัตโนมัติ

---

## GitHub Actions — CI/CD

CI รัน lint + typecheck + build อัตโนมัติทุก PR (ดู `.github/workflows/ci.yml`)

**เพิ่ม auto-deploy:**

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-api:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: superfly/flyctl-actions/setup-flyctl@master
      - run: fly deploy --remote-only
        working-directory: apps/backend-api
        env:
          FLY_API_TOKEN: ${{ secrets.FLY_API_TOKEN }}

  # Vercel auto-deploys จาก GitHub integration โดยอัตโนมัติ
  # ไม่ต้องเพิ่ม step สำหรับ web-dashboard
```

---

## Environment Variables — ทั้งหมด

### apps/backend-api/.env

```bash
DATABASE_URL=postgresql://user:pass@host:5432/schoolflow
BETTER_AUTH_SECRET=minimum-32-characters-random-string
BETTER_AUTH_URL=https://api.yourdomain.com
PORT=3001
NODE_ENV=production
CORS_ORIGIN=https://yourdomain.com
MAPBOX_SECRET_TOKEN=sk.xxxx
```

### apps/web-dashboard/.env.local

```bash
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_WS_URL=wss://api.yourdomain.com
NEXT_PUBLIC_MAPBOX_TOKEN=pk.xxxx
DATABASE_URL=postgresql://...
BETTER_AUTH_SECRET=same-as-api
NEXT_PUBLIC_AUTH_URL=https://yourdomain.com
```

---

## Checklist — ก่อน Production

- [ ] `BETTER_AUTH_SECRET` — random, ≥ 32 chars, ตรงกันทั้งสอง app
- [ ] `DATABASE_URL` — ใช้ connection pooling URL จาก Neon (port 6432)
- [ ] `CORS_ORIGIN` — ใส่ domain จริง ไม่ใช่ localhost
- [ ] Mapbox token — ตั้ง allowed URLs ใน Mapbox dashboard
- [ ] Database migrations — รัน `db:migrate` ไม่ใช่ `db:push` บน production
- [ ] Docker healthcheck — `/health` endpoint ตอบ 200 ก่อน traffic เข้า
- [ ] SSL — Fly.io และ Vercel ทำให้อัตโนมัติ / Coolify ใช้ Let's Encrypt
- [ ] Secrets — อย่าเอา `.env` commit ขึ้น git (มี `.gitignore` แล้ว)

---

## สรุป ค่าใช้จ่าย (ราคาประมาณ)

| Setup | ต่อเดือน | เหมาะกับ |
|-------|---------|---------|
| Vercel Free + Fly.io Hobby + Neon Free | **$0** | dev / MVP |
| Vercel Pro + Fly.io + Neon Launch | **~$30-50** | production เล็ก |
| Coolify + Hetzner VPS + Neon | **~$10-20** | production ควบคุมเอง |
| Coolify + Hetzner + self-hosted PG | **~$5-10** | full self-hosted |
