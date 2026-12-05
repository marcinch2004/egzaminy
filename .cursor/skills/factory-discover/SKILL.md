---
name: factory-discover
description: Product Factory proactive opportunity discovery for egzaminy.net — find at most 3 evidence-labelled opportunities for parents or students and save them to docs/product/opportunities.md. Use when the owner asks for discovery, opportunities, "co dalej", or the monthly look for what to do next.
---

# Factory: discover opportunities

Goal: a few valuable, cheap opportunities — not a brainstorm list. Process and vocabulary: `docs/agents/product-factory.md`.

## Inputs

1. Ask only if missing and it matters: audience (parent / student), constraint (default: low effort, before public launch, no new in-app features).
2. Read `docs/product/product-context.md` (ranged reads, sections you need).
3. Before proposing, Grep `docs/product/opportunities.md`, `docs/product/rejections.md`, `docs/product/backlog.md` and `docs/product/decisions.md` for the topic. Do not re-propose rejected/deferred ideas without new evidence; say what was skipped as already owned.

## Gather evidence

- `DirectObservation`: the prototype `prototype/homepage-illustrated/` (links, CTAs, missing pages, mobile).
- `VerifiedFact`: product-context, approved copy, decisions.
- `ResearchFinding`: only from sources you actually opened; add them to `research/sources.md`.
- Never invent search volumes, competitor features, statistics or user research.

## Output — max 3 entries

Write each entry at the top of "Active opportunities" in `docs/product/opportunities.md`, using the file's entry template exactly (`Status: proposed`, `OwnerDecisionNeeded: yes`, `LabelsUsed`). For each, name one cheaper alternative and the cheapest way to learn (candidate experiment). Do not set `prioritize` — that needs the owner, a challenger pass (`factory-challenge`) and the test gate.

In chat: 3 lines per opportunity (problem · evidence strength · next action) + which one you would challenge first. Do not commit; wait for "zatwierdzam".
