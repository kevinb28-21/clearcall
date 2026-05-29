# Validation Plan — ClearCall

Pre- and post-launch learning schedule. Goal: prove operators will **log decisions** and **record outcomes** before scaling marketing spend.

---

## Hypotheses to validate

| ID | Hypothesis | Kill criterion |
|----|------------|----------------|
| H1 | Founders will log ≥1 decision in first session | &lt;25% activation after 100 signups |
| H2 | Users return to record outcome when review due | &lt;15% outcome rate on due decisions |
| H3 | Frameworks (ICE) are used, not only freeform | &lt;30% non-FREEFORM |
| H4 | Users will pay $19/mo when limit hit | 0 conversions after 50 limit-hit users |
| H5 | Outcome labels are actionable | Users report confusion in ≥5 interviews |

---

## Week 1–2 — Problem validation (ongoing)

**Method:** 10 founder interviews (30 min)

**Script highlights:**
1. Last high-stakes decision — how did you document it?
2. Ever revisited whether it was right? When?
3. Show ClearCall prototype — would you log this week's call?
4. What review cadence feels right (7 / 14 / 30 days)?
5. Would you pay $19/mo for unlimited + reminders?

**Log:** Spreadsheet — pain severity 1–5, current tool, willingness to pay.

---

## Week 3–4 — Solution validation (beta)

**Cohort:** 15 private beta users

| Signal | Target |
|--------|--------|
| 1+ decision in 7 days | 70% of cohort |
| 2+ decisions in 30 days | 40% |
| 1+ outcome recorded | 30% |
| Qualitative “I'd miss it” | 5 users |

**Instrument:** Analytics events + weekly email check-in.

---

## Week 5–8 — Monetization validation

1. Enforce 10-decision cap
2. Track `pricing_viewed` → upgrade click → checkout (when Stripe live)
3. Offer 5 design partners annual Pro for testimonial

**Success:** 5 paying Pro OR 3 strong LOIs at $19/mo

---

## Metrics instrumentation

See `KPI_SCORECARD.md` and `ANALYTICS_PLAN.md`.

**North star (validation phase):** % decisions with outcome within 7 days of `reviewAt`.

---

## Interview roster (fill in)

| Name | Role | Date | Key quote | Follow-up |
|------|------|------|-----------|-----------|
| | | | | |

---

## Pivot triggers

| Signal | Action |
|--------|--------|
| High signup, zero outcomes | Simplify review UX; add email |
| Only freeform used | Double down on templates or cut ICE UI |
| “Notion is fine” repeatedly | Narrow ICP to ops-heavy founders |
| Pay intent zero | Test $9 tier or annual only |

---

## Related

`GTM_PLAN.md`, `PRODUCT_PRD.md`
