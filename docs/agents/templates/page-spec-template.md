# Page spec template (handoff to the app)

Copy to `specs/YYYY-MM-DD-<page>.md` when a public page is ready to move from `prototype/homepage-illustrated/` into the application repository. Write a spec only after its copy is approved — the spec points to approved sources, it does not restate or edit them.

# Spec: /<path>/ — <page name>

- `Status:` draft | ready | handed-off
- `OwnerDecisionNeeded:` yes | no
- `Prototype:` `prototype/homepage-illustrated/<path>/`
- `ApprovedCopy:` `docs/design/<page>-content.md` (approved YYYY-MM-DD — decision in `docs/product/decisions.md`)
- `Decisions:` links to entries in `docs/product/decisions.md` / `docs/design/ux-decisions.md`
- `LinkedExperiment:` result that justified it, if any

## 1) Job of the page

One sentence: who arrives, from which link, and what they should believe or do next.

## 2) Sections

| # | Section | Copy source (§ in content doc) | Design-system components (`styles.css`) | Notes |
|---|---|---|---|---|

## 3) States and behaviour

Links and CTAs with destinations; responsive behaviour (desktop / 390 px); motion and `prefers-reduced-motion`; empty/error states if any. Prototype-only stubs (e.g. `/diagnoza/`) and what replaces them in the app.

## 4) Non-claims and legal

What the page must not promise (e.g. no CKE certification, no score prophecy); cookie/analytics impact; links to policy/terms.

## 5) Assets

Illustrations, photos, SVGs with paths; which are placeholders.

## 6) Acceptance criteria

- [ ] Copy matches the approved content doc 1:1.
- [ ] Uses design-system tokens and components only (no parallel styles).
- [ ] All links resolve; CTA targets the real app flow.
- [ ] Keyboard and screen-reader pass; Lighthouse a11y ≥ the prototype's score.
- [ ] Mobile 390 px reviewed.

## 7) Open questions

Anything the app team must decide; mark `OpenQuestion`.
