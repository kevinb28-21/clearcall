# ClearCall

**The Decisions function of the Company Brain** — a decision journal for founders and operators. Log high-stakes decisions with ICE scoring, pros/cons, or freeform notes; schedule outcome reviews; record what actually happened so judgment compounds instead of mistakes repeating.

ClearCall runs fully standalone, but when connected to the Company Brain it gains two cross-brain capabilities:

- **Research a decision** — pulls web research + synthesis from the Brain's research layer to pressure-test a call before you commit.
- **Outcomes feed learning** — recorded outcomes post to the Brain's learning evidence log, so the platform compounds across functions.

Both are **opt-in and graceful**: set `BRAIN_API_BASE` to enable them; leave it unset and ClearCall behaves exactly as before. See [`docs/MARKET_RESEARCH_AND_INTEGRATION.md`](docs/MARKET_RESEARCH_AND_INTEGRATION.md) for architecture and market rationale.

---

## Features (MVP)

- Email/password authentication (NextAuth)
- Decision logging with frameworks: **ICE**, **Pros/Cons**, **Reversibility**, **Freeform**
- Scheduled outcome reviews (default 14 days, configurable 1–365)
- Dashboard with reviews-due highlights and stats
- Decision list, detail, and archive
- Marketing homepage and pricing page

See [`MISSING_ITEMS.md`](MISSING_ITEMS.md) for what is **not** wired yet (Stripe, email, team sharing, Postgres in schema).

---

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [Prisma 6](https://www.prisma.io/) + SQLite (local dev)
- [NextAuth v5](https://authjs.dev/) (credentials)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Vitest](https://vitest.dev/)

---

## Prerequisites

- **Node.js** 20+
- **npm** 10+

---

## Setup

### 1. Clone and install

```bash
git clone <your-repo-url> clearcall
cd clearcall
npm install
```

### 2. Environment variables

Create `.env` in the project root:

```env
DATABASE_URL="file:./dev.db"
AUTH_SECRET="replace-with-openssl-rand-base64-32"
```

Generate a secret:

```bash
openssl rand -base64 32
```

### 3. Database

```bash
npx prisma db push
npx prisma generate
```

Optional demo data:

```bash
npm run db:seed
```

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm test` | Run Vitest unit tests |
| `npm run test:watch` | Vitest watch mode |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm run db:push` | Sync Prisma schema to DB |
| `npm run db:migrate` | Create dev migration |
| `npm run db:seed` | Seed demo user + decisions |

---

## Project structure

```
app/                 # Pages and routes
components/          # React components
lib/                 # Auth, actions, domain logic, Prisma client
prisma/schema.prisma # Data model
docs/                # Product, technical, and GTM documentation
tests/               # Unit tests
```

---

## Authentication

- **Sign up:** `/signup` → creates user with bcrypt password hash
- **Log in:** `/login` → NextAuth credentials session (JWT)
- **Protected routes:** `/dashboard`, `/decisions/*` (see `middleware.ts`)

---

## Production deployment

1. Provision **PostgreSQL** (Neon, Supabase, RDS, etc.)
2. Set `provider = "postgresql"` in `prisma/schema.prisma` and run migrations
3. Deploy to **Vercel** (or similar) with env vars:
   - `DATABASE_URL`
   - `AUTH_SECRET`
4. Run `prisma migrate deploy` in build pipeline

Full runbook: [`docs/OPERATIONS_RUNBOOK.md`](docs/OPERATIONS_RUNBOOK.md)

---

## Documentation

| Doc | Purpose |
|-----|---------|
| [`docs/PRODUCT_PRD.md`](docs/PRODUCT_PRD.md) | Product requirements |
| [`docs/FEATURE_SPEC.md`](docs/FEATURE_SPEC.md) | Features, routes, IA |
| [`docs/TECHNICAL_ARCHITECTURE.md`](docs/TECHNICAL_ARCHITECTURE.md) | System design |
| [`docs/DATABASE_SCHEMA.md`](docs/DATABASE_SCHEMA.md) | Data model |
| [`docs/API_SPEC.md`](docs/API_SPEC.md) | Server actions & auth |
| [`FINAL_STATUS.md`](FINAL_STATUS.md) | Build status |
| [`SHIP_READINESS.md`](SHIP_READINESS.md) | Launch gates |
| [`AGENTS.md`](AGENTS.md) | AI/agent conventions |

---

## Testing

```bash
npm test
```

Manual QA checklist: [`docs/TESTING_QA.md`](docs/TESTING_QA.md)

---

## License

Private — all rights reserved unless otherwise specified.
