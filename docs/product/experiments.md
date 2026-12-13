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

- `Summary:` Test z 3–5 rodzicami na ich telefonach: czy rozumieją stronę, ufają jej i chcą aplikacji dla dziecka.
- `Status:` planned
- `RelatedOpportunity:` `docs/product/backlog-homepage-plansza.md` — HP-14
- `Question:` Czy rodzicom podoba się strona i czy chcą aplikacji dla dziecka? Dodatkowo: czy rozumieją, skąd jest zakres, kto stoi za serwisem i dlaczego nauka wraca do podstaw, i czy na telefonie trafiają do zadania i do diagnozy?
- `AssumptionUnderTest:` Hypothesis: (a) w 60–75 s na `/zakres-materialu/` rodzic rozumie źródło (podstawa + Informator CKE), non-claim wobec CKE i powrót Procenty → Ułamki; (b) po `/o-nas/` umie powiedzieć, kto prowadzi serwis i jak powstają zadania; (c) na telefonie, po zjechaniu do FAQ, znajduje „Rozpocznij bezpłatną diagnozę” bez przewijania do góry; (d) z mapy na stronie głównej rozumie, dlaczego aplikacja wraca do ułamków; (e) na telefonie sam trafia do przykładowego zadania; (f) po obejrzeniu strony chce aplikacji dla swojego dziecka.
- `Method:` prototype test — 3–5 rodziców uczniów 7–8 klasy, ok. 15 min na osobę, publiczny adres prototypu (`prototype/homepage-plansza/`) na własnym telefonie. Kolejność:
  1. Strona główna, 2 min swobodnie, bez podpowiedzi. Obserwować (e): czy trafia do zadania i czy je rozwiązuje. Potem: „Co to jest i dla kogo?”, „Dlaczego aplikacja wraca do ułamków?” (d).
  2. Zjechać do FAQ i „zacznij diagnozę” (c). Przycisk prowadzi do zaślepki; powiedzieć o tym dopiero po kliknięciu.
  3. 75 s na `/zakres-materialu/` (a): „Na czym opiera się zakres?”, „Czy to oficjalny materiał CKE?”, „Co się stanie, gdy dziecko nie radzi sobie z procentami?”.
  4. 45 s na `/o-nas/` (b): „Kto to robi i skąd biorą zadania?”.
  5. Na koniec (f): „Co było najbardziej przydatne?”, „Co budzi wątpliwości?”, „Czy chcesz zaproszenie do wersji beta dla swojego dziecka?”. Nie pytać „czy się podoba?”, bo znajomi odpowiedzą „tak”.
- `ScopeAndEffort:` S — ok. 1–1,5 h łącznie; bez nagrywania i bez danych dziecka; notatki z `docs/agents/templates/test-session-template.md`. Przy każdym uczestniku zapisać kanał (znajomy, nauczyciel, kampania), bez nazwiska i kontaktu.
- `SuccessCriteria:` Decyzja właściciela (2026-12-13): pozytywny feedback i zainteresowanie aplikacją. Proposal, jak to zmierzyć przy 5 osobach: ≥3/5 samo wskazuje konkretną rzecz, która by im pomogła, i ≥3/5 chce zaproszenia do bety.
  Cele poznawcze (nie decydują o sukcesie, wskazują poprawki), Proposal: (a) ≥3/5 poprawnie, nikt nie bierze strony za materiał CKE; (b) ≥3/5 nazywa operatora i sposób przygotowania zadań; (c) ≥4/5 znajduje przycisk w < 10 s; (d) ≥3/5 wyjaśnia powrót do ułamków własnymi słowami; (e) ≥3/5 samo trafia do zadania.
- `FailureCriteria:` Proposal: ≤1/5 chce zaproszenia albo nikt nie wskazuje konkretnej korzyści → wrócić do obietnicy strony przed kampanią. 2/5 = wynik niejednoznaczny, dobrać kolejne osoby. Ktokolwiek uważa stronę za oficjalny produkt CKE → poprawić tekst. Cel (a)–(e) poniżej progu → osobne zadanie na tablicy plansza.
- `EvidenceTypeExpected:` DirectObservation
- `ResultSummary:` (po teście)
- `DecisionImpact:` czy zapraszać szerzej (nauczyciele, kampania); poprawki tekstów `/zakres-materialu/` i `/o-nas/`; miejsce zadania na telefonie; czytelność mapy.
- `FollowUp:` Przed startem wypchnąć `main`, żeby publiczny adres pokazywał aktualną wersję.
  Rekrutacja (właściciel, 2026-12-13): sami zapraszamy rodziców, przez nauczycieli albo przez nieokreślone jeszcze akcje marketingowe (kampania w mediach społecznościowych). Proposal: zacząć od własnych zaproszeń i nauczycieli. Nauczyciel przekazuje zaproszenie rodzicom, nie daje nam ich kontaktów. Kampanię zostawić na po Rundzie 1: diagnoza to zaślepka, a zapis do newslettera nie działa, więc zainteresowani nie mieliby gdzie się zgłosić.
- `OwnerDecisionNeeded:` no — rekrutacja i kryterium sukcesu ustalone 2026-12-13; progi liczbowe to propozycja, można je zmienić przed startem
- `LabelsUsed:` Hypothesis | Opinion
