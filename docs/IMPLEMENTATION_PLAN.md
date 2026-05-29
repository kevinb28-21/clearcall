# Implementation Plan — ClearCall

Build order and milestones. Reflects current repo state (MVP largely built).

---

## Phase 0 — Foundation ✅

| # | Task | Status |
|---|------|--------|
| 0.1 | Next.js 16 App Router scaffold | Done |
| 0.2 | Tailwind + UI primitives (Button, Card, Input, Badge) | Done |
| 0.3 | Prisma schema + SQLite | Done |
| 0.4 | NextAuth credentials + middleware | Done |
| 0.5 | Env: `DATABASE_URL`, `AUTH_SECRET` | Done |

---

## Phase 1 — Core loop ✅

| # | Task | Status |
|---|------|--------|
| 1.1 | Signup/login pages + `registerUser` | Done |
| 1.2 | `createDecisionAction` + Zod schemas | Done |
| 1.3 | Decision form (frameworks + options) | Done |
| 1.4 | Decision detail + ICE ranking | Done |
| 1.5 | Outcome form + `recordOutcomeAction` | Done |
| 1.6 | `deriveStatus` / review due logic | Done |
| 1.7 | Dashboard + decisions list | Done |
| 1.8 | Archive action | Done |

---

## Phase 2 — Marketing & polish ✅

| # | Task | Status |
|---|------|--------|
| 2.1 | Homepage (hero + value props) | Done |
| 2.2 | Pricing page (static) | Done |
| 2.3 | App header nav | Done |
| 2.4 | Vitest unit tests | Done |
| 2.5 | Seed script | Done |

---

## Phase 3 — Pre-launch (current)

| # | Task | Owner | Est |
|---|------|-------|-----|
| 3.1 | Manual QA (`TESTING_QA.md`) | Eng | 4h |
| 3.2 | `pricing_viewed` analytics wire | Eng | 30m |
| 3.3 | Enforce free tier 10 active decisions | Eng | 2h |
| 3.4 | PostgreSQL provider + initial migration | Eng | 3h |
| 3.5 | Production deploy Vercel + env | Eng | 2h |
| 3.6 | Privacy policy + terms (minimal) | Founder | 4h |
| 3.7 | PostHog/Plausible integration | Eng | 2h |

---

## Phase 4 — V1.1 (revenue & retention)

| # | Task | Est |
|---|------|-----|
| 4.1 | Stripe Checkout + webhook → `user.plan=pro` | 1w |
| 4.2 | Review reminder emails (Resend/Postmark) | 1w |
| 4.3 | Cron: daily digest of reviews due | 3d |
| 4.4 | Export decisions JSON/CSV (Pro) | 3d |
| 4.5 | Google OAuth provider | 2d |

---

## Phase 5 — V1.2 (discovery)

| # | Task | Est |
|---|------|-----|
| 5.1 | Search + filter (tags, framework, outcome) | 1w |
| 5.2 | Decision templates | 3d |
| 5.3 | Custom default review days per user | 2d |

---

## Phase 6 — V2 (teams)

| # | Task | Est |
|---|------|-----|
| 6.1 | Workspace model + invites | 2w |
| 6.2 | Shared decision visibility | 1w |
| 6.3 | Comments on decisions | 1w |

---

## Milestone definitions

| Milestone | Criteria |
|-----------|----------|
| **MVP code complete** | Phases 0–2 done |
| **Staging** | Phase 3.5 on Vercel preview |
| **Public beta** | 10 external users, QA signed |
| **Paid beta** | Stripe live, 5 Pro customers |
| **GA** | 30-day uptime, support playbook |

---

## Dependency graph

```
Auth → Decisions CRUD → Outcome loop → Dashboard
              ↓
         Marketing pages
              ↓
    Postgres + Deploy → Analytics → Stripe → Email
```

---

## Related

`ROADMAP.md`, `OPERATIONS_RUNBOOK.md`, `SHIP_READINESS.md`
