# Product Factory Quick Manual

How to work with the factory in chat: what to say, what the agent does, and what you decide.

## Who Does What

| You | The agent |
|---|---|
| Name one problem or question | Runs the right workflow |
| Approve, reject, or redirect | Fills templates and memory files |
| Make product decisions | Challenges weak ideas and labels evidence |

You do **not** fill templates by hand. Say what you want; the agent writes the idea card or review, saves it in the right place, and asks you for a decision.

Templates are checklists for the agent, not forms for you:

- idea work → `docs/agents/templates/idea-card-template.md`
- review work → `docs/agents/templates/review-template.md`

## How A Session Usually Goes

1. You paste one prompt from below (or write your own in the same spirit).
2. The agent researches / reviews / drafts.
3. The agent writes a short recommendation in chat and saves the durable note in the repo.
4. You reply with: approve, change this, defer, reject, or “run challenger again”.
5. If you approve a real product decision, the agent logs it in `docs/product/decisions.md`.

Keep each session to **one** clear question. That is the main speed trick.

---

## 1. Discover Opportunities

**Goal:** find a few valuable opportunities, not a long brainstorm list.

**Where results go:** `docs/product/opportunities.md`  
**Sources often used:** `docs/product/product-context.md`, research, competitor sites

**What to write in chat:**

```text
Run proactive opportunity discovery for egzaminy.net.
Audience: parents (or students).
Constraint: low effort, useful before public launch.
Return max 3 opportunities, each with: problem, evidence labels, confidence, next action, and recommendation state.
Save them to docs/product/opportunities.md.
```

**Good follow-ups:**

```text
Challenge opportunity #2. What could make it fail? Suggest a cheaper alternative.
```

```text
Turn opportunity #1 into a full idea card and save it under docs/product/ideas/.
```

---

## 2. Evaluate Ideas

**Goal:** stress-test an idea before you invest time.

**Where results go:** `docs/product/ideas/YYYY-MM-DD-short-title.md`  
Rejected / deferred ideas also go to `docs/product/rejections.md`

**What to write in chat:**

```text
Evaluate this idea with the idea-card template and a challenger pass.

Idea: [describe the idea in 2–5 sentences]

Audience: [parent / student / both]
Constraint: small team, no fake metrics.
Save the card under docs/product/ideas/ and end with one recommendation:
explore / experiment / prioritize / defer / reject.
```

**Example:**

```text
Evaluate this idea with the idea-card template and a challenger pass.

Idea: a dedicated page that explains how the competency map works,
linked from homepage section 03.

Audience: parents first, then students
Constraint: do not change approved homepage copy unless I ask.
Save the card and recommend next step.
```

---

## 3. Run UX / Design Reviews

**Goal:** find friction, confusion, and trust gaps on the real prototype.

**Where results go:**

- reviews → use review template structure (agent can paste summary in chat + save if useful)
- tickets / tasks → `docs/product/backlog.md`
- journeys → `docs/design/user-journeys.md`
- UX choices → `docs/design/ux-decisions.md`
- design direction stays in `docs/design/design-direction.md`

**What to write in chat (UX):**

```text
Run a UX review of the current homepage prototype from a parent perspective.
Use browser screenshots for desktop and mobile.
Separate DirectObservation from Hypothesis.
Focus on: trust, understanding of the method, and CTA clarity.
Do not invent app behavior that is not in the prototype.
Save useful findings to docs/design/user-journeys.md if relevant.
```

**What to write in chat (design):**

```text
Review the homepage against docs/design/design-direction.md.
Flag hierarchy, spacing, typography, and illustration issues only.
Propose improvements that keep the current visual identity.
Do not change approved copy.
```

**What to write in chat (design system):**

```text
Do a lightweight design-system consistency review of the homepage prototype.
List duplicated patterns, token inconsistencies, and missing reusable pieces.
Recommend only incremental fixes, no new design system.
```

---

## 4. Plan Small Validation Experiments

**Goal:** turn a risky assumption into the smallest useful test.

**Where results go:** `docs/product/experiments.md`

**What to write in chat:**

```text
Turn this assumption into 1–3 low-cost experiments.

Assumption: [write the assumption]

For each experiment include: method, effort, success criteria, failure criteria,
and what decision it unlocks. Prefer reversible tests.
Save the chosen plan to docs/product/experiments.md after I pick one.
```

**Example:**

```text
Assumption: parents do not understand the competency map from the homepage alone.
Propose the smallest experiment to validate that before we build a full explainer page.
```

---

## 5. Capture Decisions And Evidence

**Goal:** make the factory remember, so the next chat does not rediscover old work.

**Where results go:**

| Kind of thing | File |
|---|---|
| Approved product decision | `docs/product/decisions.md` |
| Rejected / deferred idea | `docs/product/rejections.md` |
| Research source | `research/sources.md` |
| Opportunity update | `docs/product/opportunities.md` |

**What to write in chat:**

```text
Log this as an approved product decision in docs/product/decisions.md:
[one sentence decision]
Context: [why]
Consequences: [what changes next]
```

```text
Reject / defer this idea and record it in docs/product/rejections.md
with reason and what new evidence would reopen it.
```

```text
Add the sources from this research run to research/sources.md
with URL, research date, and key claims used.
```

---

## Best Practices

- One question per session.
- Ask for a recommendation state every time.
- Ask for a challenger pass before you commit to “prioritize”.
- Prefer “what is the cheapest way to learn this?” over “what should we build?”.
- Treat prototype findings as observations, not proof about the live app.
- Do not ask the agent to invent SEO volumes or competitor stats.

## Efficiency Tips

- Start with a ready prompt from this manual; edit only the bracketed parts.
- If the answer feels too long, say: “Cut to recommendation + 5 bullets + next action.”
- If the agent starts building pages or changing copy, stop it: discovery first, implementation only when you ask.
- Reuse previous idea cards and rejections; ask: “Check docs/product/rejections.md before proposing similar ideas.”

## Recommendation States (Quick Meaning)

| State | Meaning |
|---|---|
| `explore` | Interesting; gather more evidence |
| `experiment` | Worth a small test now |
| `prioritize` | Strong enough to plan as next work |
| `defer` | Not now; revisit later |
| `reject` | Do not pursue unless evidence changes |

## Extra Prompt Starters

```text
Run monthly product review: top opportunities, open assumptions, and next smallest experiments.
```

```text
Find Polish SEO content opportunities around free math diagnosis for 8th grade.
No invented search volumes. Save sources to research/sources.md.
```

```text
We discussed X in chat. Persist only the durable conclusion in the right factory file.
```


## Quick map:

Area	You say something like…	Agent saves to:
Discover opportunities
“Run proactive opportunity discovery… max 3…”
docs/product/opportunities.md

Evaluate ideas
“Evaluate this idea with the idea-card template and challenger pass…”
docs/product/ideas/

UX / design reviews
“Run a UX review… with browser screenshots…”
journeys / UX decisions docs

Validation experiments
“Turn this assumption into 1–3 low-cost experiments…”
docs/product/experiments.md

Capture decisions
“Log this as an approved decision…”
decisions.md / rejections.md / sources.md

Your job in each session: one clear question → review the recommendation → approve, change, defer, or reject.

## Approve → commit → you push

When you say **approve** / **zatwierdzam** / **commit this**, the agent commits the approved files with a clear message. It does **not** push unless you ask. After you push `main`, GitHub Pages rebuilds from `prototype/homepage-illustrated/`.

**Pages URL:** `https://marcinch2004.github.io/egzaminy/` (deploys `prototype/homepage-illustrated/` as the site root via GitHub Actions on push to `main`).

**Local factory dashboard** (ideas, opportunities, experiments, UX notes — what needs your decision vs open tickets):

In chat: **start dashboard**. In a terminal: `start-dashboard` (shell alias) or:

```bash
python tools/factory-dashboard/server.py
```

Open `http://127.0.0.1:8765`. Dashboard is local only; it is not published to Pages.

### Task numbers (`#1`, `#2`, …)

The dashboard assigns a stable **`#N`** to every item (needs decision → open → not now → completed; within that: smaller effort, then kind). Use them in chat so you do not re-paste long titles:

**Queues:**

| Queue | Meaning |
|---|---|
| Needs decision | Inbox — you have not chosen yet |
| Open | In flight / exploring |
| Not now | Deliberately deferred, rejected, or cancelled (not undecided) |
| Completed | Finished work and logged decisions |

Undecided items never go to Not now; they stay in Needs decision until you approve, defer, or reject.

```text
Challenge #2. What could make it fail?
```

```text
Decide on #1: approve, defer, or reject.
```

```text
Work on #4 — execute its next action.
```

In the UI: click **`#N`** to copy the id, **Decide** to write a reason and choose approve / complete / defer / reject (updates the source markdown in place), or **Copy prompt** for a chat-ready line. Filters: queue pills (`1`/`2`/`3`/`4`/`0`), kind pills, search (`/`), refresh (`R`). When you refer to `#N`, the agent resolves it via `http://127.0.0.1:8765/api/items` (`byNumber`).

**Decide vs chat:** use **Decide** when you already know the call; use chat when you want a challenger pass or implementation work. Defer/reject require a written reason.
