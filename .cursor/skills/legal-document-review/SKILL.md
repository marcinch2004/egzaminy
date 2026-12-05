---
name: legal-document-review
description: Preliminary review of egzaminy.net privacy policy, terms of service (regulamin) and cookie notice — triangulate legal requirements (primary sources), verified product behaviour and document coverage, then list discrepancies with citations. Use when the owner asks to review, check or compare polityka prywatności, regulamin, cookies/GA4 consent or similar documents, or before publishing them.
---

# Legal document review

**This is a drafting aid, not legal clearance.** Every output says so and ends with what needs a lawyer.

## Sources of truth (in this order)

1. Working drafts: `docs/privacy policy and terms of service/` — `polityka prywatności.md`, `regulamin serwisu.md`, `cookies-ga4-wdrozenie.md` (mirror to `docs/legal/` once stable).
2. Cited legal notes and decided product facts: `research.md` in the same folder (sections "Decided answers", "Legal / compliance notes", "Open questions", "Sources").
3. Product behaviour: `docs/product/product-context.md`, `docs/product/decisions.md`, the prototype. What is not verified there is **Do sprawdzenia** — never assume app behaviour.

## Rules

- Legal requirements come only from primary sources: EUR-Lex (RODO/GDPR), ISAP / Dziennik Ustaw (Polish statutes), UODO and EDPB guidance. Cite act + article + URL. If `research.md` lacks a citation you need, run `/research` (or research directly) and add it there first, then review from the file.
- Do not invent statutes, article numbers, deadlines, operator data or processors. Unknown stays unknown.
- Do not edit the drafts during the review; propose fixes. Edit only after the owner approves.
- No personal data of real users or students in examples.

## Steps

1. **Scope.** Which document(s), and for which launch stage (public homepage only vs app with accounts — see the checklist in `research.md`).
2. **Requirement map.** For each obligation in scope: requirement · source citation · applies now? (yes / no / depends on open question).
3. **Behaviour map.** For each data flow the documents describe or should describe (diagnosis in browser + server, parent account, cookies/GA4, processors, deletion, automated assessment): verified fact / user-provided fact / unknown.
4. **Coverage check.** For every requirement × behaviour pair, does the document cover it correctly? Also flag statements in the document that the product does not do (over-promising), and inconsistencies between policy, terms and cookie notice.
5. **Write the review** to `docs/privacy policy and terms of service/review-YYYY-MM-DD.md`:

| # | Severity (blocker / important / minor) | Document § | Issue | Requirement + citation | Product fact (label) | Proposed fix |
|---|---|---|---|---|---|---|

   Then: open questions that block final text (link to `research.md` "Open questions"), and a "For a lawyer" list.
6. **Chat summary:** count by severity, top 3 blockers, file path. Product decisions that follow (e.g. operator identity, consent UI) go to `docs/product/decisions.md` only after the owner approves.
