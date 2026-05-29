# Operations Runbook — ClearCall

---

## Environments

| Env | URL | Database |
|-----|-----|----------|
| Local | http://localhost:3000 | SQLite (`file:./dev.db`) |
| Staging | TBD `*.vercel.app` | Postgres (recommended) |
| Production | TBD custom domain | Postgres |

---

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | Prisma connection string |
| `AUTH_SECRET` | Yes (prod) | NextAuth secret (`openssl rand -base64 32`) |
| `NODE_ENV` | Auto | `production` on Vercel |
| `ANALYTICS_KEY` | No | Future PostHog/Plausible |
| `STRIPE_SECRET_KEY` | No | Not wired MVP |
| `STRIPE_WEBHOOK_SECRET` | No | Not wired MVP |
| `RESEND_API_KEY` | No | Not wired MVP |

**Example `.env` (local):**
```env
DATABASE_URL="file:./dev.db"
AUTH_SECRET="dev-only-change-in-production"
```

Never commit `.env` to git.

---

## Local development

```bash
npm install
cp .env.example .env   # if example exists; else create .env manually
npx prisma db push
npm run db:seed        # optional demo data
npm run dev
```

Open http://localhost:3000

---

## Database operations

### Dev (SQLite)

```bash
npx prisma db push          # sync schema without migration files
npx prisma generate         # regenerate client
npm run db:seed             # demo user + decisions
npx prisma studio           # GUI browser
```

### Prod (PostgreSQL) — target workflow

1. Set `provider = "postgresql"` in `schema.prisma`
2. `DATABASE_URL` with `?sslmode=require` (provider-specific)
3. `npx prisma migrate deploy` in CI/CD
4. Never run `db push` against production

### Backup

- **SQLite:** copy `dev.db` file
- **Postgres:** provider automated backups (Neon/Supabase/RDS) daily

### Restore

- Restore snapshot → verify `prisma migrate deploy` status

---

## Deploy (Vercel)

1. Connect GitHub repo
2. Framework preset: Next.js
3. Set env vars in project settings
4. Build command: `npm run build` (default)
5. Install: runs `postinstall` → `prisma generate`
6. **Add build step** if using migrations: `prisma migrate deploy && next build`

### Post-deploy smoke

- [ ] `/` 200
- [ ] Signup + login
- [ ] Create decision
- [ ] Check Vercel function logs for Prisma errors

---

## Monitoring

| Signal | Tool (recommended) |
|--------|-------------------|
| Uptime | Vercel analytics / Better Stack |
| Errors | Sentry (add V1.1) |
| Logs | Vercel log drain |
| DB health | Provider dashboard connection count |

**Alerts:** 5xx rate &gt; 1% for 5 min → page founder.

---

## Incident response

1. Check Vercel deployment status
2. Check database connectivity (`DATABASE_URL`)
3. Roll back deployment in Vercel if recent release
4. Communicate status on status page (future)

---

## Security ops

- Rotate `AUTH_SECRET` if leaked (invalidates all sessions)
- Rotate DB credentials quarterly
- Dependency audit: `npm audit` monthly

---

## Related

`MISSING_ITEMS.md`, `TECHNICAL_ARCHITECTURE.md`, `LAUNCH_CHECKLIST.md`
