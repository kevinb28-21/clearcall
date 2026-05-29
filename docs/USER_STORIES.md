# User Stories — ClearCall MVP

Format: **As a [persona], I want [goal], so that [benefit].**

Acceptance hints are pointers to `ACCEPTANCE_CRITERIA.md`.

---

## Auth

### US-A1 — Sign up
**As a** new founder, **I want** to create an account with email and password, **so that** my decisions are private and persistent.

**Acceptance hints:** Valid email/password creates user; duplicate email errors; redirects to login with success flag.

### US-A2 — Log in
**As a** returning user, **I want** to log in securely, **so that** I can access my journal.

**Acceptance hints:** Valid credentials establish session; invalid credentials fail without leaking which field failed.

### US-A3 — Protected app
**As a** logged-out visitor, **I want** app routes blocked, **so that** others cannot read my decisions.

**Acceptance hints:** `/dashboard` and `/decisions/*` redirect to `/login`.

---

## Decision logging

### US-D1 — Create decision (freeform)
**As an** operator, **I want** to log a decision with title and context, **so that** I capture why it mattered.

**Acceptance hints:** Title ≥3 chars, context ≥10 chars; creates ACTIVE decision with `reviewAt`.

### US-D2 — ICE framework
**As a** founder comparing options, **I want** to score impact/confidence/ease per option, **so that** I see ranked choices.

**Acceptance hints:** Options saved; detail view ranks by `impact × confidence × ease`.

### US-D3 — Pros/cons framework
**As a** founder, **I want** pros and cons per option, **so that** I document tradeoffs explicitly.

**Acceptance hints:** Pros/cons fields persist on `DecisionOption`.

### US-D4 — Reversibility / freeform
**As a** operator, **I want** lighter frameworks for reversible or simple calls, **so that** logging stays fast.

**Acceptance hints:** Framework stored; options optional for REVERSIBILITY/FREEFORM.

### US-D5 — Schedule review
**As a** user, **I want** to set days until review (default 14), **so that** I’m prompted to revisit.

**Acceptance hints:** `reviewAt` computed from `reviewInDays` (1–365).

### US-D6 — Metadata
**As a** user, **I want** chosen option, rationale, confidence, stakes, and tags, **so that** future-me has full context.

**Acceptance hints:** Fields persist on `Decision`; tags comma-separated lowercase.

---

## Outcome review

### US-R1 — See reviews due
**As a** user, **I want** dashboard to highlight overdue reviews, **so that** I don’t skip the learning loop.

**Acceptance hints:** Decisions with `reviewAt < now` and no `outcomeRecordedAt` appear in amber card.

### US-R2 — Record outcome
**As a** user, **I want** to rate outcome and write reflection, **so that** I calibrate judgment.

**Acceptance hints:** Rating enum + notes ≥5 chars; status COMPLETED; timestamp set.

### US-R3 — Status labels
**As a** user, **I want** clear status on list/detail, **so that** I know what needs action.

**Acceptance hints:** ACTIVE, REVIEW_DUE, COMPLETED, ARCHIVED labels via `deriveStatus`.

---

## Organization

### US-O1 — List decisions
**As a** user, **I want** a chronological list, **so that** I can browse my decision memory.

**Acceptance hints:** Excludes ARCHIVED; shows framework, date, status badge.

### US-O2 — Archive
**As a** user, **I want** to archive a decision, **so that** my active list stays focused.

**Acceptance hints:** Status ARCHIVED; removed from default lists.

### US-O3 — Dashboard summary
**As a** user, **I want** counts for active, due, completed, **so that** I see health at a glance.

**Acceptance hints:** Three stat cards match filtered counts.

---

## Marketing & monetization

### US-M1 — Understand product
**As a** visitor, **I want** a clear homepage, **so that** I know if ClearCall fits me.

**Acceptance hints:** Hero, three value props, CTA to signup.

### US-M2 — Compare plans
**As a** visitor, **I want** pricing transparency, **so that** I can evaluate upgrade.

**Acceptance hints:** Free vs Pro features listed; note that billing not wired.

---

## Non-functional

### US-N1 — Fast forms
**As a** user, **I want** server actions without full page confusion on error, **so that** I can fix mistakes inline.

**Acceptance hints:** Client shows `error` from action without losing form state where applicable.

### US-N2 — Type-safe validation
**As a** developer, **I want** Zod at boundaries, **so that** bad data never hits DB silently.

**Acceptance hints:** `safeParse` on all server actions.
