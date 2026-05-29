# Analytics Plan — ClearCall

---

## Goals

1. Measure **activation** (first decision created).
2. Measure **habit** (outcome recorded within 7 days of review date).
3. Measure **intent to pay** (pricing page → signup).
4. Debug funnel drop-offs pre-PMF.

---

## Provider (MVP → production)

| Phase | Implementation |
|-------|----------------|
| **MVP (current)** | `lib/analytics.ts` — `console.info` in development |
| **V1.1** | PostHog or Plausible via `ANALYTICS_KEY` env |

---

## Event catalog

| Event | Trigger | Properties | Funnel |
|-------|---------|------------|--------|
| `signup_completed` | `registerUser` success | `email` (hash in prod) | Acquisition |
| `decision_created` | `createDecisionAction` success | `framework`, `decisionId` | Activation |
| `dashboard_viewed` | Dashboard page load | — | Engagement |
| `pricing_viewed` | Pricing page load | — | Monetization intent |
| `outcome_recorded` | `recordOutcomeAction` success | `decisionId`, `rating` | Retention / habit |
| `decision_reviewed` | (define) outcome form opened or submitted | `decisionId` | Habit |

**To wire:** Call `track("pricing_viewed")` in `app/pricing/page.tsx` on mount (server or client).

---

## User properties (future)

| Property | Source |
|----------|--------|
| `plan` | `user.plan` |
| `decisions_count` | aggregate |
| `outcomes_count` | aggregate |
| `signup_date` | `user.createdAt` |

---

## Dashboards (when wired)

### Activation funnel
`signup_completed` → `decision_created` (within 24h)

### Review habit
Decisions with `reviewAt` passed → `outcome_recorded` (within 7d)

### Monetization
`pricing_viewed` → `signup_completed` with `?plan=pro`

---

## Privacy

- No decision title/body in analytics payloads.
- Hash emails in production or use internal user id only.
- Document in privacy policy before launch.

---

## Implementation snippet (target)

```ts
// lib/analytics.ts — production branch
if (process.env.POSTHOG_KEY) {
  posthog.capture(event, { distinctId: userId, ...properties });
}
```

---

## Related

`FEATURE_SPEC.md`, `KPI_SCORECARD.md`, `VALIDATION_PLAN.md`
