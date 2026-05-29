# ClearCall — Agent Guide

Decision journal for founders: log high-stakes calls, apply frameworks (ICE, pros/cons, reversibility, freeform), schedule outcome reviews, record results.

---

## Stack

| Layer | Tech |
|-------|------|
| Framework | **Next.js 16** (App Router) — read `node_modules/next/dist/docs/` before changing routing/APIs |
| UI | React 19, Tailwind 4, Geist fonts |
| Auth | **NextAuth v5** (credentials, JWT sessions) |
| DB | **Prisma 6** + SQLite (dev); Postgres for production |
| Validation | Zod 4 |
| Tests | Vitest |

---

## Project layout

```
app/              # Routes (RSC + pages)
components/       # UI + decision forms
lib/
  actions.ts      # Server actions (mutations)
  auth.ts         # NextAuth config
  decisions.ts    # Domain helpers (review due, ICE rank)
  validations.ts  # Zod schemas
  analytics.ts    # Event stub
prisma/schema.prisma
middleware.ts     # Protects /dashboard, /decisions
docs/             # Product & technical documentation
```

---

## Conventions

- **Mutations:** Server actions in `lib/actions.ts` only — no public REST API for decisions
- **Auth:** Always `auth()` then scope Prisma queries with `session.user.id`
- **Validation:** Zod `safeParse` at action boundaries (`lib/validations.ts`)
- **Redirects:** Actions use `redirect()` on success; return `{ error }` for validation failures
- **Styling:** Emerald (`#059669`) + slate palette — see `docs/BRAND_GUIDE.md`
- **Analytics:** `track()` from `lib/analytics.ts` for key events

---

## Key domain rules

- `reviewAt` = now + `reviewInDays` (default 14)
- `REVIEW_DUE` when `reviewAt` passed and no `outcomeRecordedAt` (`deriveStatus`)
- ICE score = `impact × confidence × ease` (`lib/utils.ts`)
- Tags stored comma-separated, lowercase (`parseTags`)
- Archive → `status: ARCHIVED` (excluded from default lists)

---

## Commands

```bash
npm run dev          # localhost:3000
npm run build
npm test
npm run typecheck
npx prisma db push   # sync schema (dev)
npm run db:seed      # demo data
```

---

## Env

```env
DATABASE_URL="file:./dev.db"
AUTH_SECRET="..."    # required in production
```

---

## Do not

- Commit `.env` or secrets
- Add REST endpoints for decisions without updating `docs/API_SPEC.md`
- Claim Stripe/email/team features work — see `MISSING_ITEMS.md`
- Use deprecated Next.js patterns without checking v16 docs

---

## Documentation

Full PRD, architecture, GTM: **`docs/`**  
Ship status: `FINAL_STATUS.md`, `SHIP_READINESS.md`, `MISSING_ITEMS.md`

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
