# User Journeys

Working document for parent and student journeys.

## Guardrails

- Distinguish observed prototype behavior from hypothetical application behavior.
- Do not present simulated journeys as user research.
- Link assumptions and open questions explicitly.

## Journey Template

### YYYY-MM-DD — [Journey name]

- `Audience:` parent | student
- `SourceType:` prototype observation | product-context interpretation | research finding | hypothesis
- `Scenario:` ...
- `Goal:` ...
- `Steps:` ...
- `FrictionPoints:` ...
- `TrustQuestions:` ...
- `OpenQuestions:` ...
- `PotentialImprovements:` ...
- `LabelsUsed:` VerifiedFact | DirectObservation | ResearchFinding | Hypothesis | Opinion | OpenQuestion

## Active entries

Newest first. Tickets and tasks live in `docs/product/backlog.md`.

### 2026-11-29 — Parent homepage scan → diagnoza (illustrated prototype)

- `Status:` completed
- `Audience:` parent
- `SourceType:` prototype observation
- `Scenario:` Rodzic otwiera `prototype/homepage-illustrated` (desktop 1440×900 i mobile 390×844) i szuka: czy ufa stronie, czy rozumie metodę, czy wie, co kliknąć dalej.
- `Goal:` Zrozumieć ofertę i uruchomić bezpłatną diagnozę.
- `Steps:` 1) Hero (obietnica + CTA). 2) Demo zadania z wyjaśnieniem błędu. 3) Plan 3 kroków + wynik demonstracyjny. 4) Mapa umiejętności. 5) Dla rodzica/ucznia. 6) Free/Premium. 7) FAQ. 8) Końcowe CTA.
- `FrictionPoints:` Na mobile brak nawigacji i CTA w headerze; demo zadania pod pierwszym viewportem; kroki „Jak to działa?” w drugiej osobie ucznia przy hero skierowanym do rodzica; `/diagnoza/` to stub (nie test), `/o-nas/` draft copy do review; `/zakres-materialu/` istnieje.
- `TrustQuestions:` Czy „orientacyjny poziom” jest bezpiecznie wytłumaczony? (tak w FAQ i przy wyniku). Czy Premium nie wygląda na sprzedaż „teraz”? (oznaczone „wkrótce”, bez ceny).
- `OpenQuestions:` Czy rodzic na telefonie scrolluje do demo przed kliknięciem CTA? Czy mapa bez interakcji wystarcza do zrozumienia zależności umiejętności?
- `PotentialImprovements:` Stub lub działająca ścieżka diagnozy; mobilny chrome z CTA; ujednolicić głos odbiorcy w sekcji metody; drobne poprawki copy.
- `NextAction:` Rozbić na tickety/taski poniżej; właściciel wybiera priorytet przed publicznym launch.
- `OwnerDecisionNeeded:` no
- `Decision:` 2026-12-05 — completed in factory review: friction points split into tickets in `docs/product/backlog.md`.
- `RecommendationState:` prioritize
- `Confidence:` medium (obserwacja prototypu, bez testów z rodzicami)
- `Effort:` M
- `LabelsUsed:` DirectObservation | Hypothesis | OpenQuestion
