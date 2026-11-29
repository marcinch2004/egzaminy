# UX review — skill-map redesign (§03)

- **Date:** 2026-11-29
- **Reviewer role:** senior UX research + UI critique (parent buyer, math exam prep)
- **Artifacts:** `prototype/skill-map-redesign/` variants A–E; product §6; design-direction §1–2, §8–10; `research/skill-map-comprehension-alternatives.md`
- **Method:** structure + copy audit against criteria; desktop screenshots at ~1440px; mobile layout inferred from CSS (`max-width: 1099px` vertical map in A). Browser checked live on `http://127.0.0.1:8767/?variant=*`.

**Labels:** [fakt] = observed in prototype/docs · [założenie] = expected parent reading · [propozycja] = recommended change

---

## Executive verdict

**Winning direction: D’s single causal chain + E’s one-sentence thesis — not E as shipped.**

[fakt] Research already recommended an annotated causal vignette (return Procenty → Ułamki), not a denser graph and not a Duolingo path. Among these five:

| Rank | Variant | Role |
|---|---|---|
| 1 (base) | **D** | Clearest non-interactive teaching of return-to-foundations |
| 2 (direction) | **E** | Right hybrid *intent*, currently redundant and visually weak |
| 3 | **B** | Strong story, weak “mapa”, risks looking like onboarding slides |
| 4 | **A** | Correct research bet, still fails 10s glance without reading beats |
| 5 | **C** | Method essay that collides with §02; barely a map |

**Do not ship E as-is.** It restates the same idea three times (thesis + 3-step essay + chain) while abandoning the geometric map language the H2 still promises (“Zobacz to na mapie”). Prefer a **D-led hybrid**: keep E’s `e-hero-line`, D’s annotated chain (HTML, not opaque SVG), one permanent return caption, and *at most* two short beats — not a second article beside the diagram.

**Harsh cross-cut:** A–D **all fail criterion 1 at a pure 10-second glance if the parent does not read microcopy.** Comprehension is carried by captions, not by geometry alone. That is acceptable only if captions are above the fold and irreducible. A still hopes the muted 9-node graph “reads”; it mostly doesn’t.

---

## Scoring rubric (1–5)

1. Parent comprehension ~10s, no interaction — teaches return-to-foundations when stuck  
2. Trust / methodological rigor  
3. Differentiates vs worksheet list / tutoring marketplace  
4. Brand fit (punkt/linia/okrąg, navy plane, no card clutter)  
5. Mobile scanability (vertical scroll)  
6. Risk of copy/product false claims (higher score = *safer* / lower risk)

---

## Variant A — Historia jednej luki

| # | Criterion | Score |
|---|---|---|
| 1 | Comprehension ~10s | **2** |
| 2 | Trust / rigor | **4** |
| 3 | Differentiation | **4** |
| 4 | Brand fit | **5** |
| 5 | Mobile scan | **3** |
| 6 | Claim safety | **4** |
| | **Total** | **22 / 30** |

### Strengths
1. [fakt] Closest to design-direction §8 map: navy plane, 9 nodes, arcs, coral dashed return, muted context + story nodes — brand DNA intact.  
2. [fakt] Three permanent beats encode the exact product story (stuck → return → continue) without requiring hover.  
3. [fakt] Demo tag present; illustrative graph framed as experiment.

### Weaknesses
1. **10s fail:** [założenie] First glance still looks like “pretty dependency spaghetti with two bright dots.” Callout „Tu widać lukę →” labels the *gap*, not the *return*. The coral arc’s meaning is secondary unless the eye already knows dashed = go back.  
2. **Beats are below the diagram** and compete with leftover muted nodes (Pitagoras, Bryły still visible). Parent who stops at the graphic never gets the method.  
3. **Mobile vertical map** dumps nine labels before the beats — scan cost is high; story nodes are mid-list, not first.

### Parent quote (~10s)
> „Fajny wykres… coś z ułamkami i procentami jest ważne, ale nie wiem, czy dziecko ma wracać do podstaw, czy po prostu ma lukę w procentach.”

---

## Variant B — Scenariusz sesji

| # | Criterion | Score |
|---|---|---|
| 1 | Comprehension ~10s | **4** |
| 2 | Trust / rigor | **3** |
| 3 | Differentiation | **4** |
| 4 | Brand fit | **2** |
| 5 | Mobile scan | **4** |
| 6 | Claim safety | **3** |
| | **Total** | **20 / 30** |

### Strengths
1. [fakt] Three frames state the causal loop in plain Polish; titles alone almost teach it.  
2. [fakt] Explicit anti-list proof block + mini-chain — differentiation is verbalized, not implied.  
3. [fakt] Mobile stacks frames naturally; no graph literacy required.

### Weaknesses
1. **Broken H2 contract:** approved copy says „Zobacz to na mapie” while the section shows storyboard panels. Feels like §02 “Jak to działa?” round two, not a map.  
2. [założenie] Three bordered columns read as **cards / onboarding slides** — conflicts with “no cards,” leans gimmicky vs academic notebook. Mini-SVGs are illustrative stickers, not punkt–linia–okrąg rigor.  
3. Claim edge: „System widzi powtarzającą się trudność… nie kończy tematu na siłę” — [fakt] product §6 supports difficulty → return, but wording implies a specific detection policy parents will over-read as guaranteed tutoring judgment.

### Parent quote (~10s)
> „OK, rozumiem: jak procenty idą źle, wracają do ułamków. Ale gdzie ta mapa z nagłówka? Wygląda jak trzy kroki z aplikacji do nauki języków.”

---

## Variant C — Mechanizm adaptacji

| # | Criterion | Score |
|---|---|---|
| 1 | Comprehension ~10s | **3** |
| 2 | Trust / rigor | **3** |
| 3 | Differentiation | **3** |
| 4 | Brand fit | **3** |
| 5 | Mobile scan | **4** |
| 6 | Claim safety | **2** |
| | **Total** | **18 / 30** |

### Strengths
1. [fakt] Geometry marks (point / line / loop / ring) are on-brand as *icons of mechanism*.  
2. [fakt] Aside „Mapa to nie katalog CKE” is the right competitive frame.  
3. Vertical flow scans well on mobile.

### Weaknesses
1. **Section identity collapse:** steps 1 and 4 re-teach diagnosis states and long-term progress — [fakt] owned by §02 / design-direction „mapa = zależności, nie poziomy”. Parent learns “whole product again,” not the map differentiator.  
2. Return story is **one bullet among four** — easy to miss in 10s. Chain on the right is tiny relative to the essay.  
3. **Highest claim risk:** „Dobrze opanowane obszary wracają rzadziej, ale okresowo” is directionally in §6, but homepage microcopy that sounds like a **spaced-repetition schedule** oversells unfixed parameters (§6: no thresholds/formulas). Also re-asserts CKE adjacency that needs careful wording.

### Parent quote (~10s)
> „Dużo tekstu o tym, jak działa aplikacja. Brzmi mądrze, ale nie widzę mapy — to raczej FAQ metody.”

---

## Variant D — Łańcuch zależności

| # | Criterion | Score |
|---|---|---|
| 1 | Comprehension ~10s | **5** |
| 2 | Trust / rigor | **4** |
| 3 | Differentiation | **4** |
| 4 | Brand fit | **4** |
| 5 | Mobile scan | **5** |
| 6 | Claim safety | **3** |
| | **Total** | **25 / 30** |

### Strengths
1. [fakt] Best structural teaching: spine + state glyphs + **inline return callout** between Ułamki and Procenty + notes on both nodes. A parent who reads only the coral line still gets the method.  
2. [fakt] “One chain, rest quiet” matches research takeaway (casual viewers fail dense topology).  
3. [fakt] Vertical chain = mobile-native; no hover, no motion dependency.

### Weaknesses
1. **Right rail looks like a topic catalog** („Potęgi… Bryły” + status crumbs). Undercuts differentiation — [założenie] skimmers will say „lista działów z kolorami,” i.e. worksheet index energy.  
2. **Równania after Procenty** on the same spine implies a linear curriculum order that isn’t the dependency story; dilutes the vignette.  
3. Claim tone: „System nie każe… szuka brakującej podstawy” is mostly aligned with §6, but sounds more **deterministic/diagnostic** than “may redirect when difficulties recur.”

### Parent quote (~10s)
> „Aha — procenty słabe, więc sesja wraca do ułamków, bo to podstawa. Reszta materiału jest, ale nie muszę jej ogarniać naraz.”

---

## Variant E — Hybryda (po review)

| # | Criterion | Score |
|---|---|---|
| 1 | Comprehension ~10s | **4** |
| 2 | Trust / rigor | **3** |
| 3 | Differentiation | **4** |
| 4 | Brand fit | **3** |
| 5 | Mobile scan | **4** |
| 6 | Claim safety | **2** |
| | **Total** | **20 / 30** |

### Strengths
1. [fakt] `e-hero-line` is the best single sentence in the set — thesis before diagram. That alone lifts comprehension vs A.  
2. [fakt] Combines B’s narrative intent with D’s chain proof; correctly drops the 9-node soup.  
3. Navy plane + state glyphs + coral return label stay in the brand system.

### Weaknesses (be harsh)
1. **Redundancy tax:** thesis + three essay steps + SVG chain say the *same* loop. [założenie] Parents bounce; rigor feels like marketing repetition, not method.  
2. **Visual is a thinner D with worse geometry:** return path has **no arrowhead**; right-side „po wzmocnieniu → dalej” points *down toward Procenty* (the broken node), which narratively fights “go forward after repair.” SVG is `aria-hidden` — meaning lives in graphics the a11y tree ignores (design-direction §9–11 violation risk).  
3. Claim / tone problems: „Mapa umiejętności **wie**…” anthropomorphizes and overclaims graph certainty ([fakt] relations are illustrative until verified). „To sygnał… **nie dla paniki rodzica**” is patronizing and off-brand for academic calm. Prototype chrome („Po UX review…”) must never ship.

### Parent quote (~10s)
> „Już w pierwszym zdaniu rozumiem powrót do ułamków. Potem czytam to samo jeszcze dwa razy i diagram wygląda jak lista, nie mapa z tytułu.”

---

## Scoreboard

| Variant | 1 Comp | 2 Trust | 3 Diff | 4 Brand | 5 Mobile | 6 Safety | Total |
|---|---:|---:|---:|---:|---:|---:|---:|
| A Historia luki | 2 | 4 | 4 | 5 | 3 | 4 | **22** |
| B Scenariusz | 4 | 3 | 4 | 2 | 4 | 3 | **20** |
| C Mechanizm | 3 | 3 | 3 | 3 | 4 | 2 | **18** |
| **D Łańcuch** | **5** | **4** | **4** | **4** | **5** | **3** | **25** |
| E Hybryda | 4 | 3 | 4 | 3 | 4 | 2 | **20** |

**If forced to pick one to iterate toward production:** start from **D**, steal E’s thesis line, optionally add a *muted* arc-axis silhouette from A for H2 honesty — do not ship B or C as §03.

**Criterion 1 failure note:** A (and current production-like graph thinking) fails without readable captions. B/D/E pass only because text carries the causal sentence. Geometry alone still does not teach “return to foundations.”

---

## Must-fix before shipping any hybrid

1. **Resolve the approved-copy tension.** [fakt] H2 promises a map; lead talks diagnosis as progress baseline; legend teaches **levels** already shown in §02. A hybrid that keeps all three shell pieces while swapping the diagram will keep confusing parents about what §03 is for. Either demote/relocate the state legend in this section (experimental OK only with owner OK) or make legend serve *dependency reading* (e.g. what arcs/return mean) — do not silently keep level-legend as the “how to read” UI for a return story.  
2. **Keep demo honesty.** [fakt] Edges/names are illustrative (`design-direction` §9, §13). Never imply the homepage graph *is* the live skill graph or CKE-certified structure (`product-context` §6.3).  
3. **Soften mechanism certainty.** Replace „mapa wie / system zawsze wraca / nie kończy na siłę” with §6 language: difficulties *may* redirect to simpler skills; after strengthening, harder material can reappear. No implied spaced-repetition calendar.  
4. **One carrier of the story above the fold:** thesis *or* annotated return on the diagram — not thesis + 3 paragraphs + diagram all equal weight.  
5. **Accessibility:** do not put the only causal diagram in `aria-hidden` SVG; provide visible captions + non-hidden text equivalent (list or figcaption). No meaning only via motion/hover (already mostly OK here).  
6. **Strip prototype chrome** (`Eksperyment:…`, `Po UX review:…`) before any homepage merge.  
7. **Kill catalog energy:** side lists of remaining topics with status crumbs reintroduce “worksheet index.” Prefer a single quiet line + arrow-link to zakres, or a muted silhouette — not a second status table.  
8. **H2 honesty:** if the visual is a 3-node chain, either keep a recognizable map motif (axis + one arc family) or accept that approved H2 will feel false until copy owners change it. Design must not pretend a chain *is* the old 9-node map.

---

## Iteration brief — improve E (do not replace wholesale)

**Goal:** E becomes “D with a thesis and less essay,” not “B+D stapled together.”

### Layout & hierarchy
1. **Order (desktop):** index + H2 → lead (approved) → **thesis line** → **chain visual (primary, left or full width)** → **≤2 caption beats** tied to nodes → outro + link.  
2. **Cut the 3-item `e-story` essay** or collapse it into callouts *on* the chain (as D’s `d-node__note` + `d-return`). Right column should not be a second article.  
3. **Mobile:** thesis → chain → one return caption → outro. No horizontal three-up.  
4. Prefer **HTML chain (D pattern)** over decorative SVG so labels remain selectable text and a11y-native.

### Visual
1. Keep 3 nodes: Liczby → Ułamki → Procenty. **Drop Równania-style leftovers.**  
2. Coral **dashed return with arrowhead** Procenty → Ułamki; label: short, permanent, e.g. „przy trudnościach sesja wraca tutaj”.  
3. Optional brand glue from A: **one muted axis + 1–2 ghost arcs** behind the chain so H2’s „mapa” isn’t a lie — opacity ≤25%, non-interactive, not competing.  
4. Fix „dalej” cue: show continue *after* Ułamki is reinforced (e.g. small forward mark on Procenty as “wraca później”), not an arrow dumping into the gap.  
5. No card borders around beats; rules/lines only.

### Caption wording (experimental microcopy)
- **Keep / sharpen thesis:** „Gdy procenty się sypią, nie zaczynamy całego działu od zera — wracamy do ułamków, potem idziemy dalej.”  
- **Cut:** „nie dla paniki rodzica”; „Mapa… wie”; „Po UX review…”.  
- **Replace step copy with node-tied lines:**  
  - Procenty: „Tu widać lukę (Warto powtórzyć).”  
  - Return: „Sesja może wrócić do ułamków — podstawy pod procenty.”  
  - After: „Po wzmocnieniu podstaw trudniejszy temat wraca do ćwiczeń.”  
- Align hedge words with §6 („może”, „gdy trudności się powtarzają”), not absolute system voice.

### What to cut
- Triple storytelling (thesis + ol + svg narrative labels).  
- Experiment meta paragraphs.  
- Any side “rest of material” status list (use outro + „Zobacz zakres materiału” instead).  
- Patronizing reassurance and anthropomorphic map.

### What to add
- Permanent return arrowhead + one-line caption.  
- Visible text alternative for the chain.  
- Optional muted map silhouette for brand/H2 coherence.  
- Owner decision note: whether state **legend** stays in §03 or is reframed to explain arcs/return (blocking for polish).

### Exit criteria (validation)
Reuse research protocol: 3–5 parents, static screenshot, no coaching — „Co ta mapa mówi o nauce dziecka?” Score mentions of (a) dependencies/foundations, (b) **return when stuck**, (c) focus instead of restarting everything. If &lt;50% hit (b), iterate captions — not add more panels.

---

## Heuristic parent quotes (expected after ~10s)

| Variant | Quote |
|---|---|
| A | „Ładna mapa zależności, ale nie wiem, co z tego wynika dla nauki — chyba że przeczytam te trzy kratki pod spodem.” |
| B | „Rozumiem powrót do ułamków. Wygląda jak instrukcja krok po kroku, nie jak mapa materiału.” |
| C | „Tłumaczą mi całą metodę. Brzmi poważnie, ale to znowu ‘jak działa aplikacja’, nie ‘mapa’.” |
| D | „Procenty słabe → wracamy do ułamków. To ma sens. Ta lista z prawej jest raczej spisem tematów.” |
| E | „Pierwsze zdanie mnie przekonuje. Reszta powtarza to samo; diagram jest OK, tylko tytuł obiecuje mapę.” |

---

## Summary for implementers

- **Winner to build from:** D (+ E thesis).  
- **Loser as §03:** C (scope collision), B as primary visual (brand/H2 break).  
- **A:** keep as *texture* (muted arcs), not as the comprehension engine.  
- **E:** right hybrid *brief*, wrong execution density — cut essay, fix return geometry, hedge claims, restore a hint of map.

*This review does not change approved homepage copy; any legend/lead/H2 change needs explicit owner approval per `homepage-content.md` / design-direction §2.*

---

## Pass 2 — Variant E iteration

- **Date:** 2026-11-29 (same day, after D-led rebuild)
- **Scope:** `renderE` + E CSS only; A–D not re-scored
- **Checked:** live `?variant=E` @ ~1440×900 + a11y tree snapshot + code

### Verdict

Iteration brief largely landed. E is no longer a triple-restatement marketing stack; it is a **thesis + annotated HTML chain** with hedged return copy, demo tag, muted arc silhouette, and no side catalog. **Ready for parent micro-test** after one optional 5-minute cut (see below). Not yet “merge to homepage-illustrated” — owner-gated legend/H2 shell tension remains.

### New scores (E only)

| # | Criterion | Pass 1 | Pass 2 | Delta |
|---|---|---:|---:|---|
| 1 | Comprehension ~10s | 4 | **5** | +1 |
| 2 | Trust / rigor | 3 | **4** | +1 |
| 3 | Differentiation | 4 | **5** | +1 |
| 4 | Brand fit | 3 | **4** | +1 |
| 5 | Mobile scan | 4 | **5** | +1 |
| 6 | Claim safety | 2 | **4** | +2 |
| | **Total** | **20** | **27 / 30** | **+7** |

**Why rigor is 4 not 5:** still carries the approved level-legend + diagnosis lead above the vignette (shell), so first screen still partially teaches §02 levels before the method; and `.e-read` is designer meta (“cicha sylwetka…”) that slightly softens academic calm.

**Why brand is 4 not 5:** silhouette exists and helps H2 honesty, but at ~22% opacity it is easy to miss; chain itself is strong punkt/linia, not a full map reading.

### Exit-criteria checklist (from Pass 1 brief)

| Criterion | Result | Notes |
|---|---|---|
| Thesis above fold | **Pass** | `e-hero-line` immediately under shell; readable before chain |
| HTML chain primary (no redundant essay) | **Pass** | `ol.e-chain`; 3-step `e-story` gone; captions on nodes/return |
| Return caption, clear direction, hedged §6 | **Pass** | `↑ … sesja może wrócić tutaj` + „gdy… się powtarzają… mogą wrócić”; continue also hedged |
| No side catalog / no patronizing / no „mapa wie” | **Pass** | Catalog, panika, „mapa wie” removed |
| Optional muted silhouette for H2 | **Pass** | `e-silhouette` arcs; decorative `aria-hidden` OK |
| a11y: meaning in text | **Pass** | States, return, continue are real DOM text; snapshot exposes full causal sentence |
| Methodological rigor for parent buyer | **Pass (with caveats)** | Convincing vignette; shell legend still dilutes §03 job |

### Must-fix from Pass 1 — pass/fail

| # | Must-fix | Pass 2 |
|---|---|---|
| 1 | Resolve approved-copy tension (legend = levels vs map = dependencies) | **Fail (open)** — still `shellStart` legend; owner decision required before production merge; **not blocking micro-test of the vignette** |
| 2 | Keep demo honesty | **Pass** — „Przykład — dane demonstracyjne”; no CKE/live-graph claim |
| 3 | Soften mechanism certainty | **Pass** — „może / mogą / gdy się powtarzają”; no schedule. Minor: thesis still absolute „wracamy” while body hedges |
| 4 | One carrier above the fold | **Pass** — thesis + chain; essay removed. Residual noise: `.e-read` |
| 5 | Accessibility (not aria-hidden-only meaning) | **Pass** |
| 6 | Strip prototype chrome | **Pass** for Eksperyment/Po UX review. Soft fail: `.e-read` is still prototype-voice for parents |
| 7 | Kill catalog energy | **Pass** |
| 8 | H2 honesty (map motif if chain) | **Pass** — muted arcs present |

### Remaining blockers

**For parent micro-test:** none hard. Optional polish only.

**For homepage merge later:**
1. **Owner:** legend/lead role in §03 (must-fix #1) — keep as-is for test, or reframe to dependency reading after results.  
2. **Cut `.e-read`** — parents don’t need an explanation of why the silhouette exists; it reads as designer commentary and slightly undercuts rigor.  
3. **Hedge thesis for consistency** (optional): „…możemy wrócić do ułamków…” so thesis matches return/continue hedges.  
4. **Silhouette legibility:** if micro-test shows parents still say „gdzie mapa?”, bump silhouette opacity slightly (e.g. .28–.32) or add tiny axis ticks — don’t enlarge it into a second diagram.

### Ship recommendation

**Ready for parent micro-test.**

Do **not** treat as production-ready until must-fix #1 is decided and `.e-read` is removed (or rewritten into approved microcopy).

#### Minimal next code changes (optional before test; required before merge)

1. Delete the `.e-read` paragraph in `renderE` (and unused `.e-read` CSS).  
2. Optional one-word hedge in `e-hero-line`: „wracamy” → „możemy wrócić”.  
3. Nothing else structurally — do not reintroduce a side list or a second essay column.

**Applied after Pass 2:** `.e-read` removed; thesis hedged to „możemy wrócić… potem iść dalej.” Remaining merge blocker = owner decision on §03 level legend only.

### Recommended static screenshot protocol (3–5 parents)

Show a **static crop** from navy section start through the three-node chain + return caption + „Potem dalej” (exclude prototype switcher and peek sections). No coaching, no hover.

**Primary question:**  
„Co ta mapa mówi o tym, jak dziecko będzie się uczyć, jeśli utknie na trudniejszym temacie?”

Score independently: (a) foundations/dependencies, (b) **return when stuck**, (c) focus instead of restarting everything. Proceed/iterate per Pass 1 rule: if &lt;50% hit (b), change captions only.

**Heuristic quote (Pass 2 E):**  
„Jak procenty idą źle, wracają do ułamków, a nie od zera — i potem znowu idą wyżej. Ta górna siatka to chyba szersza mapa w tle.”
