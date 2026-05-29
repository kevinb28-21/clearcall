# MVP Scope — ClearCall

Tight boundary for v0.1.0. Anything not listed under **In scope** is **out of scope** until the next milestone.

---

## Goal

Ship a credible **solo-founder decision journal** with auth, structured logging, scheduled reviews, and a dashboard—good enough to dogfood and collect paying beta users manually.

---

## In scope

### Auth & account
- [x] Sign up (name, email, password) with bcrypt hash
- [x] Login / logout (NextAuth JWT + credentials)
- [x] Protected routes: `/dashboard`, `/decisions/*`
- [x] `User.plan` field (`free` default) — no enforcement logic yet

### Decision logging
- [x] Frameworks: `ICE`, `PROS_CONS`, `REVERSIBILITY`, `FREEFORM`
- [x] Fields: title, context, chosen option, rationale, confidence (1–10), stakes, tags
- [x] ICE options: impact, confidence, ease → ranked score
- [x] Pros/cons per option
- [x] Up to 8 options per decision
- [x] Review schedule: `reviewInDays` (1–365, default 14)

### Outcome reviews
- [x] Derived status: `REVIEW_DUE` when `reviewAt` passed and no outcome
- [x] Outcome ratings: `GREAT`, `OK`, `REGRET`, `TOO_EARLY`
- [x] Outcome notes (min 5 chars)
- [x] Status → `COMPLETED` on outcome record

### Navigation & UI
- [x] Marketing homepage (`/`)
- [x] Pricing page (`/pricing`) — static tiers
- [x] Dashboard (`/dashboard`)
- [x] Decisions list (`/decisions`)
- [x] New decision (`/decisions/new`)
- [x] Decision detail (`/decisions/[id]`)
- [x] Archive decision action

### Data & infra
- [x] Prisma schema + SQLite (`DATABASE_URL`)
- [x] Server actions for mutations
- [x] Zod validation on boundaries
- [x] Vitest unit tests (ICE, status, schema)

### Analytics (stub)
- [x] `track()` events logged in development

---

## Out of scope (MVP)

| Item | Target |
|------|--------|
| Stripe / billing checkout | V1.1 |
| Email (review reminders, transactional) | V1.1 |
| Enforce free tier 10-decision limit | V1.1 |
| Team sharing / multi-user workspaces | V2 |
| OAuth (Google, GitHub) | V1.1 |
| Full-text search UI | V1.2 |
| Filters (by tag, framework, outcome) | V1.2 |
| Export (CSV/JSON) | Pro V1.1 |
| Custom review schedules UI (beyond form field) | Pro V1.1 |
| Mobile native app | Not planned 12mo |
| AI decision suggestions | Not planned MVP |
| PostgreSQL in production | Pre-launch ops |
| Cron job for review emails | V1.1 |
| Admin panel | V2 |
| Public shared decision links | V2 |

---

## Quality bar for “MVP done”

- [ ] `npm run build` passes
- [ ] `npm test` passes
- [ ] Manual QA checklist in `TESTING_QA.md` complete
- [ ] `SHIP_READINESS.md` signed off
- [ ] Deployed to staging with env docs

---

## Deferred acceptance (documented, not built)

- Pro trial signup query param (`?plan=pro`) — UI only
- “Decision search” on pricing — not implemented
- “Custom review schedules” on Pro — uses same `reviewInDays` field for all users
