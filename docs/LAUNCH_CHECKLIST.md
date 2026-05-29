# Launch Checklist — ClearCall

Complete before public launch. Check `[x]` when done.

---

## Product

- [ ] All `ACCEPTANCE_CRITERIA.md` P0/P1 pass
- [ ] `npm test` green
- [ ] `npm run build` green
- [ ] Manual QA (`TESTING_QA.md`) on staging
- [ ] Seed script verified optional
- [ ] Free tier limit enforced OR clearly documented if deferred
- [ ] Error states tested (validation, auth)

---

## Infrastructure

- [ ] Production `DATABASE_URL` (Postgres)
- [ ] `AUTH_SECRET` set (32+ byte random)
- [ ] Vercel production deploy successful
- [ ] Custom domain DNS + SSL
- [ ] Database backups enabled
- [ ] Migration strategy documented (`prisma migrate deploy`)

---

## Legal & trust

- [ ] Privacy policy published
- [ ] Terms of service published
- [ ] Cookie/analytics disclosure if using PostHog
- [ ] Support email visible (footer or `/contact`)

---

## Analytics & monitoring

- [ ] Production analytics wired (PostHog/Plausible)
- [ ] `pricing_viewed` event live
- [ ] Error tracking (Sentry) optional but recommended
- [ ] Uptime check on `/`

---

## Monetization

- [ ] Stripe products created (if shipping billing)
- [ ] Webhook handler tested
- [ ] OR: pricing page states “contact for Pro” + `MISSING_ITEMS.md` accurate

---

## Marketing assets

- [ ] Homepage copy final
- [ ] Pricing page accurate
- [ ] OG image / social preview
- [ ] Product Hunt draft scheduled
- [ ] Launch tweets drafted (`MARKETING_PLAN.md`)
- [ ] Demo Loom recorded
- [ ] 15 beta DMs sent (private beta)

---

## Operations

- [ ] `OPERATIONS_RUNBOOK.md` reviewed
- [ ] Rollback procedure tested
- [ ] Founder on-call for 48h post-launch

---

## Post-launch (D+1)

- [ ] Monitor signups and errors
- [ ] Reply to PH comments within 2h
- [ ] Email activated users without outcome
- [ ] Log learnings in `VALIDATION_PLAN.md` interview notes

---

## Sign-off

| Role | Name | Date |
|------|------|------|
| Founder | | |
| Engineering | | |

See also: `SHIP_READINESS.md`
