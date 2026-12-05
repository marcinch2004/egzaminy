---
name: factory-evaluate
description: Product Factory idea evaluation for egzaminy.net — turn an owner-proposed idea or an opportunity into an idea card with evidence labels, alternatives, a challenger pass and one recommendation state, saved under docs/product/ideas/. Use when the owner says "oceń pomysł", "evaluate this idea", or asks to turn opportunity #N into an idea card.
---

# Factory: evaluate an idea

Process and vocabulary: `docs/agents/product-factory.md`.

1. **Frame.** Restate the idea in 2–3 sentences, audience and the decision it should unlock. Ask only if the audience or constraint is unknown and changes the answer.
2. **Check memory.** Grep `docs/product/rejections.md`, `docs/product/ideas/`, `docs/product/decisions.md` for similar ideas; cite them.
3. **Fill the card.** Copy `docs/agents/templates/idea-card-template.md` to `docs/product/ideas/YYYY-MM-DD-short-title.md`. Every claim carries a label; at least two alternatives, one of them cheaper or "do nothing".
4. **Challenger.** Run the `factory-challenge` checklist on your own card and fill section 16. Change the recommendation if the challenge lands.
5. **Recommend one state.** `explore` / `experiment` / `prioritize` / `defer` / `reject`. `prioritize` requires `LinkedExperiment:` or `NoExperimentBecause:`; if you propose an experiment, add it to `docs/product/experiments.md` as `planned`.
6. **Persist outcomes.** `OwnerDecisionNeeded: yes` until the owner decides. On defer/reject, also add an entry to `docs/product/rejections.md` with what would reopen it. On approve, log in `docs/product/decisions.md`.

Chat summary: recommendation + 5 bullets + next action. Approved copy (`docs/design/homepage-content.md`) stays untouched unless the owner explicitly allows it.
