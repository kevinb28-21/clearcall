# Business Model — ClearCall

---

## Model type

**Product-led growth (PLG)** SaaS — self-serve signup, free tier, upgrade to Pro without sales calls for MVP.

---

## Monetization hypothesis

Operators will pay when:
1. They exceed **10 active decisions** (volume trigger).
2. They want **unlimited decisions + export + custom review cadence** (power user).
3. They value **decision hygiene** as risk reduction (one avoided bad hire > $19/mo).

**Primary conversion path:** Free → hit limit or reviews due regularly → Pro trial → paid.

**Secondary (manual, pre-Stripe):** Founder offers annual Pro via invoice for design partners.

---

## Pricing (MVP display)

| Tier | Price | Included |
|------|-------|----------|
| **Free** | $0 | 10 active decisions, ICE + pros/cons, 14-day reviews, list/search via UI |
| **Pro** | $19/mo | Unlimited decisions, custom review schedules (field exists), export + analytics (V1.1), team sharing (V2), priority support |

Annual discount (planned): $190/yr (~17% off) — not in UI yet.

---

## Unit economics (assumptions)

| Input | Estimate |
|-------|----------|
| Hosting (Vercel + Postgres) | $30–80/mo at 1k MAU |
| Support time | 2 hrs/mo early stage |
| CAC (content/PH) | $5–15 per signup |
| LTV (Pro, 8 mo avg) | ~$152 |
| Target gross margin | >85% |

---

## Revenue milestones

| Milestone | MRR | Implication |
|-----------|-----|-------------|
| Ramen | $500 | ~26 Pro subs |
| Sustainable side | $2k | ~105 Pro subs |
| Full-time | $10k | ~526 Pro subs |

See `REVENUE_MODEL.md`.

---

## Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Stripe not wired | No revenue | Manual invoicing; ship checkout V1.1 |
| Low willingness to pay | PMF miss | Interview churned users; tighten ICP |
| Free tier too generous | No upgrade | Enforce 10 active limit in code |
| Team feature delay | Churn to Notion | Clear V2 roadmap; export first |
| Single-player only | Small TAM | Content + integrations |

---

## Expansion revenue (future)

- **Team** ($12/seat/mo on top of Pro base)
- **API / export automation**
- **Workshops** for accelerator cohorts (services, not core)

---

## Related

`REVENUE_MODEL.md`, `SALES_STRATEGY.md`, `GTM_PLAN.md`, `MISSING_ITEMS.md`
