# CKE math skill taxonomy (ósmoklasista) — designer data

- `ResearchDate:` 2026-11-29
- `Area:` pedagogy / exam scope / parent-facing map
- `UsedBy:` `prototype/skill-map-trust/`
- `Audience:` designers building SVG/HTML curriculum visualizations for **parent trust** (not student learning UI)
- `Status:` ResearchFinding from primary sources; skill-cluster grouping below is a **proposal** for map nodes, grounded in Informator-cited działy

---

## Critical product fact — exam year 2027

**Fact:** The 2027 egzamin ósmoklasisty cohort (class VIII in school year **2026/2027**) still studies and is examined under the **pre-Reforma26** podstawa (the 2017 base as amended, including Dz.U. 2024 poz. 996), **not** the March 2026 “Reforma26” math structure.

**Evidence:** Rozporządzenie Ministra Edukacji z dnia 11 marca 2026 r. §4 ust. 2 — dotychczasowa podstawa applies in 2026/2027 to classes II, III and **V–VIII**. New załącznik nr 2 starts 2026/2027 only for classes I and IV (and later years for higher grades). Class VIII keeps the old base through at least 2029/2030 for most subjects.

**Implication for egzaminy.net maps:** Node labels and domains for the **current / 2027** trust story must track **CKE Informator + pre-2026 dział titles**, not the Reforma26 headings (`Liczby` / `Algebra` / `Figury` / `Dane…` / `Myślenie matematyczne`). Reforma26 is useful only as a **structure-comparison** footnote.

---

## A. Four wymagania ogólne (exact CKE Informator names)

Source: *Informator o egzaminie ósmoklasisty z matematyki od roku szkolnego 2024/2025* (CKE, Warszawa 2025), §1 — tasks check these general requirements:

1. **sprawność rachunkowa**
2. **wykorzystanie i tworzenie informacji**
3. **wykorzystanie i interpretowanie reprezentacji**
4. **rozumowanie i argumentacja**

In sample-task tags the Informator capitalizes them with Roman numerals: *I. Sprawność rachunkowa.* … *IV. Rozumowanie i argumentacja.*

**Designer note:** Treat these as a **second axis** (cognitive demand), orthogonal to content domains — not as map “chapters.”

---

## B. Content domains + skill clusters for a visual map

### Domain layer (4 parent-readable columns)

| Domain (map column) | What parents see | Grounding |
|---|---|---|
| **Liczby i rachunek** | Numbers, fractions, powers, roots, % | Informator wymagań szczegółowych: *Liczby naturalne…*, *Działania…*, *Ułamki…*, *Potęgi…*, *Pierwiastki*, *Obliczenia procentowe*, *Proporcjonalność prosta*, *Obliczenia praktyczne* |
| **Algebra** | Expressions & equations | *Tworzenie wyrażeń algebraicznych…*, *Przekształcanie wyrażeń…*, *Równania z jedną niewiadomą* |
| **Geometria** | Plane & space figures, measures | *Wielokąty, koła i okręgi*, *Własności figur…*, *Obliczenia w geometrii*, *Długość okręgu i pole koła*, *Bryły*, *Geometria przestrzenna*, *Oś liczbowa. Układ współrzędnych…* |
| **Dane i szansa** | Tables, charts, chance | *Odczytywanie danych i elementy statystyki opisowej*, *Wprowadzenie do kombinatoryki i rachunku prawdopodobieństwa* |

**Fact:** CKE does not publish a separate “four-domain” taxonomy; the Informator cites **dział titles from the pre-Reforma26 podstawa** (KLASY IV–VI and VII i VIII). The four columns above are a **proposal** for parent-facing grouping of those działy.

### Skill clusters (16 nodes — map-ready)

Use short Polish labels on the viz; keep dział titles in tooltips/footnotes.

| ID | Cluster label (map) | Representative Informator dział(y) | Domain |
|---|---|---|---|
| N1 | Liczby naturalne i działania | I–II KLASY IV–VI (*Liczby naturalne…*, *Działania na liczbach naturalnych*) | Liczby i rachunek |
| N2 | Ułamki | IV KLASY IV–VI (*Ułamki zwykłe i dziesiętne*) | Liczby i rachunek |
| N3 | Potęgi | I KLASY VII–VIII (*Potęgi o podstawach wymiernych*) | Liczby i rachunek |
| N4 | Pierwiastki | II KLASY VII–VIII (*Pierwiastki*) | Liczby i rachunek |
| N5 | Procenty | V KLASY VII–VIII (*Obliczenia procentowe*) | Liczby i rachunek |
| N6 | Proporcje | VII KLASY VII–VIII (*Proporcjonalność prosta*) | Liczby i rachunek |
| N7 | Obliczenia praktyczne | XII KLASY IV–VI (*Obliczenia praktyczne*) | Liczby i rachunek |
| A1 | Wyrażenia algebraiczne | III KLASY VII–VIII (*Tworzenie wyrażeń…*) | Algebra |
| A2 | Sumy i przekształcenia | IV KLASY VII–VIII (*Przekształcanie wyrażeń…*) | Algebra |
| A3 | Równania | VI KLASY VII–VIII (*Równania z jedną niewiadomą*) | Algebra |
| G1 | Figury płaskie | IX KLASY IV–VI (*Wielokąty, koła i okręgi*); VIII KLASY VII–VIII (*Własności figur…*) | Geometria |
| G2 | Pola i obwody | XI KLASY IV–VI (*Obliczenia w geometrii*); XIV KLASY VII–VIII (*Długość okręgu i pole koła*) | Geometria |
| G3 | Bryły i przestrzeń | X KLASY IV–VI (*Bryły*); XI KLASY VII–VIII (*Geometria przestrzenna*) | Geometria |
| G4 | Oś i układ współrzędnych | X KLASY VII–VIII (*Oś liczbowa. Układ współrzędnych…*) | Geometria |
| D1 | Dane i statystyka | XIII KLASY VII–VIII (*Odczytywanie danych i elementy statystyki opisowej*) | Dane i szansa |
| D2 | Kombinatoryka i prawdopodobieństwo | XII KLASY VII–VIII (*Wprowadzenie do kombinatoryki…*) | Dane i szansa |

**Cross-cutting (optional 17th node, not a content dział):** *Zadania tekstowe* (XIV KLASY IV–VI) — better as an edge style (“word-problem wrapper”) than a domain column.

**Suggested prerequisite edges for a roadmap-style trust vignette** (proposal, not CKE graph):

- N2 → N5 (ułamki → procenty) — classic “return to foundations”
- N1 → N2 → N3 → N4
- N5 / N6 → A3; A1 → A2 → A3
- G1 → G2 → G3; G4 links number line ↔ plane geometry
- D1 / D2 lean on N1–N2 + “interpretacja reprezentacji”

Lab note: `prototype/skill-map-trust/data.js` may expand these into denser demo grids; the 16 clusters above are the **canonical** parent-map vocabulary from this research.

---

## C. Reforma26 comparison (structure only — not 2027 exam scope)

Source: math extract of rozporządzenie 11 marca 2026, załącznik nr 2 — MATEMATYKA.

| Stage | Reforma26 działy (detail) | vs Informator-era map |
|---|---|---|
| IV–VI | Liczby; Miary; Algebra; Figury; Dane; **Myślenie matematyczne** | Flatter; % partly inside Liczby; geometry = *Figury*; cross-cut *Myślenie…* |
| VII–VIII | Liczby; Algebra; Figury; **Dane i zdarzenia losowe**; **Myślenie matematyczne** | Combines stats + probability; general requirements rewritten (6 items, not the Informator’s 4 names) |

ORE poradnik (Reforma26 teacher guide) elaborates pedagogy (*doświadczenia edukacyjne*, sprawność rachunkowa as practice) — **not** the 2027 exam blueprint.

---

## D. Mapping UX patterns → this taxonomy (parent trust)

| Pattern | How it maps here | Parent-trust job |
|---|---|---|
| **Khan-style unit × skill grid** | Columns = 4 domains; cells = 16 clusters; optional colour = coverage / mastery *if product has data* | “The exam scope is a finite map; we cover these cells.” Breadth without implying CKE endorsement. |
| **roadmap.sh prerequisite poster** | Nodes = clusters; edges = proposal deps (esp. Ułamki→Procenty) | “Why go back to basics” — relations, not a progress bar. Matches product differentiator (dependencies + return). |

**Do not** use either pattern as the student’s primary learning path UI in this research brief — only as **static / vignette** explanations for parents (see also `research/skill-map-comprehension-alternatives.md`).

Wymagania ogólne can annotate a vignette caption (“to zadanie to *rozumowanie i argumentacja*”) rather than becoming grid rows.

| Inspiration | Take | Avoid |
|---|---|---|
| Khan mastery grid | Areas × skill cells; “whole course visible”; fill states | Purple gamification, crowns, CTA clutter |
| roadmap.sh | Territory + dependency edges; return to foundations | IT/developer aesthetic |
| Informator CKE | Dział names + 4 ogólne as caption axis | Fake official stamp / “CKE document” look |

---

## E. Explicit non-claims

- egzaminy.net does **not** claim CKE certification, accreditation, or endorsement of any algorithm, map, skill tree, or sequencing (`docs/product/product-context.md` §6.3).
- The Informator **does not** exhaust all base requirements or task types; it is **not** the sole guide to school teaching (CKE’s own disclaimer in §1).
- The 16 clusters and prerequisite edges are a **product/design proposal** for visualization — not an official CKE taxonomy or scoring rubric.
- Reforma26 dział names must **not** be presented as the 2027 exam syllabus.
- “Aligned with podstawa / Informator domains” ≠ “official exam preparation certified by CKE.”
- Lab visuals in `prototype/skill-map-trust/` are **demonstrative**.

---

## F. Sources

| Source | URL | Role |
|---|---|---|
| CKE Informator — matematyka od 2024/2025 | https://cke.gov.pl/egzamin-osmoklasisty/informatory/ | Hub |
| BIP PDF (standard Informator) | https://bip.cke.gov.pl/attachments/download/9817 | Primary text for 4 ogólne + sample dział citations |
| BIP Informatory (ósmoklasista) | https://bip.cke.gov.pl/artykul/214/1652/informatory | Official attachment index |
| CKE — podstawa programowa (exam basis statement) | https://cke.gov.pl/egzamin-osmoklasisty/podstawa-programowa/ | Confirms exam uses ogólne + szczegółowe from podstawa |
| Footnote in Informator (amended 2017-line base) | Dz.U. 2024 poz. 996 (rozp. ME 28.06.2024) | Legal pointer inside Informator |
| Reforma26 rozporządzenie (transition §4) | ISAP / Dz.U. for rozp. ME 11.03.2026 | **Fact** that VIII in 2026/2027 stays on old base |
| Local extract (Reforma26 math) | agent-tools `cc4aaca5-…txt` | Structure comparison only |
| Local extract (Informator) | agent-tools `4d1df83a-…txt` | Working copy of BIP Informator text |
| ORE poradnik (optional skim) | agent-tools `5fe3d816-…txt` | Pedagogy for new base — not 2027 blueprint |

`ResearchDate:` **2026-11-29**
