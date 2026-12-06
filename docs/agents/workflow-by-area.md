# Workflow by area

Short guide for choosing **where to write**, **what to open**, and **which skill** so chat stays thin and decisions stick in the repo.

## Default loop (every area)

1. Name the area and open **one** primary doc from `AGENTS.md`.
2. If you need facts from the web or law, run `/research` (or `/legal-document-review` for policy/terms checks)—do not paste long pages into chat.
3. Put the outcome in the durable file for that area; continue from that file.
4. Record product choices in `docs/product/decisions.md`. Use `/handoff` when starting a new chat on the same thread.

Label unclear claims as **fact / assumption / proposal**.

---

## Design (look & art direction)

| | |
|---|---|
| **Open** | `DESIGN.md` (system), `docs/design/design-direction.md` (homepage section layout), then `visual-references.md` only if needed |
| **Write** | Direction updates in those files; assets under `docs/design/references/` |
| **Do not** | Rewrite `docs/design/homepage-content.md` without explicit permission |
| **Skill** | Usually none; grill or prototype only if exploring a layout question |

**New views:** Build every new public page/view on the design system — `prototype/homepage-illustrated/styles.css` + components in `DESIGN.md` → Components (e.g. prose bullets/numbers → `class="list"`). Extend the system first; do not invent a parallel style sheet.

**Decision tip:** If it changes visual language, update `DESIGN.md` first. If it only changes wording users see, that is copy—not design direction.

---

## UX polishing

| | |
|---|---|
| **Open** | `docs/design/ux-decisions.md` (create when first real UX choice lands); prototype under `prototype/homepage-illustrated/` |
| **Write** | UX decisions + small prototype tweaks |
| **Skill** | `/prototype` when testing a flow or state model |

**Decision tip:** Prefer one interaction problem per session. Capture the choice in ux-decisions so the next chat does not rediscover it.

---

## Business decisions

| | |
|---|---|
| **Open** | `docs/product/product-context.md` |
| **Write** | `docs/product/decisions.md`; longer strategy notes under `docs/business/` when they exist |
| **Skill** | `factory-evaluate` / `factory-challenge` for ideas (see `docs/agents/product-factory.md`); `/grill-me` or `/grilling` before locking a costly path |

**Decision tip:** Sustainable for a small team beats clever. Log the decision even if the answer is “defer.”

---

## Project / product research

| | |
|---|---|
| **Open** | `docs/product/product-context.md` |
| **Write** | Briefs via `/research` → `research/` (index claims in `research/sources.md` when that file exists) |
| **Skill** | `/research` |

**Decision tip:** Chat gets the brief path and 3–5 takeaways—not the raw sources. New product truth goes into product-context or decisions after you approve it.

---

## Privacy policy & terms → final document

| | |
|---|---|
| **Open** | Working drafts in `docs/privacy policy and terms of service/` (e.g. `research.md`, `polityka prywatności.md`, `regulamin serwisu.md`) |
| **Write** | Research notes and draft edits in that folder; when legal docs stabilize, also mirror under `docs/legal/` per the document map |
| **Skill** | `/research` for law/regulator primary sources; `/legal-document-review` when checking draft ↔ law ↔ real app behavior |

**Decision tip:** Never treat an AI paraphrase as the legal source of truth. Cite into the research file, then edit the draft from citations. AI output is not professional legal clearance—human/lawyer review before publish.

Suggested sequence: open questions in `research.md` → `/research` fills evidence → draft policy/terms → `/legal-document-review` → fix discrepancies → approve → publish paths in product decisions.

---

## Engineering (when code lands)

| | |
|---|---|
| **Open** | Spec under `specs/` if any; otherwise the files you will change |
| **Write** | Small diffs; architecture trade-offs in `docs/adr/` |
| **Skill** | Repo/test skills as needed (`/tdd`, `/diagnosing-bugs`, …) |

**Decision tip:** Same context diet—no whole-repo tours. Prefer Grep, then ranged reads, then edit.
