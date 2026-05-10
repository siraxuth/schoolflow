---

# SCHOOLFLOW — FEATURE EXECUTION FLOW

## AI-Agent Incremental Development Plan

### Production SaaS Build Sequence

---

# CORE PRINCIPLE

DO NOT build randomly.

Every phase MUST:

1. depend on previous architecture
2. reuse existing components
3. avoid redesigning layouts
4. avoid changing schema later
5. avoid rewriting business logic

---

# GOLDEN RULE

Build order:

```txt id="yy1jll"
Foundation
→ Design System
→ Layouts
→ Auth
→ Core CRUD
→ Maps
→ Realtime
→ State Machine
→ Notifications
→ Analytics
→ Optimization
```

---

# DEVELOPMENT PRIORITY

# CRITICAL

The MOST IMPORTANT screens are:

```txt id="tcbf1q"
1. Live Fleet Dashboard
2. Driver Live Trip Screen
3. Route Management
4. Geofence Engine
5. Realtime GPS Pipeline
```

Everything else supports these.

---

# PHASE 0 — FOUNDATION SETUP

# GOAL

Initialize infrastructure.

---

# BUILD FIRST

## Monorepo

```txt id="wlhjlwm"
Turborepo
pnpm workspace
shared packages
shared configs
```

---

# APPS

```txt id="sjlwm3"
web-dashboard
mobile-driver
backend-api
```

---

# INSTALL

## Web

```txt id="l9jlwm"
Next.js
Tailwind
shadcn/ui
Framer Motion
TanStack Query
Zustand
```

---

## Mobile

```txt id="jlwm3t"
Expo
NativeWind
Reanimated
Moti
React Query
```

---

## Backend

```txt id="jlwm4t"
Bun
ElysiaJS
Drizzle
Postgres
WebSocket
```

---

# OUTPUT

At the end of this phase:

✅ apps boot successfully
✅ shared packages work
✅ lint passes
✅ typecheck passes
✅ dark mode works
✅ shared imports work

---

# DO NOT BUILD YET

❌ business logic
❌ GPS tracking
❌ notifications
❌ analytics

---

# PHASE 1 — DESIGN SYSTEM

# GOAL

Lock UI consistency BEFORE features.

---

# BUILD FIRST

## Shared UI Package

```txt id="jlwm5t"
Button
Card
Input
Dialog
Badge
Table
Tabs
Sidebar
Topbar
```

---

# CREATE

## Design Tokens

```txt id="jlwm6t"
colors
spacing
radius
typography
shadows
```

---

# BUILD

## Layout System

### Dashboard Layout

```txt id="jlwm7t"
Sidebar
Topbar
Page Header
Toolbar
Content Grid
```

---

### Mobile Layout

```txt id="jlwm8t"
Header
Live Map
Bottom Sheet
Action Zone
```

---

# BUILD NOW

## Web Dashboard Shell

### Include

```txt id="jlwm9t"
Sidebar
Navigation
Theme Toggle
Dashboard Layout
Command Palette
```

---

# BUILD NOW

## Mobile App Shell

### Include

```txt id="jlwm0u"
Login Placeholder
Route Selection Placeholder
Live Trip Placeholder
```

---

# OUTPUT

At the end of this phase:

✅ UI system locked
✅ layouts reusable
✅ spacing consistent
✅ typography consistent
✅ dashboard pattern finalized

---

# DO NOT BUILD YET

❌ backend business logic
❌ realtime
❌ GPS logic

---

# PHASE 2 — LANDING PAGE & BRANDING

# GOAL

Create startup-quality public presence.

---

# BUILD

## Landing Page

This should feel like:

```txt id="jlwm1u"
Uber Fleet + Linear + Modern SaaS
```

---

# REQUIRED SECTIONS

## Hero

### Include

```txt id="jlwm2u"
headline
live dashboard preview
CTA buttons
animated fleet mockup
```

---

# Problem Section

Explain:

```txt id="jlwm3u"
school transportation inefficiency
manual attendance problems
driver workload
```

---

# Features Section

Show:

```txt id="jlwm4u"
Realtime Tracking
Automatic Boarding Detection
Smart Notifications
Operational Analytics
```

---

# Product Showcase

Show:

```txt id="jlwm5u"
dashboard screenshots
mobile UI
live maps
trip replay
```

---

# Trust Section

Include:

```txt id="jlwm6u"
safety
reliability
automation
```

---

# Footer

Include:

```txt id="jlwm7u"
documentation
contact
privacy
terms
```

---

# USE

```txt id="jlwm8u"
Aceternity UI
Magic UI
Framer Motion
```

---

# IMPORTANT

DO NOT:

* build generic startup template
* use random gradients
* overload animations

---

# PHASE 3 — AUTHENTICATION SYSTEM

# GOAL

Lock user identity BEFORE CRUD.

---

# BUILD

## Web Auth

### Pages

```txt id="jlwm9u"
Login
Forgot Password
Reset Password
Session Management
```

---

# BUILD

## Mobile Auth

### Screens

```txt id="jlwm0v"
Driver Login
Persistent Session
Offline Session
```

---

# IMPLEMENT

## RBAC

Roles:

```txt id="jlwm1v"
Super Admin
School Admin
Academic Staff
Driver
```

---

# OUTPUT

At the end:

✅ protected routes work
✅ role guards work
✅ session persistence works

---

# DO NOT BUILD YET

❌ GPS
❌ realtime fleet

---

# PHASE 4 — DATABASE & DOMAIN MODEL

# GOAL

Lock schema BEFORE features.

---

# BUILD

## Core Tables

```txt id="jlwm2v"
users
schools
drivers
students
vehicles
routes
route_stops
trips
gps_logs
boarding_events
```

---

# CREATE

## Drizzle Schemas

## Create

```txt id="’wini3v"
indexes
relations
migration system
seeders
```

---

# OUTPUT

At the end:

✅ migrations work
✅ schema stable
✅ local DB works
✅ Neon connected

---

# DO NOT BUILD YET

❌ analytics
❌ realtime replay

---

# PHASE 5 — DASHBOARD CORE CRUD

# GOAL

Create operational dashboard foundation.

---

# BUILD FIRST

## School Dashboard

### Layout

```txt id="jlwm4v"
KPI Row
Live Map Placeholder
Alerts Feed
Route Table
```

---

# BUILD

## Student Management

### Pages

```txt id="waswo5v"
Student List
Student Details
Guardian Assignment
Attendance History
```

---

# BUILD

## Driver Management

### Pages

```txt id="jlwm6v"
Driver List
Driver Profile
Vehicle Assignment
```

---

# BUILD

## Route Management

### Pages

```txt id="’wini7v"
Route List
Route Details
Route Editor
Stop Assignment
```

---

# IMPORTANT

At this stage:
NO realtime yet.

Use:

```txt id="-vesm8v"
mock operational data
```

---

# OUTPUT

At the end:

✅ full CRUD operational
✅ route system works
✅ management UX stable

---

# PHASE 6 — MAP SYSTEM & GEOFENCE UI

# GOAL

Add visual transportation intelligence.

---

# BUILD

## Route Map

### Features

```txt id="jlwm9v"
stop markers
route polylines
geofence circles
vehicle markers
```

---

# BUILD

## Geofence Editor

### Features

```txt id="waswo0w"
radius editing
drag positioning
live preview
```

---

# BUILD

## Route Visualization

### Features

```txt id="’wini1w"
timeline
route order
distance estimation
```

---

# OUTPUT

At the end:

✅ operational maps work
✅ route visualization stable

---

# PHASE 7 — REALTIME GPS SYSTEM

# GOAL

Bring platform to life.

---

# BUILD

## Mobile GPS Pipeline

### Features

```txt id="
```


continued…

foreground tracking
background tracking
GPS batching
offline queue
battery optimization

````

---

# BUILD

## Backend Realtime Gateway

### Features

```txt id="jlwm3w"
websocket ingestion
vehicle sessions
GPS event processing
broadcast channels
````

---

# BUILD

## Live Fleet Dashboard

### Features

```txt id="
```


continued…

4w"
live vehicle movement
driver online state
GPS freshness
signal health
stale connection detection

````

---

# REQUIRED UI

## Fleet Dashboard

### Layout

```txt id="’wini5w"
Live Fleet Map
Vehicle Sidebar
Alerts Feed
Trip Timeline
````

---

# OUTPUT

At the end:

✅ buses move realtime
✅ websocket stable
✅ GPS streaming works
✅ reconnect logic works

---

# PHASE 8 — STATE MACHINE ENGINE

# GOAL

Implement the core automation intelligence.

This is the MOST IMPORTANT engineering phase.

---

# BUILD

## Trip State Machine

### States

```txt id="’wini6w"
Approaching
Arrived
Boarding
Completed
Skipped
```

---

# IMPLEMENT

## Logic

### Approaching

```txt id="’wina7w"
distance <= 300m
```

---

### Arrived

```txt id="’wini8w"
speed < 2km/h
inside geofence
```

---

### Boarding

```txt id="’wini9w"
exit geofence
speed > 10km/h
```

---

# BUILD

## Reliability Features

### Include

```txt id="0xwlrw"
GPS smoothing
signal debounce
false positive prevention
retry handling
offline sync
```

---

# BUILD

## Event Queue

### Features

```txt id="1njlwm"
trip events
boarding events
notification triggers
realtime updates
```

---

# OUTPUT

At the end:

✅ automatic boarding works
✅ geofence automation stable
✅ trip lifecycle complete

---

# PHASE 9 — DRIVER EXPERIENCE REFINEMENT

# GOAL

Turn mobile app into operational field software.

---

# BUILD

## Live Trip Screen

### Must Show

```txt id="2njlwm"
live map
next stop
boarding progress
sync health
trip progress
```

---

# BUILD

## Driver Safety UX

### Include

```txt id="3njlwm"
large buttons
minimal taps
high contrast
offline indicators
```

---

# BUILD

## Trip Summary

### Include

```txt id="4njlwm"
completed stops
skipped stops
boarding totals
GPS quality
trip duration
```

---

# OUTPUT

At the end:

✅ driver app production-grade
✅ low interaction workflow stable
✅ offline UX reliable

---

# PHASE 10 — NOTIFICATION SYSTEM

# GOAL

Connect operations to students/parents/staff.

---

# BUILD

## LINE Notify Integration

### Events

```txt id="5njlwm"
Bus Approaching
Trip Started
Boarding Completed
Trip Completed
Delay Alert
```

---

# BUILD

## Notification Center

### Features

```txt id="6njlwm"
delivery logs
retry queue
notification history
manual broadcast
```

---

# BUILD

## Alert Timeline

### Include

```txt id="7njlwm"
timestamp
delivery state
trip relation
recipient status
```

---

# OUTPUT

At the end:

✅ alerts work reliably
✅ delivery tracking works
✅ retry system stable

---

# PHASE 11 — ANALYTICS & REPORTING

# GOAL

Transform raw trip data into operational intelligence.

---

# BUILD

## Analytics Dashboard

### KPI

```txt id="8njlwm"
attendance rate
route efficiency
delay percentage
boarding success
driver reliability
```

---

# BUILD

## Heatmaps

### Include

```txt id="9njlwm"
high delay zones
frequent skips
route inefficiency
```

---

# BUILD

## Historical Replay

### Features

```txt id="0pjlwm"
trip playback
timeline scrubbing
vehicle replay
boarding replay
```

---

# BUILD

## Reports

### Export

```txt id="1p’wini"
CSV
PDF
Monthly Reports
```

---

# OUTPUT

At the end:

✅ analytics production-ready
✅ replay system works
✅ reporting stable

---

# PHASE 12 — SYSTEM HARDENING

# GOAL

Make the system production-safe.

---

# IMPLEMENT

## Frontend Optimization

### Include

```txt id="2p’wini"
virtualized tables
lazy maps
suspense boundaries
code splitting
```

---

# IMPLEMENT

## Backend Optimization

### Include

```txt id="3p’wini"
batched writes
debounced broadcasts
background jobs
queue processing
```

---

# IMPLEMENT

## Mobile Optimization

### Include

```txt id="4p’wini"
GPS throttling
battery optimization
background efficiency
```

---

# BUILD

## Error Recovery

### Include

```txt id="5p’wini"
offline queue recovery
reconnect handling
duplicate event prevention
```

---

# OUTPUT

At the end:

✅ performance stable
✅ battery optimized
✅ reconnect reliable

---

# PHASE 13 — TESTING & QA

# GOAL

Prevent operational failures.

---

# IMPLEMENT

## Frontend Tests

```txt id="6p’wini"
Vitest
Playwright
```

---

# IMPLEMENT

## Backend Tests

```txt id="7p’wini"
FSM tests
API tests
websocket tests
queue tests
```

---

# IMPLEMENT

## Mobile Tests

```txt id="8p’wini"
GPS simulation
offline mode
background tracking
```

---

# CRITICAL TEST CASES

```txt id="9p’wini"
GPS jitter
signal loss
route reassignment
stale websocket
duplicate boarding
offline recovery
```

---

# OUTPUT

At the end:

✅ core flows tested
✅ GPS edge cases covered
✅ realtime stability verified

---

# PHASE 14 — DEPLOYMENT & OBSERVABILITY

# GOAL

Deploy production infrastructure.

---

# DEPLOY

## Web

```txt id="0q’wini"
Vercel
```

---

# DEPLOY

## Backend

```txt id="1q’wini"
Railway
Fly.io
```

---

# DEPLOY

## Database

```txt id="2q’wini"
Neon PostgreSQL
```

---

# ADD

## Monitoring

```txt id="3q’wini"
Sentry
PostHog
Uptime Monitoring
Websocket Monitoring
```

---

# BUILD

## CI/CD

### Pipelines

```txt id="4q’wini"
lint
typecheck
test
build
deploy
```

---

# OUTPUT

At the end:

✅ production deployment stable
✅ monitoring active
✅ CI/CD operational

---

# PHASE 15 — FINAL POLISH

# GOAL

Make the product feel like a real startup platform.

---

# ADD

## Premium UX

### Include

```txt id="5q’wini"
skeleton loaders
realtime pulses
command palette
keyboard shortcuts
micro interactions
```

---

# POLISH

## Dashboard

### Improve

```txt id="6q’wini"
spacing
visual hierarchy
operational readability
empty states
loading states
```

---

# POLISH

## Mobile

### Improve

```txt id="7q’wini"
gesture interactions
transition smoothness
battery messaging
offline clarity
```

---

# FINAL PRODUCT FEEL

The platform MUST feel like:

```txt id="8q’wini"
Uber Fleet + Linear + Modern School Operations SaaS
```

NOT:

```txt id="9q’wini"
student CRUD admin dashboard
```

---

# FINAL AI AGENT RULES

Before every new phase:

1. Read existing architecture
2. Reuse shared components
3. Reuse design tokens
4. Reuse layouts
5. Never redesign dashboard structure
6. Never duplicate business logic
7. Never invent new spacing systems
8. Never introduce random colors
9. Maintain operational clarity
10. Prioritize realtime reliability over visual gimmicks

---

# MOST IMPORTANT BUILD ORDER

```txt id="0r’wini"
Foundation
→ Design System
→ Landing Page
→ Auth
→ Database
→ CRUD
→ Maps
→ Realtime
→ State Machine
→ Notifications
→ Analytics
→ Optimization
→ Testing
→ Deployment
→ Polish
```

