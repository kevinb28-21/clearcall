# Feature Specification — ClearCall MVP

---

## Core use case

**Log a high-stakes decision → structure options → commit with rationale → revisit on schedule → record outcome → see status on dashboard.**

Example: “Hire senior engineer vs contractor” — ICE score options, choose contractor, confidence 7, review in 14 days, later rate OK with notes.

---

## User journeys

### J1 — First value (activation)
1. Land on homepage → Sign up
2. Log in → Redirect to dashboard (empty)
3. Click “New decision” → Fill framework + context → Submit
4. View decision detail → See review date

### J2 — Review due
1. Dashboard shows “Needs your review”
2. Open decision → Outcome form visible
3. Submit rating + reflection → Status COMPLETED

### J3 — Browse history
1. Open `/decisions` → Scan list with status badges
2. Open past decision → Read rationale and outcome

### J4 — Evaluate upgrade
1. Visit `/pricing` → Compare Free vs Pro
2. Sign up (checkout not wired)

---

## MVP features (implemented)

| Feature | Description |
|---------|-------------|
| Auth | Credentials signup/login, JWT session |
| Decision CRUD | Create via form; read list/detail; archive |
| Frameworks | ICE, PROS_CONS, REVERSIBILITY, FREEFORM |
| ICE ranking | `impact × confidence × ease`, sorted on detail |
| Review scheduling | `reviewAt = now + reviewInDays` |
| Status derivation | ACTIVE → REVIEW_DUE → COMPLETED |
| Dashboard stats | Active, reviews due, outcomes recorded |
| Pricing page | Static marketing tiers |

---

## V2+ features (planned)

| Feature | Priority |
|---------|----------|
| Email review reminders | P0 post-MVP |
| Stripe Pro checkout | P0 post-MVP |
| Enforce 10-decision free limit | P0 |
| Tag/framework filters | P1 |
| Full-text search | P1 |
| Export CSV/JSON | P1 |
| Team workspaces | P2 |
| Slack “log decision” | P2 |
| Pattern insights | P3 |

---

## Onboarding (MVP — minimal)

1. Signup → Login with `?registered=1` hint
2. Empty dashboard CTA: “Log your first decision”
3. No product tour; copy on homepage explains frameworks

**V1.1 onboarding:** First decision template picker (Hire / Pricing / Kill feature).

---

## Information architecture

```
/                     Marketing (public)
/pricing              Marketing (public)
/signup               Auth (public)
/login                Auth (public)
/dashboard            App (protected)
/decisions            App (protected)
/decisions/new        App (protected)
/decisions/[id]       App (protected)
/api/auth/*           NextAuth handlers
```

---

## Routes

| Route | Auth | Purpose |
|-------|------|---------|
| `/` | Public | Landing |
| `/pricing` | Public | Plans |
| `/signup` | Public | Register form → `registerUser` |
| `/login` | Public | Credentials sign-in |
| `/dashboard` | Required | Summary + review due |
| `/decisions` | Required | All decisions |
| `/decisions/new` | Required | Create form |
| `/decisions/[id]` | Required | Detail + outcome + archive |

**Middleware matcher:** `/dashboard/:path*`, `/decisions/:path*`

---

## Roles (MVP)

| Role | Capabilities |
|------|----------------|
| **Guest** | View marketing, pricing, signup, login |
| **Authenticated user** | Full CRUD on own decisions only |
| **Admin** | Not implemented |

`User.plan`: `free` | `pro` (stored, not enforced).

---

## Retention loops

1. **Review due loop** — Dashboard amber card drives return when `reviewAt` passed.
2. **Completion satisfaction** — Outcome recorded → COMPLETED badge.
3. **Accumulation** — Growing list on `/decisions` (future: streak / insights).
4. **Future: email** — “3 decisions due for review this week.”

---

## Analytics events

See `ANALYTICS_PLAN.md`. Implemented in `lib/analytics.ts`:

- `signup_completed`
- `decision_created`
- `outcome_recorded`
- `dashboard_viewed`
- `pricing_viewed` (add on pricing page if not yet called)
- `decision_reviewed` (defined, wire on outcome submit)

---

## Empty states

| Surface | Copy / action |
|---------|----------------|
| Dashboard recent list | “No decisions yet.” + CTA New decision |
| Decisions list | “No decisions logged yet.” |
| Dashboard reviews due | Section hidden when empty |

---

## Error states

| Case | Behavior |
|------|----------|
| Validation fail (Zod) | Inline error from server action `return { error }` |
| Duplicate email signup | “An account with this email already exists” |
| Invalid options JSON | “Invalid options payload” |
| Unauthorized | Redirect `/login` |
| Decision not found / wrong user | Redirect `/decisions` |
| Login fail | NextAuth default error on login page |

---

## UI components (key)

- `DecisionForm` — framework switcher, dynamic options
- `DecisionDetail` — ICE ranks, outcome form when due
- `OutcomeForm` — rating + notes
- `AppHeader` — nav + auth state
- `Badge` — status-colored

---

## Related

`USER_FLOWS.md`, `API_SPEC.md`, `DATABASE_SCHEMA.md`, `USER_STORIES.md`
