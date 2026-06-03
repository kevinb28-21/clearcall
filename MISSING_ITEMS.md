# Missing Items — ClearCall (Honest)

Items **not implemented** or **not wired** in the current codebase. Do not market these as live until resolved.

---

## Payments

| Item | Status | Notes |
|------|--------|-------|
| **Stripe Checkout** | ❌ Not wired | Pricing page CTAs go to `/signup` only |
| **Stripe webhooks** | ❌ | No subscription lifecycle |
| **`user.plan = pro` automation** | ❌ | Field exists; only default `free` set |
| **Pro trial (`?plan=pro`)** | ❌ | Query param ignored server-side |
| **Customer portal / cancel** | ❌ | |

**Workaround:** Manual Pro upgrade in DB for design partners.

---

## Email

| Item | Status | Notes |
|------|--------|-------|
| **Review reminder emails** | ❌ | No Resend/Postmark/SendGrid integration |
| **Signup verification email** | ❌ | Credentials only; no verify flow |
| **Password reset** | ❌ | Not implemented |
| **Weekly digest** | ❌ | Planned V1.1 |

Users must self-serve via dashboard “Needs your review” card.

---

## Product limits & Pro features

| Item | Status | Notes |
|------|--------|-------|
| **10 active decision free cap** | ✅ Enforced | `createDecisionAction` blocks free users at 10 active decisions |
| **Custom review schedules (Pro)** | ⚠️ Partial | `reviewInDays` available to all users |
| **Export + analytics (Pro)** | ❌ | Listed on pricing only |
| **Decision search** | ✅ | Server-side search on `/decisions` (title, context, tags) |
| **Team sharing** | ❌ V2 | Explicitly marked V2 on pricing |

---

## Infrastructure

| Item | Status | Notes |
|------|--------|-------|
| **PostgreSQL production** | ❌ | `schema.prisma` uses `provider = "sqlite"` |
| **Prisma migrations** | ⚠️ | No `prisma/migrations/`; use `db push` in dev |
| **CI pipeline** | ✅ | `.github/workflows/ci.yml` runs typecheck, test, lint, build |
| **Sentry / error tracking** | ❌ | |
| **Production analytics** | ❌ | `track()` logs to console in dev only |

---

## Auth & security

| Item | Status |
|------|--------|
| OAuth (Google/GitHub) | ❌ |
| Email verification | ❌ |
| Password reset | ❌ |
| Rate limiting on auth | ⚠️ Basic | In-memory limiter on login/signup; use Redis store before horizontal scale |

---

## Team / collaboration (V2)

| Item | Status |
|------|--------|
| Workspaces | ❌ |
| Shared decisions | ❌ |
| Comments | ❌ |
| Invites | ❌ |

---

## Legal / compliance

| Item | Status |
|------|--------|
| Privacy policy page | ❌ |
| Terms of service | ❌ |
| GDPR export/delete flow | ❌ |

---

## Testing

| Item | Status |
|------|--------|
| E2E (Playwright) | ❌ |
| Auth integration tests | ❌ |

---

## Minor gaps

- `decision_reviewed` analytics event defined but not consistently fired
- `pricing_viewed` not called from pricing page yet
- `metadata` JSON field on Decision unused in UI
- DRAFT status unused in create flow

---

## Priority order to close

1. PostgreSQL + production deploy  
2. Enforce free tier limit  
3. Stripe Pro  
4. Review reminder email  
5. OAuth + password reset  
6. Team V2  

See `IMPLEMENTATION_PLAN.md` and `LAUNCH_CHECKLIST.md`.
