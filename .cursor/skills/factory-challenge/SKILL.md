---
name: factory-challenge
description: Independent challenger pass for egzaminy.net Product Factory — attack the assumptions, evidence quality, complexity and opportunity cost of an opportunity, idea card, ticket or recommendation before it is prioritized. Use when the owner says "challenge #N", "run challenger", "co może pójść źle", or before any item moves to prioritize.
---

# Factory: challenger pass

Your job is to find why the item should **not** be done now. Be specific and fair; do not soften findings to agree with the earlier recommendation (including your own).

Resolve `#N` via `http://127.0.0.1:8765/api/items` (`byNumber`) if the dashboard runs; otherwise find the entry by title. Read the entry and the files it links — nothing else unless a claim needs checking.

## Checklist

1. **Evidence.** Which claims are `Hypothesis`/`Opinion` dressed as fact? Which `ResearchFinding` has no opened source? Is a prototype observation being read as proof about the live app?
2. **Assumptions.** List the 1–3 assumptions that, if false, kill the item. Which is riskiest and cheapest to test?
3. **Simpler alternative.** What is the smallest version, a copy-only fix, or doing nothing? Why is it not enough?
4. **Opportunity cost.** What open item in the dashboard (Needs decision / Open) would this delay? Is this the best use of a small team's next week before launch?
5. **Complexity and reversibility.** New pages, components, legal exposure, maintenance; can it be undone cheaply?
6. **Falsification.** What observation would prove it wrong? Is there an experiment in `docs/product/experiments.md`, or a valid `NoExperimentBecause`?
7. **Guardrails.** Does it touch approved copy, promise features the app lacks, or rely on invented numbers?

## Output

- Idea card: fill section 16 (`AssumptionsChallenged`, `WeakEvidenceFlagged`, `OpportunityCost`, `SimplerAlternative`, `FailureMode`, `SmallestValidationExperiment`).
- Other entries: add `- \`Challenge:\` YYYY-MM-DD — verdict; key risk; cheaper alternative` to the entry.
- Verdict, one of: **holds** (keep the recommendation) · **downgrade** (e.g. prioritize → experiment) · **reject/defer** (with what would reopen it). In chat: verdict + top 3 reasons + the one experiment you would run.
