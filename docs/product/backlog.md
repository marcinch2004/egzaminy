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

### 2026-12-06 — [Ticket] `/o-nas/`: mapa metody pokazuje abstrakcję zamiast opisanej historii

- `Status:` proposed
- `Audience:` parent
- `ProblemOrOpportunity:` Tekst sekcji 03 opowiada konkret (procenty → ułamki), a mapa pod nim pokazuje abstrakcyjne węzły „Baza / Powiązanie / Trudniejsze” i „Sesja dziś” jako punkt, choć legenda mówi, że punkt to umiejętność. Rodzic musi sam przełożyć jedno na drugie.
- `DirectObservation:` Krytyka 2026-12-06 (F2, F9, F17, F19): powrót to kobaltowa linia bez strzałki (design-direction §9.3 wymaga koralowej przerywanej ze strzałką); kreski przechodzą przez napis „Powiązanie”; podpisy faz zmieniają się co <1 s; na 390 px napisy mają ok. 7 px; dwa podpisy mapy się różnią („cykl nauki” vs „cykl sesji”); SVG w `<img>` nie ładuje fontu.
- `Hypothesis:` Mapa opowiadająca tę samą historię co tekst skróci sekcję i będzie najmocniejszym dowodem „jasnej metody”.
- `NextAction:` Właściciel pracuje nad mapą. Propozycja:
  1. Węzły z przykładu: **Ułamki** (półpełny, „warto utrwalić”) → **Procenty** (koral, „tu jest trudność”) → **Równania** (pusty kobalt, „następny krok”).
  2. Łuk w przód kobaltowy; powrót Procenty → Ułamki koralową przerywaną linią ze strzałką (jak `.arc-return` na `/zakres-materialu/`: ten sam komponent, ta sama wymowa na obu stronach).
  3. Zamiast węzła „Sesja dziś”: okrąg wokół aktywnego węzła.
  4. Fazy jako `ol` w HTML pod mapą (prawdziwy font, czytelne na telefonie): „1. Procenty nie wychodzą · 2. Krótka powtórka ułamków · 3. Wracamy do procentów, pewniej”. Jeden podpis zamiast dwóch.
  5. Ruch: jeden przebieg ok. 7 s po wejściu w widok, potem pełny stan; przy „ogranicz ruch” od razu pełny stan.
  6. SVG wstawione w HTML (font Schibsted), na telefonie wersja pionowa albo napisy tylko w `ol`.
- `Effort:` M
- `Confidence:` medium
- `OwnerDecisionNeeded:` yes — czy idziemy w propozycję (z komponentem z `/zakres-materialu/`), czy we własną wersję właściciela
- `RecommendationState:` explore
- `NoExperimentBecause:` zgodność z kierunkiem artystycznym i treścią sekcji; czytelność sprawdzić w rundzie z rodzicami
- `RelatedArtifacts:` `prototype/homepage-illustrated/o-nas/method-map-loop.svg`, `prototype/homepage-illustrated/zakres-materialu/index.html` (`.arc-return`), `docs/design/design-direction.md` §9.3
- `LabelsUsed:` DirectObservation | Hypothesis | Opinion

### 2026-12-06 — [Ticket] `/o-nas/`: zduplikowana treść z homepage

- `Status:` proposed
- `Audience:` parent
- `ProblemOrOpportunity:` Rodzic klika na homepage „Poznaj nas i naszą metodę nauki” i na `/o-nas/` czyta to, co już zna. Strona zaufania nie dodaje nowej informacji.
- `DirectObservation:` Krytyka 2026-12-06: F10 — zdanie „Jesteśmy małym zespołem, który łączy perspektywę rodziców z zainteresowaniem edukacją i technologią.” jest słowo w słowo w homepage §06 (po K14) i w `/o-nas/` §02; F11 — H2 §02 „Tworzymy coś, z czego sami chcielibyśmy korzystać.” powtarza homepage „Stworzyliśmy aplikację, której sami potrzebowaliśmy”; F17 — mapa ma dwa podpisy.
- `NextAction:` Zostawić zdanie na homepage (zatwierdzone K14). Na `/o-nas/` §02 zamiast niego: kim jesteśmy konkretnie (przed publikacją imiona i role, decyzja 2026-12-06); do tego czasu jedno zdanie, które dodaje nowy fakt, nie powtarza strony głównej. Przepisać H2 §02 (propozycja: „Budujemy to, czego brakowało nam przy własnych dzieciach.”). Propozycje tekstu do akceptacji.
- `Effort:` S
- `Confidence:` high
- `OwnerDecisionNeeded:` yes — akceptacja tekstu §02
- `RecommendationState:` explore
- `NoExperimentBecause:` higiena treści; nie wymaga testu
- `LabelsUsed:` DirectObservation | Opinion

### 2026-12-06 — [Ticket] `/o-nas/`: zaufanie przez konkret, nie deklaracje

- `Status:` proposed
- `Audience:` parent
- `ProblemOrOpportunity:` Strona deklaruje uczciwość i metodę, ale ich nie pokazuje. Lękliwy rodzic dostaje obietnice bez dowodu.
- `DirectObservation:` Krytyka 2026-12-06: F14 — §04 obiecuje „rzetelnie pokazywać możliwości naszego narzędzia i jego ograniczenia”, a strona nie podaje żadnego ograniczenia; F15 — §03 kończy się „To właśnie ta perspektywa leży u podstaw naszej metody” bez mechanizmu (diagnoza → sesja → powrót do podstaw); F22 — hero kończy „Z tej potrzeby powstało egzaminy.net.” bez jednego zdania, co produkt robi.
- `NextAction:` Propozycje tekstu: (1) 2–3 konkretne ograniczenia w §04, np. „Wynik diagnozy to orientacyjny wskaźnik, nie prognoza wyniku egzaminu.”; (2) w §03 jedno zdanie o mechanizmie: „Dlatego diagnoza sprawdza też umiejętności, na których opiera się dany temat, a sesja zaczyna od nich, zanim wróci do procentów.”; (3) koniec hero: „Z tej potrzeby powstało egzaminy.net: narzędzie, które po krótkiej diagnozie podpowiada, co ćwiczyć dalej.” Fakty sprawdzić z `product-context.md`.
- `Effort:` S
- `Confidence:` medium
- `OwnerDecisionNeeded:` yes — akceptacja tekstów
- `RecommendationState:` prioritize
- `LinkedExperiment:` `docs/product/experiments.md` — 2026-12-05 — Runda 1 z rodzicami: strony zaufania + CTA na telefonie
- `LabelsUsed:` DirectObservation | Hypothesis

### 2026-12-06 — [Ticket] `/o-nas/`: jakość treści i język do rodzica

- `Status:` proposed
- `Audience:` parent
- `ProblemOrOpportunity:` Część tekstu brzmi jak strona dowolnej firmy technologicznej albo jak notatka zespołu produktowego, nie jak rozmowa z rodzicem.
- `DirectObservation:` Krytyka 2026-12-06: F12 — §05 „Dobry produkt powstaje w rozmowie z użytkownikami”, „czy aplikacja działa poprawnie”; F11 — §02 ogólniki („coś”, „rozwiązania”, „rzeczywiste problemy”, „kolejne narzędzia”); przekonania 2–3 w §04 pasowałyby do każdej strony „O nas”.
- `NextAction:` Propozycje: §05 H2 „Napisz nam, co działa, a co nie.”, treść „Czytamy każdą wiadomość od rodziców, uczniów i nauczycieli. Twoje uwagi decydują, co poprawimy najpierw.”; §02 treść „Nie chcemy dokładać dziecku kolejnej aplikacji. Chcemy, żeby wieczorem było jasne, co ćwiczyć.”; przekonania 2–3 przepisać na konkretne zachowania produktu. Do akceptacji.
- `Effort:` S
- `Confidence:` medium
- `OwnerDecisionNeeded:` yes — akceptacja tekstów
- `RecommendationState:` explore
- `NoExperimentBecause:` jakość tekstu; ocenić w rundzie z rodzicami razem z ticketem o zaufaniu
- `LabelsUsed:` DirectObservation | Opinion

### 2026-12-06 — [Ticket] `/o-nas/`: spójność przekazu z homepage

- `Status:` proposed
- `Audience:` parent
- `ProblemOrOpportunity:` Po przejściu z homepage rodzic trafia na inną formę zwracania się, inne nazwy i inną symbolikę. Strona wygląda na część innego serwisu.
- `DirectObservation:` Krytyka 2026-12-06: F8 — „masz” (:164) obok „Zacznijcie… zobaczcie… Waszym” (:184), a homepage mówi do rodzica w liczbie pojedynczej (K11); F16 — symbole sekcji niezgodne ze znaczeniem w systemie (hero `g--ring`, metoda `g--point`, trzy razy `g--line`); F20 — „Wierzymy” w nawigacji to czasownik obok rzeczowników; przycisk w nagłówku „Rozpocznij diagnozę” zamiast „Rozpocznij bezpłatną diagnozę” (K2); F21 — `decisions.md` (2026-12-05) podaje H1 „Mały zespół / jasna metoda”, którego na stronie nie ma.
- `NextAction:` Liczba pojedyncza w całej stronie (np. finał: „Zacznij od bezpłatnej diagnozy i zobacz, czy nasze podejście odpowiada potrzebom Twojego dziecka.”); symbole: hero `g--point`, zespół `g--pair`, metoda `g--arc`, przekonania `g--ring`, kontakt `g--line`; nawigacja „Wartości”; nazwa przycisku jak K2; poprawić wpis w `decisions.md`. Tekst do akceptacji, reszta to kod.
- `Effort:` S
- `Confidence:` high
- `OwnerDecisionNeeded:` yes — akceptacja tekstów (forma „Ty”, „Wartości”)
- `RecommendationState:` explore
- `NoExperimentBecause:` spójność z zatwierdzonymi decyzjami K2 i K11; nie wymaga testu
- `LabelsUsed:` DirectObservation

### 2026-12-06 — [Ticket] `/o-nas/`: ścieżka rodzica i układ (UX/UI)

- `Status:` proposed
- `Audience:` parent
- `ProblemOrOpportunity:` Na telefonie rodzic czyta ok. 5000 px bez żadnego przycisku diagnozy i bez nawigacji. Na desktopie cała treść stoi w jednej wąskiej kolumnie, a zdjęcie spycha historię pod pierwszy ekran. Kontakt i diagnoza wyglądają na równie ważne.
- `DirectObservation:` Krytyka 2026-12-06: F4 — na 390 px pierwszy przycisk diagnozy po ok. 5000 px (strona 5512 px); F6 — brak nawigacji na telefonie; F5 — treść w kolumnach 3–9/10, prawe ~35% puste, 434 słowa na 5662 px, pierwsza linia historii na y≈880 przy 1440×900 (kierunek §5: „asymetria zamiast kart”); F3 — „Skontaktuj się z nami” i „Rozpocznij bezpłatną diagnozę” to dwa jednakowe `.btn`.
- `Hypothesis:` Przycisk diagnozy po sekcji metody (03) złapie rodzica w momencie, gdy metoda go przekonała.
- `NextAction:` (1) `.arrow-link` do diagnozy pod sekcją 03; (2) od 1100 px: hero H1 + historia w kolumnach 3–8, zdjęcie w 9–12; mapa obok tekstu metody; (3) kontakt jako `.arrow-link` / link tekstowy, nie `.btn`; (4) nawigację na telefonie rozstrzyga ticket 2026-11-29 „Mobile chrome”.
- `Effort:` M
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `LinkedExperiment:` `docs/product/experiments.md` — 2026-12-05 — Runda 1 z rodzicami: strony zaufania + CTA na telefonie
- `LabelsUsed:` DirectObservation | Hypothesis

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
