# API Spec — ClearCall

ClearCall MVP has **no public REST API** for decisions. Mutations use **Next.js Server Actions**; auth uses **NextAuth route handlers**.

---

## Auth routes

**Base:** `/api/auth/*`  
**File:** `app/api/auth/[...nextauth]/route.ts`

Exports `GET` and `POST` from `handlers` (`lib/auth.ts`).

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/auth/signin` | GET/POST | Login |
| `/api/auth/signout` | GET/POST | Logout |
| `/api/auth/session` | GET | Session JSON |
| `/api/auth/csrf` | GET | CSRF token |

**Custom pages:** `signIn: "/login"`

### Credentials authorize

**Input (form):**
```json
{
  "email": "user@example.com",
  "password": "string"
}
```

**Validation:** `signInSchema` (Zod)

**Success:** User object `{ id, email, name, plan }` → JWT  
**Failure:** `null` (generic failed login)

---

## Server actions

**Module:** `lib/actions.ts` (`"use server"`)

All actions require session except `registerUser`.

---

### `registerUser(formData: FormData)`

**Purpose:** Create account.

| Field | Type | Rules |
|-------|------|-------|
| `name` | string | min 2 |
| `email` | string | valid email, lowercased |
| `password` | string | min 8 |

**Success:** Redirect `/login?registered=1`  
**Error:** `{ error: string }`  
**Side effects:** `track("signup_completed")`

---

### `createDecisionAction(formData: FormData)`

**Purpose:** Create decision with optional options.

| Field | Type | Rules |
|-------|------|-------|
| `title` | string | min 3 |
| `context` | string | min 10 |
| `framework` | enum | ICE, PROS_CONS, REVERSIBILITY, FREEFORM |
| `chosenOption` | string? | optional |
| `rationale` | string? | optional |
| `confidence` | number? | 1–10 |
| `stakes` | string? | optional |
| `tags` | string? | comma-separated |
| `reviewInDays` | number | 1–365, default 14 |
| `options` | JSON string | max 8 `decisionOptionSchema` |

**Success:** Redirect `/decisions/{id}`  
**Error:** `{ error: string }`  
**Side effects:** `track("decision_created", { framework, decisionId })`

---

### `recordOutcomeAction(decisionId: string, formData: FormData)`

**Purpose:** Complete outcome review.

| Field | Type | Rules |
|-------|------|-------|
| `outcomeRating` | enum | GREAT, OK, REGRET, TOO_EARLY |
| `outcomeNotes` | string | min 5 |

**Authorization:** Decision must belong to `session.user.id`

**Success:** Redirect `/decisions/{id}?reviewed=1`  
**Error:** `{ error: string }`  
**DB:** Sets `outcomeRating`, `outcomeNotes`, `outcomeRecordedAt`, `status: COMPLETED`  
**Side effects:** `track("outcome_recorded", { decisionId, rating })`

---

### `archiveDecisionAction(decisionId: string)`

**Purpose:** Archive decision.

**Authorization:** `updateMany` with `userId` match

**Success:** Redirect `/decisions`

---

## Session shape (client)

Extended in `types/next-auth.d.ts`:

```ts
session.user.id: string
session.user.plan: string  // "free" | "pro"
```

---

## Middleware

**File:** `middleware.ts`

Wraps `auth()` — unauthenticated requests to matched paths redirect to `/login`.

**Matcher:**
```
/dashboard/:path*
/decisions/:path*
```

---

## Future API (V2, not implemented)

| Endpoint | Method | Notes |
|----------|--------|-------|
| `/api/v1/decisions` | GET/POST | Bearer token for integrations |
| `/api/webhooks/stripe` | POST | Subscription lifecycle |

---

## Related

`TECHNICAL_ARCHITECTURE.md`, `DATABASE_SCHEMA.md`
