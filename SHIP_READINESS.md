# Ship Readiness — ClearCall

Gate checklist before public launch. **Current verdict: NOT READY** (billing, email, prod DB, QA sign-off pending).

---

## Readiness matrix

| Category | Ready? | Blocker |
|----------|--------|---------|
| Core product loop | ✅ Yes | — |
| Auth security (basic) | ✅ Yes | bcrypt, JWT, user scoping |
| Marketing site | ✅ Yes | — |
| Production database | ❌ No | SQLite only in schema |
| Payments | ❌ No | Stripe not wired |
| Email notifications | ❌ No | — |
| Free tier enforcement | ❌ No | Marketing claims 10 limit |
| Analytics (prod) | ❌ No | Console stub only |
| Legal pages | ❌ No | Privacy/terms |
| Automated E2E | ❌ No | Unit tests only |
| Manual QA complete | ⏳ Pending | `TESTING_QA.md` |
| Ops runbook | ✅ Documented | `OPERATIONS_RUNBOOK.md` |

---

## Can ship as "private beta"?

**Yes**, if:

- [ ] Deployed to staging with Postgres
- [ ] `AUTH_SECRET` and `DATABASE_URL` secured
- [ ] Manual QA passed
- [ ] Homepage/pricing honest about missing Stripe (`MISSING_ITEMS.md` footer already on pricing)
- [ ] Founder handles support manually

---

## Can ship as "public launch + paid Pro"?

**No**, until:

- [ ] Stripe checkout + webhook updates `plan`
- [ ] Free tier limit enforced
- [ ] Privacy policy live
- [ ] Review reminder email OR clear expectation setting (dashboard-only)

---

## Pre-flight commands

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

All must pass.

---

## Sign-off

| Check | Owner | Date | Pass |
|-------|-------|------|------|
| Engineering build | | | ☐ |
| Manual QA | | | ☐ |
| Security review (basic) | | | ☐ |
| Copy accuracy vs product | | | ☐ |
| Founder launch approval | | | ☐ |

---

## Post-ship monitoring (first 48h)

- Vercel error rate
- Signup count
- First decision created rate
- Support inbox
- Database connection errors

---

## Related

`LAUNCH_CHECKLIST.md`, `FINAL_STATUS.md`, `MISSING_ITEMS.md`
