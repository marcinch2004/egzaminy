# Idea: Figurative illustrations on `/o-nas/` vs text-first

## Metadata

- `Date:` 2026-11-30
- `Owner:` Marcin
- `Status:` draft
- `RelatedOpportunity:` `docs/product/opportunities.md` — 2026-11-30 — `/o-nas/`: kto prowadzi serwis i jak powstają zadania

## 1) Problem Or Opportunity

Parents land on `/o-nas/` from an illustrated homepage (§06 “Poznaj nas…”). The draft about page is **text-first** (no figurative art). Question: add ink/cobalt figurative illustrations (same language as homepage) to reinforce brand and emotional trust, or keep the page deliberately calm and copy-led?

## 2) Target Audience

Parents first (buyer / trust evaluator). Students secondary or incidental.

## 3) User Need

Need a credible answer to “who is behind this for my child?” and “how is learning prepared?” — not a prettier marketing surface. Visual continuity may help recognition after the homepage, but the job of the page is operator + method + bounds clarity.

## 4) Supporting Evidence

- `VerifiedFact:` Design direction §14 — figurative illustrations (student, parent, desk, books) are part of the approved homepage system; role is to **support** sections, not replace product specimens; new figurative scenes must follow `.cursor/skills/illustration-direction/`.
- `VerifiedFact:` Opportunity for `/o-nas/` frames the page as a **trust** destination (who/why/how material is prepared), distinct from `/zakres-materialu/` (CKE scope). Next action there is **owner copy review**, not visual expansion (`docs/product/opportunities.md`).
- `VerifiedFact:` `docs/design/o-nas-content.md` is **draft**, not approved (unlike `homepage-content.md`).
- `VerifiedFact:` Product context — parents fear ineffective / untrustworthy exam promises; creators are a **small team**; choices should favor reuse and low maintenance.
- `DirectObservation:` Prototype `prototype/homepage-illustrated/o-nas/` has no figurative `<img>` / scene art — only index glyphs, typography, lists, CTAs; copy columns capped (~38–40rem).
- `DirectObservation:` Homepage already carries figurative brand signal before the about link: §06 uses `girl-learning-steps-animated.svg`; final CTA uses `student-desk-diagnosis.png`; plan/steps area uses sitting student art. Parent who clicks “Poznaj nas…” has already seen the illustration language.
- `DirectObservation:` No durable **O nas UX/content or design review** file was found in `docs/` (sessions A/B from the audit plan were recommended in chat but not persisted). This card cannot lean on a completed O nas review beyond opportunity + prototype observation.
- `Hypothesis:` Reusing one existing scene (e.g. desk / evening study) next to §02 “Wieczór przed sprawdzianem” would feel continuous without inventing characters.
- `Hypothesis:` Adding new figurative work before copy approval risks rework if tone, length, or section order changes.

## 5) Key Assumptions

- `Hypothesis:` Brand continuity from homepage → about page increases trust enough to justify art placement work.
- `Hypothesis:` Parents scanning `/o-nas/` get more trust from specific claims (who we are, bounds, method) than from another figurative scene they already saw upstream.
- `OpenQuestion:` After copy is approved, does any section still feel “empty” or cold on desktop without art, or does text-first read as serious/trustworthy?
- `OpenQuestion:` If art is added, can it be **100% reuse** of existing assets, or does the story demand a new pose/scene (skill cost)?

## 6) Proposed Solution

Add figurative illustrations in the homepage ink/cobalt language to key `/o-nas/` sections (candidate: hero and/or §02 story), reusing existing characters/scenes via the illustration skill — **no new characters** invented outside that skill.

## 7) Alternative Solutions

1. **Keep text-first** (current draft): rely on typography, index glyphs, and homepage art for brand; spend effort on approving and tightening copy.
2. **Reuse-only, one placement:** after copy lock, place a single existing asset (e.g. desk or steps) beside §02 only — S effort layout experiment, no new drawing.
3. **Structural polish without figures:** improve scan hierarchy, line length, and CTA/secondary-link clarity (already partly addressed for `.arrow-link`) before any art.

## 8) Expected User Value

Slightly stronger emotional recognition and “same brand as homepage” continuity; possible warmth for the parent-origin story. Unclear incremental trust vs clear who/method/bounds prose.

## 9) Expected Business Value

Low direct conversion lift expected; mainly brand coherence and polish. Does not unblock diagnosis CTA or close legal/product gaps. Competes with higher-ROI pre-launch work (copy approval, diagnosis bridge honesty, scope page).

## 10) Estimated Effort

- `Effort:` S if reuse-only layout · **M** if new poses/scenes via illustration skill · L if multi-section original art
- `Why:` Constraint forbids inventing characters casually; skill-compliant new scenes are real art + review cost for a small team. Layout-only reuse is cheaper but still needs desktop/mobile composition decisions.

## 11) Risks And Disadvantages

- Polish before substance: illustrating draft copy wastes cycles if sections rewrite.
- Opportunity cost vs approving `/o-nas/` copy, diagnosis access honesty, and other trust pages.
- Redundancy: parent already saw figurative language on homepage §06/CTA.
- Doc/system tension: design-direction §06 still says homepage “Dlaczego…” is the calmest section “bez grafiki,” while the prototype already has art there — about-page art could amplify “everything illustrated” without a clear rule for when trust pages stay text-first.
- New scenes risk canon drift if the skill is skipped.

## 12) Confidence Level

- `Confidence:` medium on **defer** · low that illustrations are the bottleneck for parent trust on this page
- `Rationale:` Evidence is strong that the page’s open work is **copy/trust content**; evidence that missing figurative art harms parents is weak / untested. Continuity argument is plausible but secondary.

## 13) Suggested Validation Method

Do **not** commission new art yet. Sequence:

1. Approve (or rewrite) `o-nas-content.md`.
2. Optional lightweight A/B mock: text-first vs same copy + **one reused** existing illustration in §02 — owner gut-check only (no metrics required pre-launch).
3. Only if the reuse mock clearly wins, consider a skill-led new scene.

## 14) Success Criteria

- Parent can answer who/method/bounds without needing art.
- If art ships: 100% skill-compliant; preferably reused assets; no new characters without explicit skill work; mobile does not push CTA below a decorative fold.
- No delay to copy approval or diagnosis-path honesty work.

## 15) Recommendation

- `RecommendationState:` defer
- `Reason:` The about page’s open problem is **unapproved trust copy**, not missing figurative art. Homepage already supplies the illustration language before the click. For a small team, inventing or even carefully producing new scenes is premature; revisit **after** copy lock, starting with a reuse-only mock — not a multi-illustration build. Not a reject: continuity via one reused asset may still earn a place later.

## 16) Challenger Pass (Required)

- `AssumptionsChallenged:` “Parents need figurative art on `/o-nas/` for trust” — trust brief in the opportunity is about **operator + method**, which text carries; art is optional warmth. “Same language as homepage” does not imply every subpage must be illustrated — homepage already illustrated the emotional beat.
- `WeakEvidenceFlagged:` No persisted O nas UX/design review findings; no parent observation that the draft feels cold or unfinished because of missing art. Continuity benefit is `Hypothesis` only.
- `OpportunityCost:` Time on illustration/layout vs finishing approved about copy, diagnosis access alignment, and higher-confidence trust work already marked explore/prioritize.
- `SimplerAlternative:` Keep text-first until copy is approved; if continuity still feels thin, place **one existing** asset next to §02 (reuse-only) — no new characters.
- `FailureMode:` Ship new art on draft structure → rewrite copy → re-crop or redraw; or add decorative figures that compete with dense trust claims (bounds, non-CKE method disclaimer) and make the page feel like marketing fluff.
- `SmallestValidationExperiment:` After copy approval, 30–60 min layout mock: §02 with vs without `desk.svg` / `student-desk-diagnosis.png` (existing). Owner decide keep/drop; no skill run unless reuse fails and a new scene is explicitly requested.
