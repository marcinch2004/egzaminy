# AI Product Discovery & Design Factory Playbook

## Purpose

This playbook defines a lightweight, manually triggered product discovery factory for this repository.
It supports product thinking, research, UX exploration, and design decision support before implementation in the application repository.

## Scope And Guardrails

- Fact: Approved homepage copy lives in `docs/design/homepage-content.md` and must not be edited without explicit approval.
- Fact: Product truth lives in `docs/product/product-context.md`.
- Fact: Design direction lives in `docs/design/design-direction.md` and `docs/design/visual-references.md`.
- Fact: Product decisions are logged in `docs/product/decisions.md`.
- Rule: No automatic publish/deploy actions.
- Rule: No autonomous product decisions without owner approval.
- Rule: No invented statistics, competitor features, or user research findings.
- Rule: Legal review outputs are preliminary and not professional legal clearance.

## Operating Model

Use one orchestrator and four specialist passes as needed.

1. Product Lead (main agent — Cursor or Claude Code): intake, scoping, synthesis, recommendation.
2. DiscoveryResearchPod: opportunities, assumptions, alternatives, smallest experiment.
3. SEOGrowthPod: search intent, content opportunities, landing page hypotheses.
4. UXDesignPod: UX flows, IA clarity, trust points, design and design-system consistency.
5. IndependentChallenger: critique of assumptions, complexity, evidence quality, opportunity cost.

## Evidence Labeling Standard

Every non-trivial claim must be explicitly labeled with one of:

- `VerifiedFact`
- `DirectObservation`
- `ResearchFinding`
- `Hypothesis`
- `Opinion`
- `OpenQuestion`

## Recommendation States

- `explore`
- `experiment`
- `prioritize`
- `defer`
- `reject`

## Core Workflow (Manual Trigger)

1. Define the question and intended decision.
2. Select one primary source-of-truth document first.
3. Gather evidence and label claims.
4. Produce idea/review card from template.
5. Run independent challenger pass.
6. Recommend one state (`explore`/`experiment`/`prioritize`/`defer`/`reject`).
7. Persist outputs in repository memory files.
8. Record accepted product decisions in `docs/product/decisions.md`.

## Workflow Catalog

1. Proactive opportunity discovery
2. Evaluate owner-proposed idea
3. Competitor and market research
4. SEO and content opportunity research
5. UX review (prototype behavior only)
6. User journey exploration (parent vs student)
7. Design review against direction
8. Design-system review
9. New page discovery and planning
10. Periodic product review

## Storage Map (Persistent Memory)

- Active opportunities: `docs/product/opportunities.md`
- Idea cards under consideration: `docs/product/ideas/`
- Experiments backlog and outcomes: `docs/product/experiments.md`
- Rejected/deferred ideas with rationale: `docs/product/rejections.md`
- Tickets and tasks (prototype/pages): `docs/product/backlog.md`
- Parent and student journeys: `docs/design/user-journeys.md`
- UX decisions: `docs/design/ux-decisions.md`
- Research source index: `research/sources.md`

## Integration Policy

### Essential now

- Cursor `WebSearch`/`WebFetch` for baseline research.
- Browser tools + screenshots for observed UX review.
- Lighthouse + accessibility checks for objective quality signals.
- Local Playwright only when repeated UX checks are needed.

### Optional next

- Google Search Console (post-launch, verified property).
- Google Analytics / GA4 (consent-compliant setup only).
- Google Trends (directional signal).
- Free keyword tools (idea expansion only).
- Figma MCP only if design process shifts to Figma-first.

### Not recommended now

- Paid SEO suites before stable content cadence and clear acquisition loop.
- Heavy automation before manual workflow proves repeatable.

## Prompt Starters

Use these to trigger the factory manually:

- "Run proactive discovery for the next two weeks, constrained to low-effort opportunities for parents."
- "Evaluate this idea using the idea-card template and include a challenger pass."
- "Run a UX review of the current homepage from a parent perspective using browser screenshots."
- "Identify Polish SEO opportunities for diagnosis intent without inventing volumes."
- "Run monthly product review and propose the smallest reversible experiments."

## Definition Of Done For A Discovery Run

- Evidence is labeled and traceable.
- Assumptions are explicit and testable.
- At least one cheaper/simpler alternative is evaluated.
- Recommendation state is explicit and justified.
- Outcome is persisted in the right file/path.
- Any approved decision is logged in `docs/product/decisions.md`.
