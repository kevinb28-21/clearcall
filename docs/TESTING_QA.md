# Testing & QA — ClearCall

---

## Test strategy

| Layer | Tool | Scope |
|-------|------|-------|
| **Unit** | Vitest | `iceScore`, `rankIceOptions`, `isReviewDue`, `deriveStatus`, Zod schemas |
| **Integration** | Manual + future Playwright | Auth flows, server actions |
| **E2E** | Not in MVP | Add Playwright in V1.1 |
| **Typecheck** | `npm run typecheck` | Full TS |
| **Lint** | `npm run lint` | ESLint |
| **Build** | `npm run build` | Production compile |

**Run all:**
```bash
npm run typecheck && npm run lint && npm test && npm run build
```

---

## Automated tests (current)

**File:** `tests/decisions.test.ts`

- ICE score multiplication and null handling
- ICE option ranking order
- Review due + derived REVIEW_DUE status
- `createDecisionSchema` accept/reject

**Add next:**
- `parseTags` utility tests
- `statusLabel` coverage

---

## Manual QA checklist — Auth

- [ ] Sign up with valid data → redirect to login with `registered=1`
- [ ] Sign up duplicate email → inline error
- [ ] Sign up password &lt; 8 chars → validation error
- [ ] Login valid → reach dashboard
- [ ] Login invalid → no access to `/decisions`
- [ ] Logout → cannot access protected routes
- [ ] Session persists on refresh

---

## Manual QA checklist — Decisions

- [ ] Create FREEFORM decision → detail page loads
- [ ] Create ICE with 2 options → ranks highest first on detail
- [ ] Create PROS_CONS with pros/cons text → saved on detail
- [ ] Title too short → error shown
- [ ] Context too short → error shown
- [ ] `reviewInDays` 7 → `reviewAt` ~7 days out
- [ ] Tags saved lowercase comma-separated

---

## Manual QA checklist — Reviews

- [ ] Manually set `reviewAt` in DB to yesterday → dashboard shows review due
- [ ] Submit outcome all four ratings → COMPLETED status
- [ ] Outcome notes &lt; 5 chars → error
- [ ] After outcome, not in “Needs your review”

---

## Manual QA checklist — Lists & archive

- [ ] Decisions list shows all non-archived
- [ ] Archive → disappears from list
- [ ] Dashboard stats match reality
- [ ] Empty dashboard CTA works

---

## Manual QA checklist — Security

- [ ] User A cannot open User B decision by URL (redirect)
- [ ] User A cannot archive User B decision

---

## Manual QA checklist — Marketing

- [ ] `/` loads without auth
- [ ] `/pricing` shows Free and Pro
- [ ] CTAs reach signup
- [ ] Pricing footer mentions Stripe not wired

---

## Manual QA checklist — Responsive

- [ ] Homepage readable on mobile width
- [ ] Decision form usable on mobile
- [ ] Dashboard cards stack on narrow viewport

---

## Regression before release

1. `npm test`
2. `npm run build`
3. Full manual checklist above on staging URL
4. Seed data smoke: `npm run db:seed` on fresh DB

---

## Bug severity

| Level | Definition | Example |
|-------|------------|---------|
| P0 | Data loss, auth bypass | Cross-user decision access |
| P1 | Core loop broken | Cannot create decision |
| P2 | Degraded UX | Badge wrong color |
| P3 | Cosmetic | Typo on pricing |

---

## Related

`ACCEPTANCE_CRITERIA.md`, `SHIP_READINESS.md`
