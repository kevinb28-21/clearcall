# Acceptance Criteria — ClearCall MVP

Testable conditions for release. Map to manual QA in `TESTING_QA.md`.

---

## AC-AUTH-01 — Registration
- **Given** a new email and password ≥8 chars and name ≥2 chars
- **When** submitting signup form
- **Then** user row exists with `passwordHash`, `plan=free`
- **And** browser redirects to `/login?registered=1`
- **And** `signup_completed` analytics event fires

## AC-AUTH-02 — Duplicate email
- **Given** existing user with email `a@b.com`
- **When** registering with same email
- **Then** error “An account with this email already exists”
- **And** no duplicate user row

## AC-AUTH-03 — Login success
- **Given** registered user
- **When** valid email/password submitted on `/login`
- **Then** session includes `user.id` and `user.plan`
- **And** user can access `/dashboard`

## AC-AUTH-04 — Login failure
- **Given** wrong password
- **When** login attempted
- **Then** no session; user remains on login

## AC-AUTH-05 — Route protection
- **Given** no session
- **When** visiting `/dashboard` or `/decisions/new`
- **Then** redirect to `/login`

---

## AC-DEC-01 — Create minimal decision
- **Given** authenticated user
- **When** submitting title (≥3), context (≥10), framework FREEFORM, reviewInDays 14
- **Then** decision created with `status=ACTIVE`, `reviewAt` ≈ now+14d
- **And** redirect to `/decisions/[id]`
- **And** `decision_created` event with framework

## AC-DEC-02 — ICE options
- **Given** framework ICE with 2+ options with impact/confidence/ease
- **When** decision saved
- **Then** `DecisionOption` rows exist with scores
- **And** detail page ranks highest ICE first

## AC-DEC-03 — Validation errors
- **Given** title “ab” (too short)
- **When** submit
- **Then** error returned; no decision created

## AC-DEC-04 — Max options
- **Given** >8 options in payload
- **When** submit
- **Then** Zod rejects

## AC-DEC-05 — Tags
- **Given** tags input `"Hiring, Pricing"`
- **When** saved
- **Then** stored as `hiring,pricing` (lowercase, comma-separated)

---

## AC-REV-01 — Review due detection
- **Given** decision with `reviewAt` in the past and `outcomeRecordedAt` null
- **When** viewing dashboard or deriving status
- **Then** status displays REVIEW_DUE
- **And** appears in “Needs your review” section

## AC-REV-02 — Record outcome
- **Given** REVIEW_DUE decision
- **When** submitting outcomeRating GREAT and notes ≥5 chars
- **Then** `outcomeRecordedAt` set, `status=COMPLETED`
- **And** `outcome_recorded` event fires
- **And** redirect with `?reviewed=1`

## AC-REV-03 — Completed not due
- **Given** decision with outcome recorded
- **When** checking `isReviewDue`
- **Then** false

---

## AC-LIST-01 — Decisions index
- **Given** 3 non-archived decisions
- **When** visiting `/decisions`
- **Then** all 3 listed with correct status badges

## AC-ARCH-01 — Archive
- **Given** decision owned by user
- **When** archive action invoked
- **Then** `status=ARCHIVED`
- **And** decision absent from `/decisions` default query

## AC-ARCH-02 — Cross-user isolation
- **Given** user B
- **When** attempting outcome/archive on user A’s decision id
- **Then** no update; redirect away from foreign decision

---

## AC-DASH-01 — Empty dashboard
- **Given** new user with zero decisions
- **When** visiting dashboard
- **Then** empty state with CTA to create

## AC-DASH-02 — Stats accuracy
- **Given** 2 active, 1 review due, 1 completed
- **When** dashboard loads
- **Then** cards show 2, 1, 1 respectively

---

## AC-MKT-01 — Public pages
- **Given** logged out user
- **When** visiting `/` and `/pricing`
- **Then** 200 OK without redirect

## AC-BUILD-01 — Production build
- **When** `npm run build`
- **Then** exits 0

## AC-TEST-01 — Unit tests
- **When** `npm test`
- **Then** all tests pass (ICE, review status, schema)

---

## Explicit non-criteria (MVP)

- Stripe payment does not need to pass
- Email delivery does not need to pass
- Free tier 10-decision cap does not need to enforce
- `pricing_viewed` event optional for MVP sign-off
