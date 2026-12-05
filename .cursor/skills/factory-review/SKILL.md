---
name: factory-review
description: Periodic (monthly or before a launch step) Product Factory review for egzaminy.net — clean stale and untested entries, surface the decisions the owner owes, and propose the smallest next experiments. Use when the owner asks for a monthly review, "przegląd factory", "posprzątaj backlog", or the dashboard shows stale / brak testu tags.
---

# Factory: periodic review

Process and vocabulary: `docs/agents/product-factory.md`.

## 1. Read the state

Use the dashboard API rather than reading every file: `http://127.0.0.1:8765/api/items` (start it per `AGENTS.md` if needed) or `python3 -c "import sys; sys.path.insert(0,'tools/factory-dashboard'); import parse, json; print(json.dumps(parse.collect_all(), ensure_ascii=False))"`. Note `counts`, `staleCount`, `missingExperimentCount`, and items in `needs_decision`.

## 2. Hygiene (propose, then edit after the owner agrees)

- **⚠ stale** (`warnings`): fix the contradiction in the source markdown — usually the status lags a logged decision or a shipped change; check `git log` and `docs/product/decisions.md` before changing anything.
- **brak testu** (`missingExperiment`): propose an experiment for `docs/product/experiments.md` or a one-line `NoExperimentBecause:`. Never invent the owner's reason; offer a draft.
- `planned`/`running` experiments without a result for > 2 weeks: ask whether to run, cancel or re-scope.
- Done work still `prioritized`: propose `completed`.

## 3. Report (short)

1. Decisions the owner owes (by `#N`), oldest first.
2. Hygiene changes proposed / made.
3. Top 3 open opportunities and what blocks each.
4. 1–3 smallest next experiments.
5. Items ready for an app spec (`specs/`, template `docs/agents/templates/page-spec-template.md`).

Record approved outcomes in `docs/product/decisions.md`. Do not commit without "zatwierdzam".
