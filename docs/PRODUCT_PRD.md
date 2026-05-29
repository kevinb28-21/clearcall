# ClearCall — Product Requirements Document

**Version:** MVP (0.1.0)  
**Last updated:** May 2026  
**Owner:** Founder / product

---

## 1. Summary

ClearCall is a **decision-making journal** for founders and operators who make high-stakes calls weekly—hiring, pricing, partnerships, roadmap bets—and rarely revisit whether those calls were right.

The product captures decisions with structured frameworks (ICE, pros/cons, reversibility, freeform), schedules outcome reviews, and surfaces patterns over time so judgment compounds instead of repeating mistakes.

---

## 2. Ideal Customer Profile (ICP)

| Attribute | Detail |
|-----------|--------|
| **Role** | Solo founder, CEO, COO, head of product/ops at seed–Series A |
| **Company size** | 1–30 people |
| **Behavior** | Makes 5–20 material decisions per month; documents in Notion/Docs inconsistently |
| **Pain intensity** | Has at least one “we should have known” regret in the last 12 months |
| **Willingness to pay** | $15–30/mo for tools that save time or reduce costly mistakes |
| **Not ICP (MVP)** | Enterprise compliance teams, personal life journaling, generic note-taking users |

**Primary persona — “Operator Omar”**  
Runs a 12-person SaaS. Decides on hires, pricing experiments, and vendor contracts weekly. Uses Slack and a messy Notion page. Wants a lightweight ritual: log the call, revisit in two weeks, learn.

**Secondary persona — “Solo founder Sam”**  
Pre-revenue or early revenue. Decisions are fewer but higher variance. Needs frameworks (ICE) more than team features.

---

## 3. Problem & pain points

1. **Decisions evaporate** — Rationale lives in DMs and meetings, not a durable record.
2. **No feedback loop** — Outcomes are never scored; the same mistake types repeat (hiring too fast, pricing too low).
3. **Frameworks are ad hoc** — ICE or pros/cons happen on whiteboards, not tied to a review date.
4. **Retros are too heavy** — Quarterly reviews don’t capture individual calls under time pressure.
5. **Searchable judgment doesn’t exist** — “What did we decide about X?” requires archaeology.

---

## 4. Jobs to be done (JTBD)

| When… | I want to… | So I can… |
|--------|------------|-----------|
| I’m about to commit to a hire/pricing/partnership | Structure options and record why I chose one | Defend the call later and spot weak reasoning |
| I’ve made the call | Schedule a revisit in 14 days | Actually learn from outcomes, not forget |
| Review date hits | Record outcome (great / ok / regret / too early) | Calibrate confidence and frameworks |
| I’m facing a similar decision | Search past decisions and outcomes | Reuse judgment instead of starting from zero |
| I’m pitching investors or aligning co-founders | Show a decision log | Demonstrate operational rigor |

---

## 5. Why now

- **AI noise increases decision load** — More options, faster pivots; operators need *memory*, not more generation.
- **Founder tooling matured** — PLG SaaS for narrow workflows (Linear, Mercury) normalized paying for single-purpose tools.
- **Outcome accountability is culturally visible** — “Decision journals” and operator Twitter threads normalize structured reflection.
- **Low build cost** — Auth + CRUD + scheduled mental model ships in weeks with Next.js/Prisma.

---

## 6. Positioning

**Category:** Decision journal / operator judgment system (not project management, not OKRs, not generic notes).

**For:** Founders and operators who decide daily and can’t afford fuzzy thinking.

**Unlike:** Notion (unstructured), spreadsheets (no review loop), RAPID/DACI templates (one-off, no outcomes).

**ClearCall:** Capture the call → apply a framework → revisit on schedule → build decision memory.

---

## 7. Differentiation

| Competitor / alternative | ClearCall edge |
|------------------------|----------------|
| Notion / Docs | Purpose-built decision schema + review due states |
| Spreadsheet | Framework-native (ICE scoring built-in) |
| Gut + memory | Scheduled outcome reviews with ratings |
| Coaching / advisors | Cheaper, always-on, searchable personal log |

**MVP moat (early):** Speed to log + review ritual + founder-native copy—not network effects yet.

---

## 8. Monetization (hypothesis)

- **Free:** 10 active decisions, standard frameworks, default 14-day reviews.
- **Pro ($19/mo):** Unlimited decisions, custom review schedules, export/analytics, priority support; team sharing in V2.
- **Expansion (12+ mo):** Team workspaces, shared decision logs, admin insights.

See `BUSINESS_MODEL.md` and `REVENUE_MODEL.md`.

---

## 9. MVP definition

**In scope (shipped in repo):**

- Email/password auth (NextAuth credentials)
- Create decision: title, context, framework, options (ICE/pros-cons), rationale, confidence, stakes, tags
- Default review scheduling (`reviewInDays`, default 14)
- Dashboard: active count, reviews due, recent decisions
- Decision list + detail + archive
- Outcome recording: GREAT / OK / REGRET / TOO_EARLY + notes → COMPLETED
- Marketing homepage + pricing page (display only; Stripe not wired)
- Dev analytics stub (`lib/analytics.ts`)

**Explicitly out of scope for MVP:** Stripe checkout, email reminders, team sharing, OAuth providers, full-text search UI, mobile app, AI recommendations.

See `MVP_SCOPE.md`.

---

## 10. Success metrics (MVP)

| Metric | Target (90 days post-launch) |
|--------|------------------------------|
| Signups | 200 |
| Activated (≥1 decision) | 40% of signups |
| Outcome recorded | 25% of decisions with review date passed |
| Week-2 retention | 20% of activated users |
| Free → Pro intent | 5% click pricing CTA |

See `KPI_SCORECARD.md`.

---

## 11. Risks & mitigations

| Risk | Mitigation |
|------|------------|
| Low habit formation (users don’t return for reviews) | Dashboard “reviews due” banner; future email nudges |
| “Another Notion” perception | Framework + outcome loop in onboarding |
| Solo-founder TAM ceiling | PLG + content; team tier V2 |
| Billing not wired | Document in MISSING_ITEMS; ship Pro manually first |
| SQLite-only prod | Postgres migration path in OPERATIONS_RUNBOOK |

---

## 12. 12-month vision

| Quarter | Theme |
|---------|--------|
| **Q1** | MVP launch, 50 paying Pro users, outcome review habit |
| **Q2** | Email review reminders, export, decision search/filters |
| **Q3** | Team workspaces, shared decisions, comment threads |
| **Q4** | Pattern insights (“you regret fast hires”), integrations (Slack/Linear) |

North star: **% of decisions with outcomes recorded within 7 days of review date.**

---

## 13. Open questions

1. Is 14 days the right default review window per decision type?
2. Should free tier hard-enforce 10 active decisions in code (not yet enforced)?
3. PostHog vs Plausible for production analytics?
4. When to add Google OAuth for lower signup friction?

---

## Related docs

- `MVP_SCOPE.md`, `FEATURE_SPEC.md`, `ROADMAP.md`, `VALIDATION_PLAN.md`
