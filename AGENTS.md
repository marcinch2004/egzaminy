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
| Roadmap (when written) | `docs/product/roadmap.md` |
| Approved homepage copy | `docs/design/homepage-content.md` |
| Design direction | `docs/design/design-direction.md` |
| Visual references | `docs/design/visual-references.md` |
| UX decisions (when written) | `docs/design/ux-decisions.md` |
| Design assets | `docs/design/references/` |
| Business (when written) | `docs/business/` |
| Legal (when written) | `docs/legal/` |
| Agent workflow notes (when written) | `docs/agents/` |
| ADRs (when written) | `docs/adr/` |
| Research sources (when written) | `research/sources.md` |
| Feature specs (when written) | `specs/` |
| Glossary (when terms stabilize) | `GLOSSARY.md` |
| Homepage prototype | `prototype/homepage-illustrated/` |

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

## Workflow

1. Understand the task and relevant context.
2. Identify unresolved decisions.
3. Research or plan as needed.
4. Present significant choices for approval.
5. Modify only authorized artifacts.
6. Verify results and summarize changes.

## Domain guidance

Business: prioritize realistic, sustainable
strategies suitable for a small team.

Legal: draft and review, but never represent
AI output as professional legal clearance.
When reviewing policies or terms, use
`/legal-document-review`.

Design: follow approved art direction in
`docs/design/design-direction.md`; build new
public views on the design system in
`prototype/homepage-illustrated/` (tokens,
grid, components in `styles.css`—e.g. prose
lists use `.list`). Avoid generic layouts;
preserve approved copy.

Engineering: follow repository-specific
instructions, tests and architecture.
