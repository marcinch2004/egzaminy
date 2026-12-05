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
- `EvidenceLabels:` VerifiedFact | DirectObservation | ResearchFinding | Hypothesis | Opinion | OpenQuestion

## Active entries

Newest first. Ticket/task entries below use `Status` so the factory dashboard lists them as open items.

### 2026-12-05 — [Ticket] Mock `/o-nas/` layout variants A vs B (density + job split)

- `Status:` prioritized
- `Audience:` parent
- `ProblemOrOpportunity:` Draft `/o-nas/` is ~383 words across 6 sparse full-height sections. Research (`research/o-nas-about-page-practices.md`) weakens “too much copy”; strongest issue is low-density scroll + job overlap with homepage/zakres. Need owner-comparable layout mocks before copy approve / figurative art.
- `Evidence:`
  - ResearchFinding: NN/g low-density About hubs + authenticity > stock; ~3–5 trust jobs usually suffice (see research §4–5).
  - DirectObservation: Local review — long empty section frames, mild method/diagnose overlap, stub diagnose CTA (`docs/design/o-nas-review.md`).
  - Opinion: Prefer mock Position A (tight strip) and B (who + limits); C only if attached to six titles.
- `NextAction:` **D is live** at `prototype/homepage-illustrated/o-nas/`. Approve `o-nas-content-d.md`; team names + real photo. A/B/C (+ d.html) remain under `o-nas/warianty/`.
- `Effort:` M
- `Confidence:` high on problem framing (research + review); medium which of A/B ships
- `OwnerDecisionNeeded:` yes — choose Position A vs B (C optional)
- `RecommendationState:` prioritize
- `RelatedOpportunity:` `docs/product/opportunities.md` — 2026-11-30 — `/o-nas/`
- `RelatedArtifacts:` `research/o-nas-about-page-practices.md` §8, `docs/design/o-nas-review.md`, `docs/design/o-nas-content.md`, `prototype/homepage-illustrated/o-nas/`, idea `docs/product/ideas/2026-11-30-o-nas-figurative-illustrations.md` (art still defer)
- `EvidenceLabels:` ResearchFinding | DirectObservation | Opinion
- `LabelsUsed:` ResearchFinding | DirectObservation | Opinion

### 2026-11-29 — [Ticket] Prototyp `/zakres-materialu/` z okazem D

- `Status:` completed
- `Audience:` parent
- `ProblemOrOpportunity:` Draft copy i decyzje UX/produktowe dla podstrony „Zobacz zakres materiału” są gotowe; brak prototypu HTML pod ścieżką `/zakres-materialu/`, więc link z homepage §03 nadal kończy się 404 w lokalnym serwerze.
- `DirectObservation:` Prototyp w `prototype/homepage-illustrated/zakres-materialu/` (sekcje 01–07 + okaz D); link §03 `/zakres-materialu/` działa przy serwowaniu katalogu Pages.
- `Hypothesis:` Po zatwierdzeniu copy rodzic w 60–75 s zrozumie źródło (podstawa + Informator CKE), non-claim wobec CKE oraz powrót Procenty → Ułamki.
- `NextAction:` Owner review copy + layout; micro-test 60–75 s; Pages po pushu `main`.
- `Effort:` M
- `Confidence:` high
- `OwnerDecisionNeeded:` yes — zatwierdzenie draft copy / polish
- `RecommendationState:` prioritize
- `EvidenceLabels:` DirectObservation | Hypothesis
- `LabelsUsed:` DirectObservation | Hypothesis
- `OwnerNote:` 2026-11-29 — zbudowano prototyp HTML/CSS; copy nadal draft w `zakres-materialu-content.md`
- `RelatedArtifacts:` `prototype/homepage-illustrated/zakres-materialu/`, `docs/design/zakres-materialu-content.md`, `prototype/skill-map-decision/`

### 2026-11-29 — Parent homepage scan → diagnoza (illustrated prototype)

- `Status:` prioritized
- `Audience:` parent
- `SourceType:` prototype observation
- `Scenario:` Rodzic otwiera `prototype/homepage-illustrated` (desktop 1440×900 i mobile 390×844) i szuka: czy ufa stronie, czy rozumie metodę, czy wie, co kliknąć dalej.
- `Goal:` Zrozumieć ofertę i uruchomić bezpłatną diagnozę.
- `Steps:` 1) Hero (obietnica + CTA). 2) Demo zadania z wyjaśnieniem błędu. 3) Plan 3 kroków + wynik demonstracyjny. 4) Mapa umiejętności. 5) Dla rodzica/ucznia. 6) Free/Premium. 7) FAQ. 8) Końcowe CTA.
- `FrictionPoints:` Na mobile brak nawigacji i CTA w headerze; demo zadania pod pierwszym viewportem; kroki „Jak to działa?” w drugiej osobie ucznia przy hero skierowanym do rodzica; `/diagnoza/` to stub (nie test), `/o-nas/` draft copy do review; `/zakres-materialu/` istnieje.
- `TrustQuestions:` Czy „orientacyjny poziom” jest bezpiecznie wytłumaczony? (tak w FAQ i przy wyniku). Czy Premium nie wygląda na sprzedaż „teraz”? (oznaczone „wkrótce”, bez ceny).
- `OpenQuestions:` Czy rodzic na telefonie scrolluje do demo przed kliknięciem CTA? Czy mapa bez interakcji wystarcza do zrozumienia zależności umiejętności?
- `PotentialImprovements:` Stub lub działająca ścieżka diagnozy; mobilny chrome z CTA; ujednolicić głos odbiorcy w sekcji metody; drobne poprawki copy.
- `EvidenceLabels:` DirectObservation | Hypothesis | OpenQuestion
- `NextAction:` Rozbić na tickety/taski poniżej; właściciel wybiera priorytet przed publicznym launch.
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `Confidence:` medium (obserwacja prototypu, bez testów z rodzicami)
- `Effort:` M
- `LabelsUsed:` DirectObservation | Hypothesis | OpenQuestion

### 2026-11-29 — [Ticket] CTA destinations 404 in prototype

- `Status:` prioritized
- `Audience:` parent
- `ProblemOrOpportunity:` Główne CTA „Rozpocznij bezpłatną diagnozę” / „Wypróbuj…” / „…za darmo” oraz linki „Zobacz zakres materiału” i „Poznaj nas…” prowadzą do ścieżek, które w lokalnym prototypie zwracają HTTP 404.
- `DirectObservation:` `curl` na `http://127.0.0.1:8766/diagnoza/`, `/zakres-materialu/`, `/o-nas/` → 404; href w DOM to dokładnie te ścieżki.
- `Hypothesis:` Kliknięcie „martwego” CTA tuż przed launchem niszczy zaufanie silniej niż brak przycisku.
- `NextAction:` `/zakres-materialu/`, stub `/diagnoza/`, draft `/o-nas/` są w prototypie. Po merge design→app: podmienić stub diagnozy na prawdziwy test. Review copy `/o-nas/` (`docs/design/o-nas-content.md`).
- `Effort:` S
- `Confidence:` high
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `EvidenceLabels:` DirectObservation | Hypothesis
- `LabelsUsed:` DirectObservation | Hypothesis
- `OwnerNote:` 2026-11-29 — approve, chcę dodać wszystkie potrzebne podstrony oprócz samego testu i sesji z zadaniami, bo to mamy we właściwej aplikacji. 2026-11-30 — decyzja: otwarta diagnoza (nie invite); stub `/diagnoza/` + draft `/o-nas/` dodane.

### 2026-11-29 — [Ticket] Mobile chrome: no nav, no header CTA

- `Status:` prioritized
- `Audience:` parent
- `ProblemOrOpportunity:` Na 390×844 nawigacja sekcji ma `display: none`, przycisk `.top__cta` ma `display: none`, brak hamburgera — po scrollu rodzic nie ma stałego dojścia do diagnozy ani do sekcji.
- `DirectObservation:` `getComputedStyle` na mobile: nav `none`, header CTA `display:none` / szerokość 0; hero CTA nadal w pierwszym viewportcie (~y 643 przy wysokości 844).
- `Hypothesis:` Po zejściu do mapy/FAQ spada jasność „co kliknąć”, bo nie ma sticky CTA.
- `NextAction:` Zdecydować: sticky CTA, uproszczony mobile menu, albo świadomie zostawić tylko CTA w hero/finale.
- `Effort:` S
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `RecommendationState:` explore
- `EvidenceLabels:` DirectObservation | Hypothesis
- `LabelsUsed:` DirectObservation | Hypothesis

### 2026-11-29 — [Ticket] Method voice: parent hero vs student “how” steps

- `Status:` proposed
- `Audience:` parent
- `ProblemOrOpportunity:` Hero mówi do rodzica („Twoje dziecko”), a kroki 1–3 w „Jak to działa?” używają głosu ucznia („Sprawdź, co już umiesz”).
- `DirectObservation:` Nagłówki kroków w DOM: „Sprawdź, co już umiesz”, „Ucz się na własnym poziomie”, „Sprawdzaj swoje postępy”; lead sekcji wspomina rodzica obserwującego postępy.
- `Hypothesis:` Rodzic może chwilowo nie wiedzieć, czy strona jest „dla mnie” czy „dla dziecka”, co osłabia zrozumienie metody.
- `NextAction:` Nie zmieniać zatwierdzonego copy bez zgody; jeśli problem się potwierdzi — osobna decyzja copy / mikrokopia przy krokach.
- `Effort:` S
- `Confidence:` low
- `OwnerDecisionNeeded:` yes
- `RecommendationState:` explore
- `EvidenceLabels:` DirectObservation | Hypothesis
- `LabelsUsed:` DirectObservation | Hypothesis

### 2026-11-29 — [Ticket] Skill map comprehension without interaction

- `Status:` proposed
- `Audience:` parent
- `ProblemOrOpportunity:` Sekcja mapy pokazuje legendę trzech stanów i graf zależności, ale nie ma CTA w samej sekcji; zrozumienie „dlaczego wracamy do podstaw” zależy od odczytania wizualizacji + listy.
- `DirectObservation:` Tag „Przykład — dane demonstracyjne”; legenda Dobrze poszło / Warto utrwalić / Warto powtórzyć; lista węzłów z „Prowadzi do: …”; brak `<a class="btn">` wewnątrz `#mapa`.
- `Hypothesis:` Część rodziców zobaczy ładny graf, ale nie zwiąże go z codzienną sesją / adaptacją.
- `NextAction:` Wybrać wśród `prototype/skill-map-decision/?variant=A|B|C` (I w stylu „Wynik diagnozy”; beat 2 na --raised). Micro-test. Nie scalać do homepage-illustrated bez decyzji.
- `Effort:` M
- `Confidence:` medium
- `OwnerDecisionNeeded:` yes
- `OwnerNote:` 2026-11-29 — Owner wybrał I (Diagnoza→decyzja), potem **B** jako bazę. Lab: A/B/C + **D** = B + łuki + copy rodzica (B nietknięte). PM: `prototype/skill-map-decision/PM-REVIEW-B.md`. UX: --raised. homepage-illustrated nietknięty.
- `RecommendationState:` experiment
- `EvidenceLabels:` DirectObservation | Hypothesis | OpenQuestion
- `LabelsUsed:` DirectObservation | Hypothesis | OpenQuestion

### 2026-11-29 — [Task] Fix typo „cwiczeń” in parent/student section

- `Status:` completed
- `Audience:` both
- `ProblemOrOpportunity:` W sekcji „Dla rodzica i ucznia” widać „Kilka minut cwiczeń” bez polskiego „ć”.
- `DirectObservation:` Tekst z `#rodzic-uczen` w runtime: „Kilka minut cwiczeń”.
- `NextAction:` Done — poprawione w `homepage-content.md` i `prototype/homepage-illustrated/`.
- `Effort:` S
- `Confidence:` high
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `EvidenceLabels:` DirectObservation
- `LabelsUsed:` DirectObservation

### 2026-11-29 — [Task] Fix double period in how-step 2

- `Status:` completed
- `Audience:` parent
- `ProblemOrOpportunity:` W opisie kroku 2 jest podwójna kropka: „bezpłatnie..”.
- `DirectObservation:` Treść listitem kroku 2 w DOM kończy się „bezpłatnie..”.
- `NextAction:` Done — poprawione w `homepage-content.md` i `prototype/homepage-illustrated/`.
- `Effort:` S
- `Confidence:` high
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `EvidenceLabels:` DirectObservation
- `LabelsUsed:` DirectObservation

### 2026-11-29 — [Task] Mobile: keep product demo discoverable above long scroll

- `Status:` prioritized
- `Audience:` parent
- `ProblemOrOpportunity:` Na mobile demo zadania zaczyna się ~y 897 przy wysokości 844 — w pierwszym screenie widać tylko fragment nagłówka demo; pełna interakcja wymaga scrolla.
- `DirectObservation:` Pozycje DOM na 390×844: hero wysokość ~1561, `#task` ~y 897; screenshot mobile-hero ucina „Sprawdź, jak pomagamy”.
- `Hypothesis:` Bez demo rodzic klika CTA na samym tekście zaufania — OK dla konwersji, słabiej dla zrozumienia metody.
- `NextAction:` Rozważyć mocniejszy peek / krótszy hero / kolejność bloku demo; bez zmiany copy.
- `Effort:` M
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `RecommendationState:` explore
- `EvidenceLabels:` DirectObservation | Hypothesis
- `LabelsUsed:` DirectObservation | Hypothesis
- `OwnerNote:` 2026-11-29 — zrobić research, jakie rozwiązanie jest najlepsze na mobile

