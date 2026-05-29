# User Flows — ClearCall

Step-by-step flows for MVP. Branch labels: `[alt]` for alternatives.

---

## Flow 1 — Visitor → Signup → First decision

```
1. User lands on /
2. Clicks "Start free" → /signup
3. Fills name, email, password → Submit
4. Server: registerUser → create User → track signup_completed
5. Redirect → /login?registered=1
6. User logs in (credentials) → session created
7. Navigate /dashboard (empty state)
8. Clicks "New decision" → /decisions/new
9. Selects framework (e.g. ICE), fills title/context/options
10. Sets reviewInDays (default 14), optional rationale/confidence/tags
11. Submit → createDecisionAction → redirect /decisions/[id]
12. User sees detail: options ranked, review date shown
```

---

## Flow 2 — Login (returning user)

```
1. User visits /login
2. Enters email + password → NextAuth authorize
3. [alt] Invalid creds → stay on login, no session
4. Success → redirect default (dashboard or callback)
5. /dashboard loads → track dashboard_viewed
```

---

## Flow 3 — Review due → Outcome

```
1. User opens /dashboard
2. System: find decisions where reviewAt < now AND outcomeRecordedAt null
3. Amber card lists "Needs your review"
4. User clicks "Review" → /decisions/[id]
5. Outcome form visible (component logic on detail page)
6. Selects rating: GREAT | OK | REGRET | TOO_EARLY
7. Enters reflection (≥5 chars) → Submit
8. recordOutcomeAction → status COMPLETED, outcomeRecordedAt set
9. track outcome_recorded → redirect ?reviewed=1
10. Badge shows Completed on list
```

---

## Flow 4 — Browse & archive

```
1. User opens /decisions
2. Sees sorted list (updatedAt desc), status badges
3. Clicks decision title → /decisions/[id]
4. Reads context, options, outcome (if any)
5. [alt] Clicks Archive → archiveDecisionAction
6. Redirect /decisions → item hidden (ARCHIVED)
```

---

## Flow 5 — Pricing evaluation

```
1. User visits /pricing (public)
2. Compares Free vs Pro feature bullets
3. Clicks CTA → /signup or /signup?plan=pro
4. [MVP] No payment; plan param not processed server-side
5. Footer note: Stripe not wired (MISSING_ITEMS.md)
```

---

## Flow 6 — Protected route guard

```
1. Logged-out user hits /decisions/new
2. middleware auth wrapper → no req.auth
3. Redirect 302 → /login?callbackUrl=...
4. After login, user retries decision create
```

---

## Flow diagram (core loop)

```mermaid
flowchart LR
  A[Log decision] --> B[ACTIVE]
  B --> C{reviewAt passed?}
  C -->|No| B
  C -->|Yes| D[REVIEW_DUE]
  D --> E[Record outcome]
  E --> F[COMPLETED]
  B --> G[Archive]
  G --> H[ARCHIVED]
```

---

## Edge flows

### E1 — Create with validation error
- Submit invalid form → server returns `{ error }` → client shows message, stays on form

### E2 — Access foreign decision
- GET `/decisions/other-user-id` → findFirst with userId filter fails → redirect `/decisions`

### E3 — Review not yet due
- `reviewAt` in future → not in dashboard “Needs review”; status ACTIVE

---

## Related

`FEATURE_SPEC.md`, `TESTING_QA.md`
