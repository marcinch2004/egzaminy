# Plan: Decide on #N form

Status: implemented  
Date: 2026-11-29

## Goal

From the factory dashboard, decide on an item with a short written reason and one of four actions: **approve**, **complete**, **defer**, **reject**. Markdown stays source of truth; the dashboard becomes a thin writer for those fields only. No new `decision` / `decission` status.

## Why this shape

- **Fact:** Needs decision items already carry `OwnerDecisionNeeded`, `Status`, and sometimes `Decision` / `Reason` in markdown (`user-journeys.md`, opportunities, ideas, etc.).
- **Fact:** Queues are derived from those fields in `tools/factory-dashboard/parse.py`.
- **Proposal:** Owner can write the decision in the UI without inventing a parallel workflow; chat + Copy prompt remain available.

## Action → file field mapping

| Action | Updates on the source entry | Resulting queue |
|---|---|---|
| **Approve** | `OwnerDecisionNeeded: no`; ideas → `Status: approved`; others → `Status: prioritized` | Completed (ideas) or Open (tickets/opportunities) |
| **Complete** | `OwnerDecisionNeeded: no`; `Status: completed` | Completed |
| **Defer** | `OwnerDecisionNeeded: no`; `Status: deferred`; `Decision: deferred`; `Reason:` from form | Not now |
| **Reject** | `OwnerDecisionNeeded: no`; `Status: rejected`; `Decision: rejected`; `Reason:` from form | Not now |

Also upsert an `OwnerNote:` line with the form text (date-stamped) so the comment is visible on the next parse.

**Identity:** do not rely on `#N` alone for writes (numbers reshuffle after moves). API accepts `path` + `title` (exact `###` / idea heading). UI still shows `#N` for humans.

**Out of v1:** appending new sections to `docs/product/decisions.md` / `docs/product/rejections.md`. In-place field updates on the source entry are enough for tickets in `docs/design/user-journeys.md` and other logs. Dual-write can be a later “Also log to …” checkbox.

```mermaid
flowchart LR
  ui[Decide_dialog]
  api["POST /api/decide"]
  md[Source_markdown]
  reload[GET /api/items]
  ui --> api --> md --> reload --> ui
```

## Backend

Add write helpers (e.g. `tools/factory-dashboard/decide.py`):

1. Resolve `repo_root() / path`; reject paths outside `docs/`.
2. Locate section by exact `### {title}` (dated logs) or whole idea file (H1 / stem).
3. Upsert backtick fields (`- \`Key:\` value`), creating the line after the heading if missing.
4. Return `{ ok, … }` or an error string.

Extend `tools/factory-dashboard/server.py`:

- `POST /api/decide` JSON body: `{ path, title, action, note }`
- Validate `action ∈ {approve, complete, defer, reject}`
- Require non-empty `note` for defer/reject; allow empty note for approve/complete
- Server already binds `127.0.0.1` (localhost-only)

## Frontend

In `tools/factory-dashboard/static/index.html` + `styles.css`:

- **Decide** button on items in **Needs decision** (and optionally Open)
- Dialog: `#N` + title, textarea “Your decision / reason”, four action buttons
- On success: toast, close dialog, reload `/api/items`
- On failure: show error in dialog
- Keep **Copy prompt** for chat-based decisions

## Docs to update when implementing

- `docs/agents/product-factory.md` (formerly the quick manual) — dashboard decide vs chat
- `docs/agents/factory-dashboard-ux-notes.md` — limited in-place writes allowed; dual-write still skipped

## Verification

1. Defer a Needs decision ticket with a note → Not now; markdown fields updated
2. Complete another → Completed
3. Invalid path / missing section → API 400, no file change
4. Restart dashboard so the new POST route loads

## Implementation todos

1. Add `decide.py`: path-safe section field upsert for approve/complete/defer/reject + `OwnerNote`
2. Wire `POST /api/decide` in `server.py`
3. Decide dialog in the UI; reload after success
4. Document in quick manual + UX notes
