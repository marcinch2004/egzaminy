# UX Decisions

Log of concrete UX decisions for prototype/discovery work.

## How To Use

- Record only decisions, not raw exploration notes.
- Keep newest entries first.
- Link to related idea cards, experiments, or product decisions.

## Entry Template

### YYYY-MM-DD — [Decision title]

- `Decision:` ...
- `Context:` ...
- `AlternativesConsidered:` ...
- `WhyThisOption:` ...
- `Consequences:` ...
- `ValidationNeeded:` yes | no (how)
- `RelatedArtifacts:` ...

### 2026-11-29 — `/zakres-materialu/`: kolejność sekcji + okaz D na podstronie

- `Decision:` Podstrona zaufania merytorycznego ma sztywną kolejność: (1) hero zaufania, (2) spis działów jak Informator, (3) warstwy IV–VI / VII–VIII / egzamin, (4) cztery wymagania ogólne CKE, (5) okaz metody D (diagnoza → sesja + łuki), (6) źródła i zastrzeżenia, (7) CTA diagnoza. Wariant D z `skill-map-decision` jest embedem na podstronie, nie zamiennikiem mapy homepage §03. Nie scalać D do `homepage-illustrated` bez osobnej decyzji ownera.
- `Context:` Plan PM/marketing/UX dla „Zobacz zakres materiału”; trust lab pokazał lukę „zakres bez metody”; decision lab dał okaz D z copy do rodzica.
- `AlternativesConsidered:` Tylko spis Informatora (E); atlas F₂ jako cała strona; przeniesienie D do §03 homepage; pełna mapa łukowa powtórzona na podstronie.
- `WhyThisOption:` Rodzic w 15 s dostaje źródło (podstawa + CKE), w dalszym skanie głębię szkoły i dowód metody bez fałszywej pieczątki Komisji; §03 zostaje mapą zależności.
- `Consequences:` Copy draft w `docs/design/zakres-materialu-content.md`; decyzja produktowa w `docs/product/decisions.md`; prototyp HTML dopiero po zatwierdzeniu copy.
- `ValidationNeeded:` yes — micro-test 60–75 s: źródło materiału? certyfikat CKE? co przy luce w procentach?
- `RelatedArtifacts:` `docs/design/zakres-materialu-content.md`, `prototype/skill-map-decision/?variant=D`, `research/cke-math-skill-taxonomy-for-map.md`

### 2026-11-29 — Skill-map decision: B baseline, iterate as D

- `Decision:` Wariant **B** (jeden okaz produktu) jest bazą do dalszej pracy; **B zostaje nietknięty**. Iteracja **D** = layout B + copy do rodzica + plastyczna winieta łuków powrotu (Procenty → Ułamki) zamiast typograficznego `.return-mark`.
- `Context:` Owner wybrał B spośród A/B/C w `skill-map-decision`. H2 §03 obiecuje mapę; B dobrze sprzedaje zaufanie „to produkt”, ale niedosprzedaje plastycznego powrotu po zależności.
- `AlternativesConsidered:` Zmienić B in-place; iść z A/C; przywrócić pełną 9-węzłową mapę w okazie.
- `WhyThisOption:` Porównanie B vs D w micro-teście; baseline zostaje.
- `Consequences:` Lab URL `?variant=D`; ocena w `prototype/skill-map-decision/PM-REVIEW-B.md`. Nie scalać do homepage-illustrated bez decyzji. Później: D jako okaz na `/zakres-materialu/` (osobna decyzja UX z tego dnia).
- `ValidationNeeded:` yes — micro-test B vs D: „Co aplikacja zrobi, gdy dziecko utknie w procentach?”
- `RelatedArtifacts:` `prototype/skill-map-decision/`, `docs/design/user-journeys.md` (ticket skill map comprehension)

