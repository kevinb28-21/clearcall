# Revenue Model — ClearCall

---

## Revenue streams

| Stream | MVP | 12-month |
|--------|-----|------------|
| **Pro subscription** | Planned | Primary |
| **Team seats** | — | Secondary (V2) |
| **Services/workshops** | — | Opportunistic |

---

## Pricing architecture

### Free
- $0
- 10 active decisions (to enforce)
- ICE, pros/cons, reversibility, freeform
- Default 14-day review
- List/browse decisions

### Pro — $19/month (or $190/year)
- Unlimited active decisions
- Custom `reviewInDays` per decision (already in schema)
- Export + analytics (V1.1)
- Email review reminders (V1.1)
- Priority support (email)

### Team (V2) — target $12/seat/mo on Pro base
- Shared workspace
- Comment threads
- Admin visibility

---

## Conversion model (assumptions)

| Metric | Value |
|--------|-------|
| Monthly signups (steady state) | 150 |
| Activation rate | 40% |
| Free → Pro conversion (of activated) | 8% |
| Monthly churn (Pro) | 5% |
| ARPU Pro | $19 |

**Steady-state MRR math (illustrative):**  
150 × 0.4 × 0.08 × $19 ≈ **$91 MRR** at month 6 without growth — shows need for volume or higher conversion.

**Target:** 500 MAU, 10% Pro of activated → ~$380 MRR; scale content + PH spikes.

---

## Expansion revenue

- Annual plan: 2 months free → improves cash flow
- Team seats: 3+ founders at same startup
- Accelerator bulk licenses (future): $500/cohort

---

## Cost structure

| Cost | Monthly (early) |
|------|-----------------|
| Vercel | $0–20 |
| Postgres (Neon) | $0–25 |
| Email (Resend) | $0–20 |
| Analytics | $0–50 |
| **Total infra** | **&lt;$100** |

Gross margin target: **&gt;85%** at scale.

---

## Revenue risks

1. **Low conversion** — Free sufficient for most solo founders  
2. **Churn after first regret logged** — User “graduates”  
3. **Stripe delay** — Manual Pro extends zero revenue window  
4. **Team delay** — Larger startups bounce to Notion

**Mitigations:** Enforce limit, email reminders (habit), team V2 for expansion.

---

## Related

`BUSINESS_MODEL.md`, `KPI_SCORECARD.md`, `SALES_STRATEGY.md`
