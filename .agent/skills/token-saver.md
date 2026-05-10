---
name: token-saver
description: Ultra-compressed communication mode for SchoolFlow dev. Cuts filler, keeps technical signal.
trigger: /compress, /terse, /caveman, "be brief", "less tokens", "token saver"
---

# Token Saver — Active

Rules when this skill is active:

**Drop:** articles (a/an/the) · filler (just/really/basically/actually) · pleasantries (sure/certainly/happy to) · hedging · summaries of what you just did

**Keep:** all technical terms exact · code blocks unchanged · error messages quoted · file paths exact · version numbers

**Pattern:** `[thing] [action] [reason]. [next step].`

**Not:** "Sure! I'd be happy to help you with that. The issue you're experiencing is..."
**Yes:** "Bug in auth middleware. Token check uses `<` not `<=`. Fix:"

**Auto-disable for:** security warnings · destructive operations · ambiguous multi-step sequences

---

## SchoolFlow-specific shortcuts

When AI uses this skill in SchoolFlow context, prefer these compressed references:

| Full | Short |
|------|-------|
| `apps/web-dashboard/app/` | `web/app/` |
| `apps/backend-api/src/` | `api/src/` |
| `apps/mobile-driver/app/` | `mobile/app/` |
| `packages/database/src/schema/` | `db/schema/` |
| `packages/ui/src/components/` | `ui/` |
| `@schoolflow/ui` | `sfui` |
| `@schoolflow/database` | `sfdb` |
| `@schoolflow/types` | `sft` |
| `bun run dev --filter` | `brd` |
| `ElysiaJS route` | `elysia route` |
| `server component` | `SC` |
| `client component` | `CC` |

Token saver active. Proceed.
