# Brand Guide — ClearCall

---

## Brand essence

**ClearCall** = clarity under pressure. The product helps operators make explicit calls and learn from them—no fluff, no corporate jargon.

**Personality:** Direct, calm, operator-literate, anti-hype.

---

## Voice & tone

| Do | Don't |
|----|-------|
| Short sentences | “Leverage synergies” |
| Stakes-aware language (“high-stakes”, “operators”) | Consumer lifestyle tone |
| Active verbs: log, review, record | Passive corporate |
| Acknowledge regret honestly | Toxic positivity |
| Specific frameworks (ICE, pros/cons) | Vague “productivity” |

**Example (good):** “Your next regret is probably a decision you never reviewed.”  
**Example (bad):** “Unlock your decision-making potential with AI-powered insights.”

---

## Color palette

| Token | Hex | Usage |
|-------|-----|-------|
| **Emerald brand** | `#059669` | Primary buttons, icons, success metrics |
| **Emerald dark** | `#047857` | Hover, emphasis |
| **Slate 900** | `#0f172a` | Headlines (`text-slate-900`) |
| **Slate 600** | `#475569` | Body secondary |
| **Slate 200** | `#e2e8f0` | Borders |
| **Background** | `#f8fafc` | Page background |
| **Amber 700** | `#b45309` | Reviews due count |
| **Amber 50** | `#fffbeb` | Review due card bg |

**CSS variables** (`app/globals.css`):
```css
--brand: #059669;
--brand-dark: #047857;
--background: #f8fafc;
--foreground: #0f172a;
```

---

## Typography

| Role | Family | Notes |
|------|--------|-------|
| **Sans (UI)** | Geist Sans | via `next/font`, `--font-geist-sans` |
| **Mono** | Geist Mono | code, optional data |
| **Weights** | Bold headlines, medium labels, regular body | |

**Scale:**
- Hero: `text-4xl md:text-6xl font-bold`
- Page title: `text-3xl font-bold`
- Card title: `text-base font-semibold`
- Body: `text-sm` / `text-lg` for lead paragraphs

---

## Logo & wordmark

**MVP:** Wordmark “ClearCall” in slate-900 bold. No custom logomark yet.

**Favicon:** Emerald “C” on slate background (to add in `app/icon.tsx`).

---

## UI patterns

- **Cards:** white bg, slate border, rounded-lg
- **Primary CTA:** emerald filled button
- **Secondary CTA:** outline slate
- **Status badges:** color by `DecisionStatus` (component `Badge`)
- **Max content width:** `max-w-6xl` marketing/app shell

---

## Imagery

- Avoid stock “handshake” photos
- Prefer: empty state illustrations, simple line icons (Lucide)
- Screenshots of real product for marketing

---

## Related

`POSITIONING.md`, `MARKETING_PLAN.md`
