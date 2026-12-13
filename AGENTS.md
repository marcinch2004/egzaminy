# egzaminy.net — Agent Instructions

## Project

egzaminy.net is a Polish educational platform
helping 8th-grade students prepare for the
mathematics exam.

Read `docs/product/product-context.md` for
product details when relevant.

## Document map

Create files under these paths when content exists.
Do not invent empty stubs.

| Area | Path |
|---|---|
| Product truth | `docs/product/product-context.md` |
| Product decisions (lightweight) | `docs/product/decisions.md` |
| Backlog (tickets/tasks) | `docs/product/backlog.md` |
| Task board for the approved homepage (`prototype/homepage-plansza/`) | `docs/product/backlog-homepage-plansza.md` |
| Roadmap (when written) | `docs/product/roadmap.md` |
| Approved homepage copy | `docs/design/homepage-content.md` |
| Design system (visual rules, tokens) | `DESIGN.md` |
| Product summary for impeccable | `PRODUCT.md` |
| Page layout rules (homepage and subpages) | `DESIGN.md` → Layout |
| Older layout spec (`homepage-illustrated`) | `docs/design/design-direction.md` |
| Visual references | `docs/design/visual-references.md` |
| UX decisions (when written) | `docs/design/ux-decisions.md` |
| Design assets | `docs/design/references/` |
| Business (when written) | `docs/business/` |
| Legal (when written) | `docs/legal/` |
| Agent workflow notes (when written) | `docs/agents/` |
| ADRs (when written) | `docs/adr/` |
| Research sources (when written) | `research/sources.md` |
| Feature specs (when written) | `specs/` |
| What to complete or confirm when the design joins the app | `specs/2026-12-13-integracja-z-aplikacja.md` |
| Glossary (when terms stabilize) | `GLOSSARY.md` |
| Homepage prototype | `prototype/homepage-plansza/` |

## Sources of truth

- Approved documentation takes precedence
  over conversational suggestions.
- Never modify approved homepage copy
  without explicit permission.
- Record important new decisions in
  `docs/product/decisions.md`.
- Lasting architecture or system trade-offs
  go in `docs/adr/`.
- Distinguish established facts from
  assumptions and proposals.
- Do not treat a model summary as a
  substitute for a cited source: put
  citations in the research file and
  work from that file.

## Working principles

- Context diet: one primary doc from the map
  unless a second is clearly needed; prefer Grep
  or ranged reads; write durable notes to the
  area path, then continue from the file.
- Research before making external factual claims.
- Prefer primary sources for legal research.
- Ask questions only when decisions materially
  affect the result.
- Do not modify unrelated files.
- Prefer small, reviewable changes.
- Never access secrets or personal student data
  unless explicitly authorized and necessary.

## Skills and research paths

Use `/research` for primary-source investigation;
save under `research/` or the area folder already
in use (privacy drafts:
`docs/privacy policy and terms of service/`).
For policy/terms discrepancy review, use
`/legal-document-review`. Before a fresh chat on
the same thread of work, use `/handoff`.
See `docs/agents/workflow-by-area.md` for which
path and skill to pick by work area.
Product discovery runs through the factory:
`docs/agents/product-factory.md` (workflows,
evidence labels, test gate, dashboard).

Repo skills live in `.cursor/skills/`
(`.claude/skills` is a symlink to it):
`factory-discover`, `factory-evaluate`,
`factory-challenge`, `factory-review`,
`legal-document-review`,
`illustration-direction`,
`plain-english-prompt`, `impeccable`
(design critique and polish; its
subagents live in `.claude/agents/` and
`.cursor/agents/`; installer updates
must not replace the symlink). `/research`,
`/handoff`, `/grill-me` and `/prototype`
are the owner's global skills, not in the repo.

## Workflow

1. Understand the task and relevant context.
2. Identify unresolved decisions.
3. Research or plan as needed.
4. Present significant choices for approval.
5. Modify only authorized artifacts.
6. Verify results and summarize changes.

## Approve → commit

Applies to every agent (Cursor, Claude Code).
When the owner says **approve**, **zatwierdzam**,
**commit this**, or clearly accepts the work:

1. Bump the prototype version in
   `prototype/homepage-plansza/styles.css`
   (`:root --proto-ver`): add `0.01`
   (`"0.8"` → `"0.81"` → `"0.82"` …); two
   decimals past tenths, one decimal for exact
   tenths (`1.0`); if the result would be `8.50`,
   write `9.0`, then continue `9.01`, …
   The same bump applies to every commit an
   agent makes in this repo.
2. Stage only the approved files plus the bump;
   never unrelated, `.scratch/`, `.env*`,
   credentials or student data.
3. Commit with a concise "why" message; never
   `--no-verify` / `--no-gpg-sign`.
4. Do not push unless explicitly asked. After a
   commit touching the plansza homepage or
   the Pages workflow, remind that Pages
   rebuilds only after pushing `main`.

## Factory dashboard

When the owner says **start dashboard**: if port
`8765` is not already serving it, run
`python3 tools/factory-dashboard/server.py` in
the background from the repo root, reply with
`http://127.0.0.1:8765`, do not commit. Resolve
`#N` references via `/api/items` (`byNumber`).
Homepage-plansza tasks (`HP-N`) have their own
board at `/homepage-plansza`; resolve them in
`docs/product/backlog-homepage-plansza.md`.
Items flagged **stale** have contradictory
fields; fix them in the source markdown.

## Domain guidance

Business: prioritize realistic, sustainable
strategies suitable for a small team.

Legal: draft and review, but never represent
AI output as professional legal clearance.
When reviewing policies or terms, use
`/legal-document-review`.

Design: never add one-off page styles. Every
visual style comes from the design system; if
something is missing, discuss it with the owner,
add it to `DESIGN.md` and the shared
`styles.css`, then use it ("The System First
Rule"; homepage-only elements may stay in
`home.css` if `DESIGN.md` describes them). Follow the design system in
`DESIGN.md` (page layout: its Layout section,
the same for the homepage and subpages); build new
public views on the design system in
`prototype/homepage-plansza/` (tokens,
grid, components in `styles.css`—e.g. prose
lists use `.list`). Avoid generic layouts;
preserve approved copy.

Engineering: follow repository-specific
instructions, tests and architecture.
