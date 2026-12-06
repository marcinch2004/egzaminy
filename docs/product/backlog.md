# Backlog

Tickets (`[Ticket]`: problem to solve, needs a direction) and tasks (`[Task]`: concrete fix) for the prototype and public pages. Moved from `docs/design/user-journeys.md` on 2026-12-05; that file keeps journeys only.

## Entry template

### YYYY-MM-DD — [Ticket] | [Task] Short title

- `Status:` proposed | prioritized | draft | completed | deferred | rejected
- `Audience:` parent | student | both
- `ProblemOrOpportunity:` ...
- `DirectObservation:` / `Hypothesis:` ...
- `NextAction:` ...
- `Effort:` S | M | L
- `Confidence:` low | medium | high
- `OwnerDecisionNeeded:` yes | no
- `RecommendationState:` explore | experiment | prioritize | defer | reject
- `LinkedExperiment:` / `NoExperimentBecause:` — one is required before `prioritize`
- `LabelsUsed:` VerifiedFact | DirectObservation | ResearchFinding | Hypothesis | Opinion | OpenQuestion

Rule: when `Status` is `completed`, `deferred` or `rejected`, `OwnerDecisionNeeded` must be `no`. The dashboard flags contradictions as **stale**.

## Entries

Newest first.

### 2026-12-06 — [Ticket] Wynik diagnozy bez konta znika po zamknięciu przeglądarki

- `Status:` proposed
- `Audience:` parent
- `ProblemOrOpportunity:` Bez konta wynik diagnozy jest trzymany tylko w sesji przeglądarki. Rodzic, który nie założy konta od razu (np. rozwiązuje z dzieckiem wieczorem, a decyduje następnego dnia), traci wynik i musi zaczynać od nowa.
- `DirectObservation:` Właściciel 2026-12-06: dane diagnozy bez konta żyją tylko w sesji przeglądarki.
- `Hypothesis:` Jasna informacja o utracie wyniku i lekka opcja zachowania go (e-mail) zwiększą liczbę rodziców, którzy wrócą i założą konto.
- `NextAction:` Propozycja dla aplikacji, do decyzji: (1) na ekranie wyniku komunikat „Wynik zniknie po zamknięciu przeglądarki”; (2) akcja główna „Załóż konto rodzica — zachowasz wynik i dostaniesz sesję próbną”, akcja druga „Wyślij wynik na mój e-mail” (podsumowanie + link do założenia konta z przypiętym wynikiem, ważny np. 14 dni); (3) opcjonalnie wynik w `localStorage` przez np. 7 dni. Wariant (2) wymaga zgody przy polu e-mail i opisu w polityce prywatności (wiadomość usługowa, por. decyzja 2026-11-15). Po wdrożeniu e-maila zaktualizować FAQ homepage (wersja docelowa w `docs/design/homepage-copy-proposals.md`, K8).
- `Effort:` M
- `Confidence:` medium
- `OwnerDecisionNeeded:` yes — czy wprowadzamy wysyłkę wyniku e-mailem i/lub dłuższe przechowywanie w przeglądarce
- `RecommendationState:` explore
- `NoExperimentBecause:` decyzja zakresu aplikacji; skuteczność zmierzyć po wdrożeniu (odsetek wyników zachowanych przez konto lub e-mail)
- `LabelsUsed:` DirectObservation | Hypothesis

### 2026-12-06 — [Ticket] Model dostępu Premium: do dnia egzaminu, a co z 7. klasą?

- `Status:` proposed
- `Audience:` parent
- `ProblemOrOpportunity:` Premium to jednorazowa opłata. Dostęp „na rok od zakupu” rozjeżdża się z celem (egzamin w maju 8. klasy): kupujący w styczniu płaci za miesiące po egzaminie, kupujący w czerwcu 7. klasy traci dostęp tuż przed egzaminem.
- `Decision:` 2026-12-06 — właściciel zatwierdził model „dostęp do dnia egzaminu w wybranym roku” (`docs/product/decisions.md`); homepage zapowiada „jednorazową opłatę za dostęp do dnia egzaminu — bez subskrypcji i automatycznego odnawiania”.
- `NextAction:` Zdecydować ofertę dla 7. klasy: (a) „dostęp do egzaminu 2028” obejmujący 7. i 8. klasę za wyższą cenę albo (b) dostęp roczny z tańszym przedłużeniem na 8. klasę. Sprawdzić, czy aplikacja ma treści na zakres 7. klasy. Cena pozostaje niepubliczna.
- `Effort:` S
- `Confidence:` medium
- `OwnerDecisionNeeded:` yes — oferta dla siódmoklasistów (a/b) i jej cena
- `RecommendationState:` explore
- `NoExperimentBecause:` decyzja biznesowa; można ją później sprawdzić w rozmowach z rodzicami 7. klasy
- `LabelsUsed:` DirectObservation | Hypothesis | OpenQuestion

### 2026-12-05 — [Ticket] Homepage layout review with the „impeccable” skill

- `Status:` completed
- `Audience:` both
- `ProblemOrOpportunity:` Owner wants a layout improvement proposal for the illustrated homepage, run through the „impeccable” design skill. On 2026-12-05 that skill was not installed (not in repo `.claude/skills`, `~/.claude/skills` or plugins), so the review was postponed.
- `Hypothesis:` A structured layout pass (hierarchy, grid and spacing rhythm, mobile, generic-looking sections) against `docs/design/design-direction.md` will surface concrete, prioritized fixes.
- `NextAction:` Install the „impeccable” skill, then run it on `prototype/homepage-illustrated/` and return a prioritized list of proposals. Proposals only: no code changes and no edits to approved copy without owner approval. Fallback if the skill stays unavailable: the same review done manually.
- `Effort:` M
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `Decision:` 2026-12-06 — skill zainstalowany; `/impeccable critique` wykonany (25/36, 31 ustaleń; raport w `.impeccable/critique/`). Plan etapów i zmiany treści K1–K10 uzgodnione z właścicielem; etap 1 (zgodność ze specyfikacją + K1–K10) wprowadzony. Dalsze etapy: nowe ilustracje, poprawki po Rundzie 1, lista przed publikacją.
- `RecommendationState:` prioritize
- `NoExperimentBecause:` review produces proposals only; any change it leads to gets its own ticket and test
- `LabelsUsed:` DirectObservation | Hypothesis

### 2026-12-05 — [Ticket] Mock `/o-nas/` layout variants A vs B (density + job split)

- `Status:` completed
- `Audience:` parent
- `ProblemOrOpportunity:` Draft `/o-nas/` is ~383 words across 6 sparse full-height sections. Research (`research/o-nas-about-page-practices.md`) weakens “too much copy”; strongest issue is low-density scroll + job overlap with homepage/zakres. Need owner-comparable layout mocks before copy approve / figurative art.
- `Evidence:`
  - ResearchFinding: NN/g low-density About hubs + authenticity > stock; ~3–5 trust jobs usually suffice (see research §4–5).
  - DirectObservation: Local review — long empty section frames, mild method/diagnose overlap, stub diagnose CTA (`docs/design/o-nas-review.md`).
  - Opinion: Prefer mock Position A (tight strip) and B (who + limits); C only if attached to six titles.
- `NextAction:` **D is live** at `prototype/homepage-illustrated/o-nas/`. Approve `o-nas-content-d.md`; team names + real photo. A/B/C (+ d.html) remain under `o-nas/warianty/`.
- `Effort:` M
- `Confidence:` high on problem framing (research + review); medium which of A/B ships
- `OwnerDecisionNeeded:` no
- `Decision:` 2026-12-05 — superseded: owner chose wariant D (see `docs/product/decisions.md`). Remaining copy/photo approval is tracked on the `/o-nas/` opportunity.
- `RecommendationState:` prioritize
- `RelatedOpportunity:` `docs/product/opportunities.md` — 2026-11-30 — `/o-nas/`
- `RelatedArtifacts:` `research/o-nas-about-page-practices.md` §8, `docs/design/o-nas-review.md`, `docs/design/o-nas-content.md`, `prototype/homepage-illustrated/o-nas/`, idea `docs/product/ideas/2026-11-30-o-nas-figurative-illustrations.md` (art still defer)
- `LabelsUsed:` ResearchFinding | DirectObservation | Opinion

### 2026-11-29 — [Ticket] Prototyp `/zakres-materialu/` z okazem D

- `Status:` draft
- `Audience:` parent
- `ProblemOrOpportunity:` Draft copy i decyzje UX/produktowe dla podstrony „Zobacz zakres materiału” są gotowe; brak prototypu HTML pod ścieżką `/zakres-materialu/`, więc link z homepage §03 nadal kończy się 404 w lokalnym serwerze.
- `DirectObservation:` Prototyp w `prototype/homepage-illustrated/zakres-materialu/` (sekcje 01–07 + okaz D); link §03 `/zakres-materialu/` działa przy serwowaniu katalogu Pages.
- `Hypothesis:` Po zatwierdzeniu copy rodzic w 60–75 s zrozumie źródło (podstawa + Informator CKE), non-claim wobec CKE oraz powrót Procenty → Ułamki.
- `NextAction:` Owner review copy + layout; micro-test 60–75 s; Pages po pushu `main`.
- `Effort:` M
- `Confidence:` high
- `OwnerDecisionNeeded:` yes — zatwierdzenie draft copy / polish (prototyp HTML zbudowany; status `draft` do czasu zatwierdzenia copy)
- `RecommendationState:` prioritize
- `LabelsUsed:` DirectObservation | Hypothesis
- `OwnerNote:` 2026-11-29 — zbudowano prototyp HTML/CSS; copy nadal draft w `zakres-materialu-content.md`
- `LinkedExperiment:` `docs/product/experiments.md` — 2026-12-05 — Runda 1 z rodzicami: strony zaufania + CTA na telefonie
- `RelatedArtifacts:` `prototype/homepage-illustrated/zakres-materialu/`, `docs/design/zakres-materialu-content.md`, `prototype/skill-map-decision/`

### 2026-11-29 — [Ticket] CTA destinations 404 in prototype

- `Status:` completed
- `Audience:` parent
- `ProblemOrOpportunity:` Główne CTA „Rozpocznij bezpłatną diagnozę” / „Wypróbuj…” / „…za darmo” oraz linki „Zobacz zakres materiału” i „Poznaj nas…” prowadzą do ścieżek, które w lokalnym prototypie zwracają HTTP 404.
- `DirectObservation:` `curl` na `http://127.0.0.1:8766/diagnoza/`, `/zakres-materialu/`, `/o-nas/` → 404; href w DOM to dokładnie te ścieżki.
- `Hypothesis:` Kliknięcie „martwego” CTA tuż przed launchem niszczy zaufanie silniej niż brak przycisku.
- `NextAction:` `/zakres-materialu/`, stub `/diagnoza/`, draft `/o-nas/` są w prototypie. Po merge design→app: podmienić stub diagnozy na prawdziwy test. Review copy `/o-nas/` (`docs/design/o-nas-content.md`).
- `Effort:` S
- `Confidence:` high
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `Decision:` 2026-12-05 — completed in factory review: `/diagnoza/`, `/o-nas/`, `/zakres-materialu/` exist in the prototype; swapping the diagnosis stub for the real flow belongs to the app spec.
- `LabelsUsed:` DirectObservation | Hypothesis
- `OwnerNote:` 2026-11-29 — approve, chcę dodać wszystkie potrzebne podstrony oprócz samego testu i sesji z zadaniami, bo to mamy we właściwej aplikacji. 2026-11-30 — decyzja: otwarta diagnoza (nie invite); stub `/diagnoza/` + draft `/o-nas/` dodane.

### 2026-11-29 — [Ticket] Mobile chrome: no nav, no header CTA

- `Status:` proposed
- `Audience:` parent
- `ProblemOrOpportunity:` Na 390×844 nawigacja sekcji ma `display: none`, przycisk `.top__cta` ma `display: none`, brak hamburgera — po scrollu rodzic nie ma stałego dojścia do diagnozy ani do sekcji.
- `DirectObservation:` `getComputedStyle` na mobile: nav `none`, header CTA `display:none` / szerokość 0; hero CTA nadal w pierwszym viewportcie (~y 643 przy wysokości 844).
- `Hypothesis:` Po zejściu do mapy/FAQ spada jasność „co kliknąć”, bo nie ma sticky CTA.
- `NextAction:` Zdecydować: sticky CTA, uproszczony mobile menu, albo świadomie zostawić tylko CTA w hero/finale.
- `Effort:` S
- `Confidence:` medium
- `OwnerDecisionNeeded:` yes — wybierz: CTA w headerze na mobile / uproszczone menu / tylko CTA w hero i finale
- `RecommendationState:` explore
- `VerifiedFact:` `docs/design/design-direction.md` §8 (Header): „Na mobile tylko marka — CTA hero jest od razu widoczne” — obecny stan to świadoma decyzja designu, nie przeoczenie.
- `Opinion:` 2026-12-05 — najtańsza zmiana, jeśli runda testu pokaże problem: pokazać istniejący `.top__cta` także poniżej 700 px (komponent już jest, tylko `display: none`); sprawdzić w rundzie testu.
- `LinkedExperiment:` `docs/product/experiments.md` — 2026-12-05 — Runda 1 z rodzicami: strony zaufania + CTA na telefonie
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
- `LabelsUsed:` DirectObservation

### 2026-11-29 — [Task] Mobile: keep product demo discoverable above long scroll

- `Status:` exploring
- `Audience:` parent
- `ProblemOrOpportunity:` Na mobile demo zadania zaczyna się ~y 897 przy wysokości 844 — w pierwszym screenie widać tylko fragment nagłówka demo; pełna interakcja wymaga scrolla.
- `DirectObservation:` Pozycje DOM na 390×844: hero wysokość ~1561, `#task` ~y 897; screenshot mobile-hero ucina „Sprawdź, jak pomagamy”.
- `Hypothesis:` Bez demo rodzic klika CTA na samym tekście zaufania — OK dla konwersji, słabiej dla zrozumienia metody.
- `NextAction:` Rozważyć mocniejszy peek / krótszy hero / kolejność bloku demo; bez zmiany copy.
- `Effort:` M
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `RecommendationState:` explore
- `LabelsUsed:` DirectObservation | Hypothesis
- `OwnerNote:` 2026-11-29 — zrobić research, jakie rozwiązanie jest najlepsze na mobile. 2026-12-05 — factory review: research jeszcze nie zrobiony → `exploring`.
