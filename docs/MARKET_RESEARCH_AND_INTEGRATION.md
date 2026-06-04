# ClearCall × Company Brain — Market Research & Integration Architecture

_Prepared as a systems-architect brief for market testing. June 2026._

---

## 1. Market research summary

### 1.1 The standalone "decision journal" market is thin

The decision-journal concept (Shane Parrish / Farnam Street, built on Kahneman's
prediction-calibration work) is well known but **under-served by dedicated
software**. The category is currently covered by:

- Notion / Coda / Obsidian templates (free or one-time paid)
- Generic decision-matrix and goal-tracking apps
- Meeting tools (Noota, Fireflies) that capture decisions as a side effect

**Implication:** a standalone, single-purpose decision journal has low pricing
power and weak retention — users churn back to a Notion template. Thin direct
competition is opportunity, but only if the product does something a template
cannot.

### 1.2 The funded, fast-growing adjacent trend: the "AI second brain"

The 2026 momentum is in **AI second brains for founders/operators**: persistent
context across tools, auto-organization, plain-language search, automatic
extraction of action items and decisions from notes, and deep research run by an
agent. Meta reported an internal AI second brain adopted by 60K+ employees. The
recurring, paid-for capabilities users ask for are:

1. Persistent context / memory that compounds over time
2. Surfacing connections and prior work automatically
3. Deep research on demand
4. Extracting **decisions** and action items from raw notes
5. Learning from outcomes to improve future suggestions

### 1.3 Strategic conclusion

ClearCall's "log a decision → schedule a review → record the outcome → judgment
compounds" loop **is one of the five things the second-brain market already pays
for** — but as a _capability inside a platform_, not a standalone app. The
Company Brain already ships the other four (skill/agent loop, research layer,
learning layer that improves from outcomes). **The highest-fit move is to make
ClearCall the "Decisions" function of the Company Brain.**

This reframes the product story from "another decision journal" to: _"the AI
second brain for founders — and Decisions is one of its functions, enriched by
the Brain's research and made smarter by its learning loop."_

Sources:
- https://blog.mylifenote.ai/decision-journal-template-track-outcomes-improve-choices/
- https://www.notion.com/templates/collections/top-9-free-decision-making-tool-templates-in-notion
- https://www.noota.io/en/decision-log-guide
- https://medium.com/@AnalyticsAtMeta/how-we-built-an-ai-second-brain-for-60k-knowledge-workers-78c507dd795b
- https://blog.generatifyy.ai/why-every-founder-in-2026-needs-an-ai-second-brain-or-get-left-behind
- https://www.saner.ai/blogs/second-brain-app

---

## 2. Product changes the research implies

| Change | Why | Effort |
|--------|-----|--------|
| Reframe ClearCall as the **Decisions function** of the Brain | Platform > point tool for WTP/retention | Copy + nav |
| **"Research this decision"** button → Brain research layer | #3 capability users pay for; templates can't | Small (API call) |
| **Outcomes feed the Brain's learning loop** | #5 capability; turns the journal into a compounding asset | Small (API call) |
| A **Function Registry** so Decisions is one of many listed functions | Makes the "many functions" platform story real and extensible | Small |
| Honest pricing: platform tiers, not journal tiers | Avoids the template price ceiling | Copy |

---

## 3. Integration architecture (two real runtimes)

The two systems are different stacks and **should not be recklessly merged**:

| | Company Brain | ClearCall |
|--|---------------|-----------|
| Backend | Python / FastAPI | Next.js server actions |
| Frontend | Vite + React + R3F (HUD) | Next.js 16 App Router |
| Data | SQLite (skills, cases, evidence) | Prisma + SQLite (users, decisions) |
| Role | Platform / agent / research / learning | Decisions function |

A real company stages this in **two phases** rather than a big-bang rewrite:

### Phase 1 — Product-level integration (reversible, market-test-ready)

- Company Brain is the **platform shell**. Add a **Function Registry**
  (`functions.manifest.json`) listing capabilities: `skills-agent`, `research`,
  `learning`, and **`decisions` (ClearCall)** — each with name, description,
  entry URL, and status. The Brain HUD renders this as the launcher.
- ClearCall is reskinned to the Brain's design language and reframed in copy as
  "Decisions — a function of the Company Brain."
- **Integration contract (HTTP):** ClearCall calls the Brain API for
  `POST /api/research/deep` (enrich a decision) and posts outcomes to a Brain
  evidence endpoint (learning). Brain stays the single source of research +
  learning. Documented as an API contract, env-configured base URL.
- Shared auth strategy documented (same session cookie / SSO later; for beta,
  link-through with each app holding its own session).

### Phase 2 — Monorepo + shared platform (post-validation)

- Move both into one repo: `apps/brain`, `apps/clearcall`, `packages/ui`
  (shared design tokens/components), `packages/contracts` (typed API clients).
- Single sign-on, shared analytics, one deploy pipeline.
- Only worth doing once Phase 1 market testing shows the bundle resonates.

### Why not full re-platform now

Porting ClearCall's Next.js SaaS onto the Brain's Vite/FastAPI stack (or vice
versa) is weeks of work and throws away working, tested code. No competent team
does that before validating the bundled value proposition. Phase 1 gets us to
market testing in days and is fully reversible.

---

## 4. Recommended sequence

1. Ship Phase 1 product integration (registry + contract + reframing).
2. Run the existing quality gates on both apps (typecheck/lint/test/build).
3. Private beta with the bundled "second brain + Decisions" story.
4. Instrument the two cross-brain actions (research-a-decision, outcome→learning)
   — they are the differentiation vs. a Notion template; measure their usage.
5. If the bundle retains better than ClearCall alone, execute Phase 2 monorepo.
