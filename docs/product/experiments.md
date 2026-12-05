# Product Experiments

Backlog and history of small, reversible validation experiments.

## Principles

- Prefer low-cost, fast experiments over large commitments.
- Focus on falsifying key assumptions early.
- Do not claim success without explicit criteria and observed outcomes.

## Experiment Template

### YYYY-MM-DD — [Experiment title]

- `Status:` planned | running | completed | cancelled
- `RelatedOpportunity:` `docs/product/opportunities.md` (entry title/date)
- `Question:` what are we trying to learn?
- `AssumptionUnderTest:` ...
- `Method:` interview | prototype test | content test | analytics check | SEO observation | other
- `ScopeAndEffort:` ...
- `SuccessCriteria:` ...
- `FailureCriteria:` ...
- `EvidenceTypeExpected:` VerifiedFact | DirectObservation | ResearchFinding
- `ResultSummary:` ...
- `DecisionImpact:` explore | experiment | prioritize | defer | reject
- `FollowUp:` ...
- `OwnerDecisionNeeded:` yes | no

Session notes: one file per round under `docs/product/experiments/` using `docs/agents/templates/test-session-template.md`.

---

## Entries

Newest first.

### 2026-12-05 — Mikro-test `/zakres-materialu/`

- `Status:` planned
- `RelatedOpportunity:` `docs/product/backlog.md` — 2026-11-29 — [Ticket] Prototyp `/zakres-materialu/` z okazem D
- `Question:` Czy rodzic po krótkim kontakcie z podstroną rozumie, skąd jest zakres i jak diagnoza zamienia go w plan?
- `AssumptionUnderTest:` Hypothesis (z ticketu): rodzic w 60–75 s zrozumie źródło (podstawa programowa + Informator CKE), non-claim wobec CKE oraz powrót Procenty → Ułamki.
- `Method:` prototype test — 3–5 rodziców uczniów 7–8 klasy (znajomi, rozmowa 10 min, telefon lub na żywo); 75 s na stronie, potem 3 pytania bez podpowiedzi: (1) Na czym opiera się zakres? (2) Czy to oficjalny materiał CKE? (3) Co się stanie, gdy dziecko nie radzi sobie z procentami?
- `ScopeAndEffort:` S — ok. 1 h łącznie; Pages URL `/zakres-materialu/`; bez nagrywania i bez danych dziecka.
- `SuccessCriteria:` Proposal (do potwierdzenia przez właściciela): ≥3 z 5 osób poprawnie odpowiada na (1) i (3), nikt nie twierdzi, że to „certyfikat/materiał CKE”.
- `FailureCriteria:` Proposal: ≤2 z 5 poprawnie na (1) lub (3), albo ktokolwiek odczytuje stronę jako oficjalny produkt CKE.
- `EvidenceTypeExpected:` DirectObservation
- `ResultSummary:` (po teście)
- `DecisionImpact:` prioritize (zatwierdzić copy) albo explore (poprawić okaz metody / non-claim)
- `FollowUp:` Uruchomić po zatwierdzeniu copy `zakres-materialu-content.md`.
- `OwnerDecisionNeeded:` yes — potwierdź kryteria sukcesu i kto rekrutuje rodziców
- `LabelsUsed:` Hypothesis | Opinion

