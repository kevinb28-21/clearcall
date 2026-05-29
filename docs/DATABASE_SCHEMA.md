# Database Schema — ClearCall

Source of truth: `prisma/schema.prisma` (Prisma 6.x, SQLite in development).

---

## Enums

### `Framework`
| Value | UI label | Use |
|-------|----------|-----|
| `ICE` | ICE scoring | Impact × confidence × ease per option |
| `PROS_CONS` | Pros / cons | Text pros/cons per option |
| `REVERSIBILITY` | Reversibility check | Light structural prompt |
| `FREEFORM` | Freeform journal | Minimal structure |

### `DecisionStatus`
| Value | Meaning |
|-------|---------|
| `DRAFT` | Reserved (default create uses ACTIVE) |
| `ACTIVE` | Logged, review not yet due |
| `REVIEW_DUE` | Derived in app when `reviewAt` passed |
| `COMPLETED` | Outcome recorded |
| `ARCHIVED` | User archived |

### `ReviewOutcome`
| Value | Meaning |
|-------|---------|
| `GREAT` | Better than expected |
| `OK` | As expected |
| `REGRET` | Wrong call |
| `TOO_EARLY` | Cannot judge yet |

---

## Models

### `User`

| Field | Type | Notes |
|-------|------|-------|
| `id` | String (cuid) | PK |
| `name` | String? | Display name |
| `email` | String | Unique |
| `emailVerified` | DateTime? | OAuth-ready |
| `passwordHash` | String? | Credentials auth |
| `image` | String? | Avatar URL |
| `plan` | String | Default `"free"` |
| `createdAt` | DateTime | |
| `updatedAt` | DateTime | |

**Relations:** `accounts`, `sessions`, `decisions`

---

### `Account` / `Session` / `VerificationToken`

Standard NextAuth Prisma adapter shapes for future OAuth. Credentials flow uses JWT; rows may be sparse.

---

### `Decision`

| Field | Type | Notes |
|-------|------|-------|
| `id` | String (cuid) | PK |
| `userId` | String | FK → User |
| `title` | String | |
| `context` | String | Long-form stakes/constraints |
| `framework` | Framework | Default FREEFORM |
| `status` | DecisionStatus | Default ACTIVE |
| `chosenOption` | String? | Label of choice |
| `rationale` | String? | Why this option |
| `confidence` | Int? | 1–10 |
| `stakes` | String? | Free text |
| `tags` | String | Comma-separated, default `""` |
| `reviewAt` | DateTime? | Scheduled revisit |
| `outcomeNotes` | String? | Reflection |
| `outcomeRating` | ReviewOutcome? | |
| `outcomeRecordedAt` | DateTime? | Set on outcome submit |
| `metadata` | String | JSON string, default `"{}"` |
| `createdAt` | DateTime | |
| `updatedAt` | DateTime | |

**Indexes:**
- `(userId, status)`
- `(userId, reviewAt)`

**Relations:** `user`, `options[]`

---

### `DecisionOption`

| Field | Type | Notes |
|-------|------|-------|
| `id` | String (cuid) | PK |
| `decisionId` | String | FK → Decision, cascade delete |
| `label` | String | Option name |
| `description` | String? | |
| `impact` | Int? | ICE 1–10 |
| `confidence` | Int? | ICE 1–10 |
| `ease` | Int? | ICE 1–10 |
| `pros` | String? | |
| `cons` | String? | |
| `sortOrder` | Int | Default 0 |

---

## ER diagram

```
User 1──* Decision 1──* DecisionOption
  │
  *── Account
  *── Session
```

---

## Query patterns (app)

```ts
// List active decisions
prisma.decision.findMany({
  where: { userId, status: { not: "ARCHIVED" } },
  orderBy: { updatedAt: "desc" },
});

// Scoped update
prisma.decision.updateMany({
  where: { id: decisionId, userId: session.user.id },
  data: { status: "ARCHIVED" },
});
```

---

## PostgreSQL migration notes

1. Change `datasource provider` to `postgresql`.
2. Set `DATABASE_URL` to pooled connection string.
3. Run `prisma migrate dev` to create initial migration from schema.
4. Review SQLite-specific types (none critical in current schema).
5. `tags` as comma-string may later become `String[]` or join table — defer until search V1.2.

---

## Seed

`npm run db:seed` → `scripts/seed.ts` (demo user + sample decisions for local QA).

---

## Related

`TECHNICAL_ARCHITECTURE.md`, `API_SPEC.md`
