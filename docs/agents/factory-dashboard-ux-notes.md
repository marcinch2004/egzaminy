# Factory dashboard UX notes

Research-backed choices for the local product-factory dashboard (2026-11-29).

## Sources (patterns, not product claims)

- Decision queue as a human inbox: [Outcome — Decision Queue](https://outcome.com/docs/govern-and-operate/decision-queue)
- Review/triage queue pattern: [UX Patterns Guide — Review queue](https://uxpatternsguide.com/patterns/review-queue/)
- Opportunity/test pipeline boards: [Vistaly Roadmap](https://vistaly.com/docs/roadmap/overview), [Ideanote pipeline](https://ideanote.io/feature/pipeline-overview)
- Issue ids + copy affordance: Linear changelog (copy issue ID); common Jira “copy id” extensions
- View shortcuts / filters: Linear team issues (`1`/`2`/`3` views), Cordum/Automatos filter bars with URL persistence

## What we adopted

| Pattern | Why here |
|---|---|
| Default **Needs decision** view | Factory speed = owner decisions, not browsing closed history |
| Separate **Not now** vs **Completed** | Not now = deferred/rejected/cancelled (Vistaly-style); Completed = done + logged decisions; undecided stays in Needs decision |
| Stable **`#N`** + click-to-copy | Chat shorthand with the agent (`Challenge #2`) |
| **Copy prompt** per item | Paste-ready lines beat retyping titles |
| Bucket + kind **filter pills** | Same mental model as Linear/Cordum without a full kanban |
| Search + `R` refresh + sticky toolbar | Dense triage without leaving the list |
| URL query for filters | Bookmark a slice (e.g. open journeys only) |
| `byNumber` in `/api/items` | Agent can resolve `#N` without guessing titles |
| **Decide** dialog (`POST /api/decide`) | Owner writes reason + approve/complete/defer/reject; upserts fields in the source markdown entry |

## What we deliberately skipped

- Drag-and-drop kanban status edits (writes are explicit Decide actions only)
- Dual-write into `decisions.md` / `rejections.md` from the dialog (v1 updates the source entry only)
- Auto-refresh polling (manual `R` keeps load predictable)
- Multi-select bulk approve

## Label

- **Fact:** patterns above appear in the linked docs.
- **Proposal:** dashboard remains a thin inbox over markdown; Decide is limited in-place field writes, not a second product system.
