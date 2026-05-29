# KPI Scorecard — ClearCall

Review weekly. Targets for **first 90 days post-launch**.

---

## North star

| Metric | Definition | 90-day target |
|--------|------------|---------------|
| **Outcome completion rate** | % of decisions past `reviewAt` with `outcomeRecordedAt` within 7 days | ≥25% |

---

## Acquisition

| KPI | Definition | Target |
|-----|------------|--------|
| Weekly signups | `signup_completed` | 15/wk by week 8 |
| Signup → activation (24h) | First `decision_created` within 24h of signup | ≥35% |
| Pricing page CTR | `pricing_viewed` / unique visitors | Track baseline |

---

## Activation

| KPI | Definition | Target |
|-----|------------|--------|
| Activated users | ≥1 decision ever | 40% of all signups |
| Decisions per activated user (30d) | Avg count | ≥2.5 |
| Framework mix | % ICE + PROS_CONS vs FREEFORM | ≥50% structured |

---

## Engagement & retention

| KPI | Definition | Target |
|-----|------------|--------|
| WAU / MAU | Weekly active / monthly active | ≥0.4 |
| Dashboard return | 2+ `dashboard_viewed` in 14d | 30% activated |
| Reviews due cleared | Outcomes / due decisions | ≥25% |
| D30 retention | % activated still active day 30 | ≥20% |

---

## Monetization

| KPI | Definition | Target |
|-----|------------|--------|
| Free limit hits | Users at 10 active decisions | Track |
| Pro conversion | Paid / limit-hit or pricing visitors | 5% (once Stripe live) |
| MRR | Pro subs × $19 | $500 by day 90 |
| Churn (monthly) | Pro cancels | &lt;8% early |

---

## Product quality

| KPI | Definition | Target |
|-----|------------|--------|
| P0 bugs open | Count | 0 at launch |
| Build pass rate | CI green | 100% |
| Support tickets / WAU | Inbox load | &lt;0.1 |

---

## Scorecard template (weekly)

| Week | Signups | Activated | Outcomes | NSM % | MRR | Notes |
|------|---------|-----------|----------|-------|-----|-------|
| W1 | | | | | | |
| W2 | | | | | | |

---

## Data sources

| KPI | Source |
|-----|--------|
| Events | PostHog (future) / server logs |
| MRR | Stripe |
| Qualitative | User interviews |

---

## Related

`ANALYTICS_PLAN.md`, `VALIDATION_PLAN.md`, `REVENUE_MODEL.md`
