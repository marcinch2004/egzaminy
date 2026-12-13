# Skill map comprehension without interaction

- `ResearchDate:` 2026-11-29
- `Ticket:` docs/product/backlog.md — 2026-11-29 [Ticket] Czy rodzic rozumie mapę umiejętności bez klikania
- `Prototype:` prototype/skill-map-vignette/ (separate; does not modify homepage-illustrated)
- `Area:` UX / design

## Question

What could replace or reframe the current homepage skill-map section so a parent understands “why we return to basics” **without** hover, click, or relying on motion alone?

## Current solution (fact)

In `prototype/homepage-illustrated/`:

- Full-bleed navy section `#mapa` with 9 nodes on an axis, arcs = prerequisites, coral dashed return Procenty → Ułamki.
- Legend of three states; `sr-only` node list; focus autoplay tour; continuous runner on the return loop.
- No primary CTA inside the section (only `arrow-link` “Zobacz zakres materiału”).

Product truth (`docs/product/product-context.md` §6): dependencies + return to foundations after difficulty. Design rule: map shows **relations**; section 02 already shows **levels** — do not merge.

## Alternatives surveyed

### A. Full dependency / skill tree (close to today)

| Example | URL |
|---|---|
| Parrhesia | https://parrhesia.io/ |
| Mindoly skill tree | https://mindoly.app/features/skill-tree |
| roadmap.sh (static map) | https://roadmap.sh/frontend |
| Khan Knowledge Map (removed) | https://support.khanacademy.org/hc/en-us/community/posts/360027982751-What-happened-to-the-knowledge-map |

**Takeaway:** Dense graphs show territory; casual viewers often fail to extract “what this means for learning next.” Khan removed the Knowledge Map for linear/course mastery views.

### B. Linear guided path (review as forward progress)

| Example | URL |
|---|---|
| Duolingo path redesign | https://blog.duolingo.com/new-duolingo-home-screen-design/ |
| Efficacy report | https://duolingo-papers.s3.amazonaws.com/reports/Duolingo_whitepaper_language_read_listen_write_speak_2024.pdf |

**Takeaway:** Clear “what next”; review interleaved so going back does not feel like failure. Flattens prerequisite causality — weak as a full replacement for §6 differentiator.

### C. Mastery grid / pie (status without edges)

| Example | URL |
|---|---|
| Khan mastery grid | https://support.khanacademy.org/hc/en-us/articles/18735142028045-Update-New-mastery-progress-visualization-on-Course-and-Unit-pages |
| ALEKS Pie | https://www.aleks.com/about_aleks/ |
| ALEKS parent tour | https://www.aleks.com/independent/parents/tour_print |

**Takeaway:** Parent-clear “where are we?” Already owned by section 02 (ring + bars). Using this in §03 would duplicate levels and drop dependencies.

### D. Annotated causal vignette / guided caption beats

| Example | URL |
|---|---|
| Flourish scrollytelling | https://flourish.studio/blog/scrollytelling-examples/ |
| Brilliant assessments / skill graph under the hood | https://brilliant.org/assessments/ |
| Brilliant about (reductive UI) | https://brilliant.org/about/ |

**Takeaway:** One insight per beat; permanent captions steer the eye. Rich graph can exist; marketing UI tells one story.

### E. Separate method page

Depth channel later; does not fix first-pass §03 comprehension unless the homepage vignette also works.

## Recommendation

**Annotated causal vignette on the existing map visual language (D).**

Keep navy plane + Procenty → Ułamki return as the hero. Mute the rest as context. Make a **3-beat story** readable without interaction:

1. Stuck higher up (Procenty — Warto powtórzyć)
2. Return to foundation (Ułamki)
3. Then continue (adaptation / daily session)

Autoplay/runner may reinforce; they must not be the only carrier of meaning.

### Why

- Fact: Khan and Duolingo abandoned dense skill maps for casual “what next” comprehension.
- Fact: ALEKS pie answers coverage, not prerequisite return — and §02 already covers levels.
- Fact: Product differentiator is dependency + return to basics.
- Proposal: Captioned vignette keeps design-direction arcs while fixing the ticket hypothesis.
- Assumption: Parents need a causal sentence more than a complete topology on first view.

### Not recommended as §03 replacement

- Duolingo-style path alone (loses prerequisite story).
- ALEKS pie / Khan grid alone (duplicates §02).
- More autoplay / hover only (fails “without interaction”).

## Validation

Ask 3–5 parents with a screenshot of the vignette prototype (no coaching): „Co ta mapa mówi o nauce dziecka?” Score mentions of (a) foundations/dependencies, (b) returning when stuck, (c) focus instead of restarting everything. If fewer than half hit (b), iterate captions before merging into homepage-illustrated.

## Redesign lab (2026-11-29)

Throwaway multi-variant prototype: `prototype/skill-map-redesign/?variant=A|B|C|D|E`.

UX review (2 passes): `prototype/skill-map-redesign/UX-REVIEW.md`.

| Variant | Role | Pass-1 total |
|---|---|---:|
| A Historia luki | muted 9-node map + beats | 22 |
| B Scenariusz sesji | 3-frame storyboard | 20 |
| C Mechanizm adaptacji | method essay | 18 |
| D Łańcuch | HTML chain (best base) | **25** |
| E Teza + łańcuch | D-led hybrid after iteration | **27** (pass 2) |

**Verdict:** Ship candidate for parent micro-test is **E**. Do not merge into `homepage-illustrated` until owner decides whether the §03 level legend stays (conflicts with dependency job) and micro-test hits return-when-stuck.

## Durable artifacts

- This file
- `prototype/skill-map-vignette/` — first vignette experiment
- `prototype/skill-map-redesign/` — redesign lab + UX review; **does not change** `prototype/homepage-illustrated/`
- Sources indexed in `research/sources.md`
