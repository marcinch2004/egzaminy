# Skill map — trust lab (throwaway)

**Question:** What visualization makes a parent *trust* that egzaminy.net is methodically prepared for the official exam — inspired by Khan mastery grids and roadmap.sh, grounded in CKE / podstawa — without claiming CKE endorsement?

**Not** an iteration of the arc graph in `homepage-illustrated`. Separate lab.

## Run

```bash
python3 -m http.server 8768 --directory prototype/skill-map-trust
```

http://127.0.0.1:8768/?variant=A — ← → or bottom bar.

## Variants

| Key | Inspiration | Trust bet |
|---|---|---|
| A | Khan mastery grid | Official scope as countable territory |
| B | roadmap.sh | Prerequisite architecture of school math |
| C | CKE 4 wymagania ogólne × działy | Exam *skills*, not only topics |
| D | Geological strata | Foundations IV–VI under VII–VIII under exam |
| E | Informator CKE editorial | Language of the official booklet |
| F | Atlas egzaminu (Pass 2) | Informator spine + named skills + SVG foundation stitch — UX review winner |
| G | Przekrój zeszytu | Paper Informator cut into school strata + return |
| H | Jeden dział, cała metoda | Film-strip I–XIII + deep dive on V only |
| I | Diagnoza → decyzja | Finding vs session plan + proof chain |

PM/UX critique + next bets: `PM-UX-REVIEW.md`

## Sources

- CKE Informator (matematyka, od 2024/2025): https://bip.cke.gov.pl/attachments/download/9817
- Podstawa 2017 (exam cohort through ~2029): ORE / OKE extracts — see `research/cke-math-skill-taxonomy-for-map.md`
- **Non-claim:** app algorithm is not CKE-certified (`product-context.md` §6.3)

Data in the prototype is **illustrative** for design — tagged as demo.
