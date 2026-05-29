# Technical Architecture — ClearCall

---

## Stack overview

| Layer | Technology | Version (repo) |
|-------|------------|----------------|
| Framework | Next.js (App Router) | 16.2.6 |
| UI | React | 19.2.4 |
| Styling | Tailwind CSS | 4.x |
| Fonts | Geist Sans / Mono | next/font |
| Auth | NextAuth (Auth.js) | 5.0.0-beta.31 |
| ORM | Prisma | 6.19.x |
| DB (dev) | SQLite | via `DATABASE_URL` |
| DB (prod target) | PostgreSQL | migration path documented |
| Validation | Zod | 4.x |
| Forms | react-hook-form + server actions | — |
| Password hashing | bcryptjs | cost 12 |
| Testing | Vitest | 4.x |
| Dates | date-fns | 4.x |

---

## Architecture diagram

```
┌─────────────────────────────────────────────────────────┐
│                     Browser                              │
└─────────────────────────┬───────────────────────────────┘
                          │
          ┌───────────────┼───────────────┐
          ▼               ▼               ▼
    app/page.tsx    app/dashboard    app/decisions/*
    (RSC)           (RSC + auth)     (RSC + auth)
          │               │               │
          └───────────────┼───────────────┘
                          │
          ┌───────────────┴───────────────┐
          ▼                               ▼
   lib/actions.ts (server)          lib/auth.ts
   Zod validate → Prisma            NextAuth JWT
          │                               │
          └───────────────┬───────────────┘
                          ▼
                   lib/prisma.ts → SQLite/Postgres
```

---

## App Router structure

```
app/
  layout.tsx          # Root layout + AppHeader
  page.tsx            # Marketing home
  globals.css         # Tailwind + brand tokens
  login/page.tsx
  signup/page.tsx
  pricing/page.tsx
  dashboard/page.tsx
  decisions/
    page.tsx
    new/page.tsx
    [id]/page.tsx
  api/auth/[...nextauth]/route.ts
components/
  layout/app-header.tsx
  decisions/*.tsx
  ui/*.tsx
lib/
  auth.ts
  actions.ts
  prisma.ts
  decisions.ts
  validations.ts
  analytics.ts
  utils.ts
middleware.ts         # Auth gate for /dashboard, /decisions
prisma/schema.prisma
```

---

## Rendering strategy

| Page | Pattern |
|------|---------|
| Marketing | Static RSC |
| Dashboard, lists, detail | Async RSC + `auth()` + Prisma |
| Forms | Client components calling server actions |
| Auth API | Route handlers (`handlers` export) |

---

## Auth design

- **Strategy:** JWT sessions (not DB sessions for active session storage)
- **Provider:** Credentials only (email/password)
- **User id in session:** via JWT callback → `session.user.id`
- **Plan in session:** `session.user.plan` from token
- **Prisma models:** `User`, `Account`, `Session`, `VerificationToken` (NextAuth adapter-ready; credentials path uses JWT)

**Env:** `AUTH_SECRET` required in production.

---

## Data access

- Single `PrismaClient` singleton (`lib/prisma.ts`) with dev hot-reload guard
- All queries scoped by `userId` from session for decisions
- No public API for decisions (server actions only)

---

## Server actions

All mutations in `lib/actions.ts` with `"use server"`:

| Action | Purpose |
|--------|---------|
| `registerUser` | Signup |
| `createDecisionAction` | Create decision + options |
| `recordOutcomeAction` | Complete review |
| `archiveDecisionAction` | Archive |

Pattern: `auth()` → validate Zod → Prisma → `track()` → `redirect()`

---

## Domain logic

`lib/decisions.ts`:

- `computeReviewDate(days)` — `addDays(now, days)`
- `isReviewDue(decision)` — past `reviewAt`, no outcome
- `deriveStatus(decision)` — COMPLETED / REVIEW_DUE / stored status
- `rankIceOptions(options)` — sort by ICE product

`lib/utils.ts`:

- `iceScore(i, c, e)` — product or null
- `parseTags(raw)` — lowercase comma tags

---

## Security notes

- Passwords: bcrypt cost 12, never store plaintext
- CSRF: Next.js server actions + Auth.js defaults
- IDOR: `userId` filter on all decision mutations
- `trustHost: true` on Auth — required behind proxies (Vercel)

---

## Dev vs production

| Concern | Dev | Prod |
|---------|-----|------|
| Database | SQLite file | PostgreSQL (target) |
| Analytics | console | PostHog/Plausible |
| Auth secret | `.env` local | Vercel env |
| Prisma log | error, warn | error only |

---

## Build & deploy target

- **Host:** Vercel (recommended for Next.js 16)
- **Build:** `npm run build`
- **Migrations:** `prisma migrate deploy` when migrations exist (currently `db push` for dev)

---

## Related

`DATABASE_SCHEMA.md`, `API_SPEC.md`, `OPERATIONS_RUNBOOK.md`, `IMPLEMENTATION_PLAN.md`
