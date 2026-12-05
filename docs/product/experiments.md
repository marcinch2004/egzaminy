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

### 2026-12-05 — Runda 1 z rodzicami: strony zaufania + CTA na telefonie

- `Status:` planned
- `RelatedOpportunity:` `docs/product/backlog.md` — [Ticket] Prototyp `/zakres-materialu/` z okazem D; [Ticket] Mobile chrome; [Ticket] Method voice · `docs/product/opportunities.md` — `/o-nas/`
- `Question:` Czy rodzic po krótkim kontakcie rozumie, skąd jest zakres i kto stoi za serwisem — i czy na telefonie znajduje drogę do diagnozy?
- `AssumptionUnderTest:` Hypothesis: (a) w 60–75 s na `/zakres-materialu/` rodzic rozumie źródło (podstawa + Informator CKE), non-claim wobec CKE i powrót Procenty → Ułamki; (b) po `/o-nas/` umie powiedzieć, kto prowadzi serwis i jak powstają zadania; (c) na telefonie, po zjechaniu do FAQ, znajduje „Rozpocznij bezpłatną diagnozę” bez przewijania do góry; (d) kroki „Jak to działa?” nie mylą, do kogo mówi strona.
- `Method:` prototype test — 3–5 rodziców uczniów 7–8 klasy (znajomi), ok. 15 min na osobę, Pages URL na własnym telefonie. Zadania: 75 s na `/zakres-materialu/` + 3 pytania bez podpowiedzi ((1) Na czym opiera się zakres? (2) Czy to oficjalny materiał CKE? (3) Co się stanie, gdy dziecko nie radzi sobie z procentami?); 45 s na `/o-nas/` + pytanie „Kto to robi i skąd biorą zadania?”; na homepage zjechać do FAQ i „zacznij diagnozę”; „Do kogo mówią kroki «Jak to działa?»”.
- `ScopeAndEffort:` S — ok. 1–1,5 h łącznie; bez nagrywania i bez danych dziecka; notatki z `docs/agents/templates/test-session-template.md`.
- `SuccessCriteria:` Proposal (do potwierdzenia przez właściciela): (a) ≥3/5 poprawnie na (1) i (3), nikt nie bierze strony za materiał CKE; (b) ≥3/5 nazywa operatora i sposób przygotowania zadań; (c) ≥4/5 znajduje CTA w < 10 s; (d) ≤1/5 sygnalizuje zamieszanie.
- `FailureCriteria:` Proposal: (a) ≤2/5 lub ktokolwiek uważa stronę za oficjalny produkt CKE; (b) ≤2/5; (c) ≥2/5 przewija do góry lub się gubi → decyzja w ticketcie Mobile chrome; (d) ≥2/5 zdezorientowanych → decyzja copy w ticketcie Method voice.
- `EvidenceTypeExpected:` DirectObservation
- `ResultSummary:` (po teście)
- `DecisionImpact:` zatwierdzenie copy `/zakres-materialu/` i `/o-nas/` albo poprawki; wybór wariantu mobile CTA; czy ruszać głos kroków.
- `FollowUp:` Uruchomić po zatwierdzeniu copy obu podstron (lub testować drafty, jeśli właściciel woli najpierw dowody).
- `OwnerDecisionNeeded:` yes — potwierdź kryteria sukcesu i kto rekrutuje rodziców
- `LabelsUsed:` Hypothesis | Opinion
