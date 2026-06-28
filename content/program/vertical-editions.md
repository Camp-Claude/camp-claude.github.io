# Camp Claude — Vertical Editions

*The paid, industry-specific editions of Camp Claude. One curriculum spine, re-skinned per industry and sold as live "clinic" cohorts. Launch order: Small Business → Real Estate → Finance.*

**Working draft — 2026-06-06**

---

## Why This Asset Exists

Camp Claude's curriculum is industry-agnostic by design — the [syllabus](syllabus.md) teaches the same twelve modules to everyone. But the *sale* almost never is. A real-estate broker and a wealth advisor don't want "an AI course"; they want **"the AI system for *my* business."** Same engine, different paint.

This asset defines the **vertical editions** — how we take the shared curriculum and package it as a named, paid, industry-specific offering — and the order we ship them in. It sits downstream of the [syllabus](syllabus.md) (what we teach), the [foundations curriculum](foundations-curriculum.md) (the product ladder), and [connectors-by-industry](../reference/connectors-by-industry.md) (the specialty stacks). It is the *go-to-market* layer those three feed.

---

## The One-Sentence Version

**One curriculum spine, re-skinned per industry — sold as a live "bring-your-problem" clinic that starts at a single low-cost session and funnels up into the full cohort.**

---

## What a Vertical Edition Is

A vertical edition is **90% shared, 10% re-skinned.** The shared 90% is the curriculum spine — the mental models, the 101, the workspace system, projects, skills, connectors, automation. The vertical 10% is what makes someone in that industry feel *seen*.

| Layer | Shared across all editions | Re-skinned per vertical |
|---|---|---|
| Mental models (Chat/Cowork/Code, agentic workstation) | ✅ | — |
| Claude 101 (tokens, turns, context window) | ✅ | — |
| Workspace organization (projects, sessions) | ✅ | — |
| Structured prompting (CRAFT → ten layers) | ✅ | Example prompts use industry tasks |
| **Connector stack** | Core 4 (Comms · Schedule · Storage · Knowledge) | + the industry specialty stack |
| **The live build** | A reusable skill | An *industry* skill — the thing they'll actually use Monday |
| **"Bring your problem"** | The clinic format | The problems are industry problems |
| Examples, language, case studies | — | Entirely industry-specific |

The spine never forks. We don't maintain three curricula — we maintain **one curriculum and three skins** (examples, connector stack, the live build, the marketing).

---

## The Clinic Model — the pedagogy that makes editions work

The core design decision: **a vertical edition is a clinic, not a webinar.** You come to get better at something you're already doing.

The trap — and the thing to get right — is sequencing. You *cannot* open with "bring me your problems," because most people don't yet know what they don't know; they're inefficient with Claude and can't name why. So the order is fixed:

1. **Give them the system first.** Here's how to set up and organize Claude as a workstation. Here's the connector stack for your industry. Here's the one skill you'll use.
2. **Then they bring problems *to* the system.** Now that they have the frame, "how do I do X?" becomes a question the system can answer — and you troubleshoot live, cameras on, screens shared.

> **One-sentence rule:** *Give the system first; the problems come second — against the system, not instead of it.*

This is why editions are **live and interactive** (cameras on, screens shared, real exercises), not recorded. Recorded explainers are free top-of-funnel; the paid edition is the live working session.

---

## The Entry Product — the 90-for-90 Clinic

Each vertical edition leads with a single low-friction entry session — **"90 for 90": one 90-minute live clinic for ~$97.** It's deliberately cheap and standalone: one session, one industry, one system, one live build. Easy to say yes to, and built to feed the existing ladder.

Where it fits in the [product ladder](foundations-curriculum.md):

| Rung | Product | What it is | Price |
|---|---|---|---|
| **0 (new)** | **Vertical Clinic — "90-for-90"** | One 90-min live, industry-specific session | **~$97** |
| 1 | Claude Foundations | 4 × 60 min cohort | $149–$399 |
| 2 | Camp Claude (full cohort) | 5 × 90 min + async | $499–$1,499 |
| 3 | Corporate / regulated private cohort | Standard curriculum + Corporate Security Module | $75K–$150K |

The clinic is **Rung 0 — the new top of funnel.** A small-business owner pays $97 for the Small Business clinic, walks away with a working system + one live build, and the obvious next step is Foundations → the full cohort.

> Pricing here is a working direction from the June 2026 design session. Reconcile against the live ladder in [foundations-curriculum.md](foundations-curriculum.md) before publishing — the clinic is meant to *extend* that ladder downward, not contradict it.

---

## The Launch Sequence

Ship in this order, for these reasons.

### 1 — Small Business  *(launch first)*

- **Why first.** Largest, least-gated audience; no compliance friction; the pain ("I'm drowning, I have no system") is universal and acute; nothing exotic required — the value *is* the system.
- **Connector stack.** The Core 4 only — Gmail, Google Calendar, Google Drive, plus one chat/knowledge tool. No specialty stack needed. This edition is the proof that the Core 4 alone changes someone's week.
- **The live build.** A **prompt generator / ops skill** — a reusable skill that turns "the thing I keep re-explaining to Claude" into one repeatable command.
- **Bring-your-problem prompts.** *"Here's how I run my business — help me systematize my inbox / my client follow-up / my weekly admin."*

### 2 — Real Estate

- **Why second.** A sharp, well-defined vertical with obvious recurring workflows (listings, transactions, client follow-up) and buyers already used to paying for tools and coaching.
- **Connector stack.** Core 4 + a real-estate specialty stack — CRM (e.g. Follow Up Boss), e-signature / transaction docs (e.g. DocuSign), and listing/marketing storage. ⚠️ **No Real Estate stack exists in [connectors-by-industry.md](../reference/connectors-by-industry.md) yet — adding one is a dependency of building this edition, not an afterthought.**
- **The live build.** A listing/marketing skill, or a client-follow-up automation.
- **Bring-your-problem prompts.** *"Draft my listing description / my open-house follow-ups / my weekly pipeline update."*

### 3 — Finance  *(financial professionals)*

- **Why third.** Highest willingness to pay, but **regulated** — compliance questions come *before* connector adoption, so it ships only once the governance layer is in place.
- **Connector stack.** Core 4 + the existing stacks in [connectors-by-industry.md](../reference/connectors-by-industry.md):
  - **Advisory / investment** → the *Finance & Investment* stack (PitchBook, Morningstar, S&P Global, LSEG, FactSet, Quartr, Moody's…).
  - **Internal finance / accounting** → the *Ops & Internal Finance* stack (Ramp, Brex, QuickBooks, NetSuite, Stripe…).
- **Governance is mandatory.** Bundle the **Corporate Security Module** ([connector-governance-pattern.md](../reference/connector-governance-pattern.md), [compliance-mental-model.md](../reference/compliance-mental-model.md), [agent-security-model.md](../reference/agent-security-model.md)). For firm-level engagements this is the $75K–$150K regulated private cohort — *not* the $97 clinic.
- **The live build.** A pre-earnings / portfolio-news digest (advisory) or a monthly-close first-pass (internal finance).
- **Bring-your-problem prompts.** *"Summarize this earnings call / draft this deal memo / categorize last month's expenses"* — run through the de-identification pipeline.

---

## What Stays Central vs. What Each Edition Owns

To keep three editions from becoming three codebases:

**Central (one source of truth, never forked):** the [syllabus](syllabus.md), all `teach/` assets, the [facilitator guide](facilitator-guide.md), the [brand system](brand-system.md), and the clinic pedagogy above.

**Each edition owns five things:** a one-page edition brief (audience, promise, the system you give, the live build), an industry example set, its connector-stack row in [connectors-by-industry.md](../reference/connectors-by-industry.md), its marketing/landing variant, and its `decks/` skin. When you "build an edition," you produce those five — not a new curriculum.

---

## Open Questions — Working Answers

**Is the $97 clinic a new rung or a replacement for Foundations?** A new **Rung 0**, not a replacement. Foundations stays the 4-session cohort. The clinic is a cheaper, single-session, industry-specific door that funnels into it. Keep both — the clinic is the bait, Foundations is the meal.

**One clinic or three sessions per edition?** Lead with **one** (the 90-for-90). The June design session moved off the "three live sessions" idea toward a single standalone session precisely because it's easier to sell and to deliver while still finding the format. Add a 3-session track later only if demand pulls for it.

**Do we need a fourth+ vertical?** Not yet. Prove the model on Small Business, then Real Estate, before committing more. [connectors-by-industry.md](../reference/connectors-by-industry.md) already has stacks for eight other industries (Legal, Healthcare, Nonprofit, Sales, Marketing, Agencies, Education, Data) — each is a *latent* edition, not a committed one. Don't fork the spine until one vertical shows revenue.

**Where do the real-estate connectors come from?** They don't exist in the reference yet. Building the Real Estate edition includes adding a Real Estate row to [connectors-by-industry.md](../reference/connectors-by-industry.md). Treat it as a build dependency.
