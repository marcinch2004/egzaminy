# Backlog

Tickets (`[Ticket]`: problem to solve, needs a direction) and tasks (`[Task]`: concrete fix) for the prototype and public pages. Moved from `docs/design/user-journeys.md` on 2026-12-05; that file keeps journeys only.

Zadania zatwierdzonej strony `prototype/homepage-plansza/` są na osobnej tablicy: `docs/product/backlog-homepage-plansza.md`.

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

### 2026-12-06 — [Task] `/zakres-materialu/`: dostępność i błędy CSS

- `Status:` completed
- `Outcome:` 2026-12-06 — zrobione: selektor `.zm-steps div > span` (numery 24 px/800 kobalt), `--coral-ink` dla koralowego tekstu (5,7:1), kropka na łuku startuje po wejściu w widok, przechodzi 2 razy i zatrzymuje się na „Procenty” (przy „ogranicz ruch” ukryta), linki źródeł 44 px na telefonie, SVG bez sprzecznych atrybutów, sr-only „(otwiera się w nowej karcie)”, strzałka ↗ bez podkreślenia. Nazwy „PDF Informatora (BIP)” nie zmieniano (tekst).
- `Audience:` parent
- `ProblemOrOpportunity:` Numery kroków w okazie są zepsute, koralowy tekst nie spełnia AA, a kilka drobnych rzeczy utrudnia korzystanie z czytnikiem ekranu i na telefonie.
- `DirectObservation:` Krytyka 2026-12-06 (przegląd i detektor niezależnie): F5 — `.zm-steps span` (0,1,1, `styles.css:332`) nadpisuje `.zm-steps__n` (0,1,0, `:319`), więc numery 1/2/3 to szary szeryf 16 px zamiast kobaltu 24 px/800; F9 — koral #D9573A na tle papieru 3,4–3,7:1 (`.zm-layer__bridge`, krok „2”, napisy łuku), `--coral-ink` daje 5,7:1; F17 — kropka na łuku krąży bez końca (`repeatCount="indefinite"`, WCAG 2.2.2); F18 — linki do źródeł 23 px wysokości; F23 — `<svg role="img" aria-hidden="true">` w podwójnej `figure`; F24 — linki otwierają nową kartę bez uprzedzenia, strzałka ↗ podkreślona.
- `NextAction:` Selektor `.zm-steps div > span` dla opisu kroku; `--coral-ink` dla tekstu, `--coral` tylko dla linii i wypełnień; `repeatCount="2" fill="freeze"` (albo start/stop po wejściu w widok); `min-height: 44px` dla linków źródeł poniżej 700 px; usunąć `role="img"` i `aria-label` zewnętrznej figury; `.zm-ext{display:inline-block}` i sr-only „(otwiera się w nowej karcie)”.
- `Effort:` S
- `Confidence:` high
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `NoExperimentBecause:` błędy techniczne i wymagania WCAG; nie wymagają testu
- `LabelsUsed:` DirectObservation | VerifiedFact

### 2026-12-06 — [Task] `/zakres-materialu/`: okaz i łuk na telefonie

- `Status:` completed
- `Outcome:` 2026-12-06 — zrobione: odstęp 32 px i linia między połowami okazu poniżej 700 px; napisy łuku na 390 px mają ok. 12–13 px; napis „← sesja może wrócić” nad szczytem łuku; `text-wrap: pretty` w podpisie.
- `Audience:` parent
- `ProblemOrOpportunity:` Na telefonie najważniejsza sekcja strony (05) jest najtrudniejsza do przeczytania.
- `DirectObservation:` Krytyka 2026-12-06: F6 — poniżej 700 px połowy okazu „Po diagnozie” i „W codziennej sesji” zlewają się (0 px odstępu, „Geometria płaska 71%” wchodzi w „W CODZIENNEJ SESJI”); F7 — przy 390 px napisy łuku mają 7–9 px; F8 — napis „← sesja może wrócić” (y=42) nachodzi na łuk; detektor: przy 390 px słowo „dział.” zostaje samo w ostatniej linii podpisu łuku.
- `NextAction:` Poniżej 700 px: `.zm-okaz__act{margin-top:32px;padding-top:28px;border-top:1px solid var(--rule)}`; napisy łuku powiększone w CSS albo przeniesione do HTML (min. 12 px po przeskalowaniu); napis nad szczytem łuku (y≈12) albo usunięty (patrz ticket o powtórzeniach); `text-wrap: pretty` w podpisie.
- `Effort:` S
- `Confidence:` high
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `NoExperimentBecause:` czytelność mierzalna w przeglądarce; nie wymaga testu
- `LabelsUsed:` DirectObservation

### 2026-12-06 — [Ticket] `/zakres-materialu/`: warstwy szkoły do góry nogami

- `Status:` completed
- `Outcome:` 2026-12-06 — zrobione (wariant: połączenie sekcji 03 i 04, decyzja właściciela): warstwy od góry Egzamin → Rozszerzenie → Fundament, także w DOM; warstwa „Egzamin” ma cztery wymagania ogólne w pełnym brzmieniu z numeracją I–IV i podpisem; nagłówek dawnej sekcji 04 usunięty, jej lead w głowie sekcji 03; kotwica `#wymagania` na warstwie „Egzamin”; sekcje przenumerowane (01–06). Strona krótsza o ok. 300 px na 1440.
- `Audience:` parent
- `ProblemOrOpportunity:` Nagłówek mówi „Pod egzaminem leży cała szkoła podstawowa”, a rysunek stawia Fundament (IV–VI) na górze i Egzamin na dole. Obraz przeczy metaforze.
- `DirectObservation:` Krytyka 2026-12-06: F1 — kolejność `.zm-layers` w `index.html:126-157`; F14 — warstwa „Egzamin” skraca wymagania do „Informacje” i „Reprezentacje”, a sekcja 04 zaraz potem podaje je w pełnym brzmieniu (draft sam zastrzega „nie skróty-pill alone”).
- `NextAction:` Kolejność od góry: Egzamin → Rozszerzenie → Fundament (`flex-direction: column-reverse` przy zachowaniu kolejności w DOM od dołu albo zmiana DOM). Zamiast skróconych wymagań w warstwie Egzamin jedna linia: „Cztery wymagania ogólne — niżej” z linkiem do `#wymagania`; albo połączyć sekcję 04 z górną warstwą.
- `Effort:` S
- `Confidence:` high
- `OwnerDecisionNeeded:` resolved 2026-12-06 — połączenie sekcji 03 i 04
- `RecommendationState:` explore
- `NoExperimentBecause:` sprzeczność obrazu z nagłówkiem; nie wymaga testu
- `LabelsUsed:` DirectObservation

### 2026-12-06 — [Ticket] `/zakres-materialu/`: powtórzenia i nadmiar zastrzeżeń

- `Status:` completed
- `Outcome:` 2026-12-06 — zrobione po akceptacji propozycji (17 punktów): „sesja może wrócić” z 9 do 4 (most w 03, lead 04, tytuł kroku 2, napis na łuku; usunięte zdanie pod warstwami i podpis łuku, skrócone opisy kroków 1–2); zastrzeżenie o CKE w pełnym brzmieniu tylko w Źródłach, w hero pozytywnie („Dobór zadań i dopasowanie do dziecka opracowujemy w egzaminy.net.”), z drobnego druku okazu zdanie o CKE usunięte; z listy w Źródłach usunięty punkt powtarzający lead, punkt o „okazach marketingowych” przepisany na język rodzica, nagłówek „Co warto wiedzieć”; pasek okazu tylko z oznaczeniem danych demonstracyjnych. Otwarte: potwierdzenie prawne, że jedno zastrzeżenie o CKE wystarcza.
- `Audience:` parent
- `ProblemOrOpportunity:` Strona ma więcej powtórzeń i zastrzeżeń niż treści. Lękliwy rodzic czyta „bez certyfikatu Komisji”, zanim zobaczy jakąkolwiek wartość, a koniec strony zostawia go z wątpliwością.
- `DirectObservation:` Krytyka 2026-12-06: F2 — „sesja może wrócić” ok. 7 razy (`:146`, `:159`, `:208`, `:258-259`, `:303`, `:306`), przy czym `:159` powtarza zdanie tuż nad nim; F13 — zastrzeżenie, że CKE nie certyfikuje, 5 razy (`:56`, `:89`, `:310`, `:340-341`); F22 — okaz podpisany trzy razy („Diagnoza → sesja”, „Po diagnozie → sesja”, „Po diagnozie”); sekcja 06 kończy się zdaniem o niezweryfikowanych przykładach tuż przed CTA.
- `Hypothesis:` Mniej zastrzeżeń w górnej części strony i koniec na sekcji 05 zwiększą zaufanie bez utraty uczciwości.
- `NextAction:` Propozycje tekstu: „sesja może wrócić” zostaje w 03 (tylko linia mostu, usunąć `:159`), w leadzie 05 i w kroku 2; z łuku zostaje napis albo podpis. Zastrzeżenie o CKE zostaje w 06 i w drobnym druku okazu; w hero pozytywnie: „Dobór zadań i dopasowanie do dziecka opracowujemy w egzaminy.net.” (do sprawdzenia prawnego). Figcaption okazu tylko z oznaczeniem danych demonstracyjnych. Do akceptacji.
- `Effort:` S
- `Confidence:` medium
- `OwnerDecisionNeeded:` resolved 2026-12-06 — teksty zaakceptowane; zostaje sprawdzenie prawne zastrzeżenia o CKE (przed publikacją)
- `RecommendationState:` explore
- `LinkedExperiment:` `docs/product/experiments.md` — 2026-12-05 — Runda 1 z rodzicami: strony zaufania + CTA na telefonie
- `LabelsUsed:` DirectObservation | Hypothesis

### 2026-12-06 — [Ticket] `/zakres-materialu/`: jedna nazwa materiału i spójny przykład

- `Summary:` Na podstronie z zakresem materiału te same działy mają różne nazwy, a przykład wraca do ułamków, których diagnoza w nim nie pokazała.
- `Status:` completed
- `Outcome:` 2026-12-13 — naprawione na wersji plansza (HP-8).
- `Progress:` 2026-12-06 — cztery obszary usunięte (decyzja: propozycja A, zastąpione zdaniem pod leadem 02). Fakty sprawdzone w PDF Informatora (BIP `/attachments/download/9817`, „od roku szkolnego 2024/2025”, CKE 2025; link działa 06.12): w klasach VII–VIII dział XII to „Wprowadzenie do kombinatoryki i rachunku prawdopodobieństwa”, XIII „Odczytywanie danych i elementy statystyki opisowej” — wiersz XII–XIII „Dane, statystyka, elementy losowości” pomija kombinatorykę; propozycja: „Kombinatoryka, prawdopodobieństwo i statystyka” (do akceptacji). Zostaje: nazwy w przykładzie, Ułamki w przykładzie, dopisek IV–VI w leadzie 02.
- `Audience:` parent
- `ProblemOrOpportunity:` Ten sam materiał ma na stronie kilka różnych nazw, a przykład w sekcji 05 ma dziurę: sesja wraca do ułamków, których diagnoza nie pokazała.
- `DirectObservation:` Krytyka 2026-12-06: F3 — spis działów (`:78-88`), cztery obszary (`:92-109`), warstwy (`:130-155`) i przykład („Liczby i działania”, „Geometria płaska”, „Twierdzenie Pitagorasa”, `:228-236`) nazywają materiał inaczej; F4 — półpełny symbol Ułamków znaczy w systemie „Warto utrwalić”, a podpis brzmi „podstawa”; F26 — lead 02 (`:76`) mówi tylko o klasach VII–VIII, a sekcja 03 o fundamencie IV–VI; F25 — wiersz XII–XIII pomija kombinatorykę (plik badawczy: XII „Wprowadzenie do kombinatoryki i rachunku prawdopodobieństwa”), link do załącznika BIP `/attachments/download/9817` może się zdezaktualizować.
- `NextAction:` W przykładzie grupa „Warto utrwalić” z „Ułamkami” (`data-state="mid"`), podpis łuku „warto utrwalić”; wiersze przykładu z nazwami ze spisu działów; cztery obszary jako nagłówki grup nad spisem albo usunięte (draft oznacza je „opcjonalnie”); lead 02 uzupełniony o IV–VI. Sprawdzić fakty: nazwa XII–XIII i link BIP (`/research`, `research/cke-math-skill-taxonomy-for-map.md`).
- `Effort:` M
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `RecommendationState:` explore
- `NoExperimentBecause:` spójność i poprawność faktów; nie wymaga testu
- `LabelsUsed:` DirectObservation | ResearchFinding | OpenQuestion
- `OwnerNote:` 2026-12-13 — zweryfikować z Claude, czy to nie zostało już poprawione

### 2026-12-06 — [Ticket] `/zakres-materialu/`: żargon i język wewnętrzny

- `Status:` completed
- `Outcome:` 2026-12-06 — teksty wprowadzone po akceptacji: H1 „…— nie przypadkowy zbiór zadań.”; podpis spisu „Nasze zestawienie na podstawie dokumentów CKE — nie oficjalny dokument.”; podstawa programowa „Dotychczasowa, z 2017 r. z późniejszymi zmianami” + „Nowa podstawa (reforma od 2026 r.) nie obejmuje egzaminu 2027 — dziecko zdaje według dotychczasowej” (źródło: rozp. MEN z 11.03.2026, §4 ust. 2, w `research/cke-math-skill-taxonomy-for-map.md`); „Centralnej Komisji Egzaminacyjnej (CKE)” raz w leadzie hero; „opieramy na”.
- `Progress:` 2026-12-06 — „opieramy o” → „opieramy na” (hero i Źródła); zdanie o niezweryfikowanych „okazach marketingowych” zastąpione w tickecie o powtórzeniach. Zostaje: H1, „Wzór redakcyjny”, „Reforma26” (sprawdzić przepis przejściowy), rozwinięcie CKE.
- `Audience:` parent
- `ProblemOrOpportunity:` Część tekstu jest zrozumiała dla zespołu, a nie dla rodzica. Niektóre zdania brzmią, jakby produkt jeszcze nie działał.
- `DirectObservation:` Krytyka 2026-12-06: F10 — H1 „nie jak w losowym zbiorze kart” (karty = fiszki? karty pracy?) i przytyk do nienazwanej konkurencji; F11 — „Wzór redakcyjny” (`:89`), „Reforma26” i „linia 2017” (`:327`), „okazach marketingowych … dopóki nie zostaną zweryfikowane z danymi aplikacji” (`:343`), skrót CKE nigdzie nierozwinięty; F12 — „opieramy o” (`:55`, `:326`) zamiast „opieramy na”.
- `NextAction:` Propozycje: H1 „Zakres jak w oficjalnych dokumentach — nie przypadkowy zbiór zadań.”; „Nasze zestawienie na podstawie dokumentów CKE — nie oficjalny dokument.”; „Nowa podstawa programowa (reforma od 2026 r.) nie obejmuje egzaminu 2027 — dziecko zdaje według dotychczasowej.” (sprawdzić z przepisem przejściowym); zdanie o niezweryfikowanych przykładach przenieść do wewnętrznej listy albo: „Przykłady powiązań między tematami na tej stronie są poglądowe.”; „Centralnej Komisji Egzaminacyjnej (CKE)” raz w hero; „opieramy na”. Do akceptacji.
- `Effort:` S
- `Confidence:` medium
- `OwnerDecisionNeeded:` resolved 2026-12-06 — teksty zaakceptowane
- `RecommendationState:` explore
- `NoExperimentBecause:` jakość języka; ocenić w rundzie z rodzicami
- `LabelsUsed:` DirectObservation | Opinion

### 2026-12-06 — [Ticket] `/zakres-materialu/`: ścieżka rodzica i spójność z resztą serwisu

- `Summary:` Podstrona z zakresem materiału ma najważniejszą dla rodzica odpowiedź dopiero nisko na stronie, a jej przyciski i nawigacja różnią się od sąsiednich stron.
- `Status:` cancelled
- `Outcome:` 2026-12-13 — scalone z HP-9.
- `Progress:` 2026-12-06 — zrobione: drugi napis marki usunięty, sekcja końcowa z treścią, „Wróć do strony głównej” → `../`, etykieta hero w dwóch blokach jak na homepage, skok „Jak z tego korzysta sesja” ze strzałką w dół (`.arrow-link--down` w `styles.css`), stopka wspólna (`site-footer.js`, z `aria-current`). Zostaje: kolejność sekcji / przycisk pod sekcją 04, nazwa przycisku w nagłówku `/o-nas/`.
- `Audience:` parent
- `ProblemOrOpportunity:` Najmocniejsza odpowiedź na pytanie rodzica („co gdy utknie w procentach?”) leży w sekcji 05, pod trzema sekcjami spisów. Na telefonie przycisk diagnozy jest na górze i dopiero po ok. 7000 px. Nawigacja i nazwy różnią się od sąsiednich stron.
- `DirectObservation:` Krytyka 2026-12-06: F15 — nawigacja w nagłówku pomija `#wymagania` i ma wewnętrzne „Warstwy”; stopka bez „O nas” i bez `aria-current`; F16 — „Wróć do strony głównej” prowadzi do `../#jak-to-dziala`, a skok w hero używa strzałki w prawo zamiast w dół; F27 — przycisk w nagłówku „Rozpocznij bezpłatną diagnozę”, na `/o-nas/` „Rozpocznij diagnozę”; F19 — drugi napis „egzaminy.net” 8 px pod logo; F21 — etykieta w hero łamie się z „· EGZAMIN” na początku linii (ten sam problem co F1/F2 na homepage); F20 — pusta prawa połowa hero na desktopie; F28 — goła sekcja końcowa.
- `Hypothesis:` Sekcja 05 bliżej hero i przycisk diagnozy po niej skrócą drogę od pytania do działania.
- `NextAction:` (1) Rozważyć kolejność: hero → 05 → 02–04 → 06 → CTA, albo przycisk diagnozy pod 05; (2) nawigacja: Zakres · Wymagania · Metoda · Źródła; stopka jak na `/o-nas/` z `aria-current`; (3) „Zobacz, jak działa egzaminy.net” albo link do `../`; strzałka w dół dla skoków na stronie; (4) jedna nazwa przycisku: „Rozpocznij bezpłatną diagnozę” (K2, także na `/o-nas/`); (5) usunąć drugi napis marki; (6) etykieta hero jako dwa bloki jak na homepage; (7) cichy element wizualny w prawej połowie hero i w finale.
- `Effort:` M
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `RecommendationState:` explore
- `LinkedExperiment:` `docs/product/experiments.md` — 2026-12-05 — Runda 1 z rodzicami: strony zaufania + CTA na telefonie
- `LabelsUsed:` DirectObservation | Hypothesis
- `OwnerNote:` 2026-12-13 — Do sprawdzenia, zapisać jako ważne

### 2026-12-06 — [Ticket] `/o-nas/`: mapa metody pokazuje abstrakcję zamiast opisanej historii

- `Summary:` Na „O nas” tekst opowiada o procentach i ułamkach, a mapa pod nim pokazuje ogólne węzły, więc rodzic sam musi je ze sobą powiązać.
- `Status:` completed
- `Outcome:` 2026-12-13 — naprawione na wersji plansza (HP-11, commit bf77945).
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
- `OwnerDecisionNeeded:` no
- `RecommendationState:` explore
- `NoExperimentBecause:` zgodność z kierunkiem artystycznym i treścią sekcji; czytelność sprawdzić w rundzie z rodzicami
- `RelatedArtifacts:` `prototype/homepage-illustrated/o-nas/method-map-loop.svg`, `prototype/homepage-illustrated/zakres-materialu/index.html` (`.arc-return`), `docs/design/design-direction.md` §9.3
- `LabelsUsed:` DirectObservation | Hypothesis | Opinion
- `OwnerNote:` 2026-12-13 — zweryfikować w następnej sesji z Claude, czy to nie zostało już poprawione

### 2026-12-06 — [Ticket] `/o-nas/`: zduplikowana treść z homepage

- `Status:` completed
- `Outcome:` 2026-12-06 — teksty zaakceptowane i wdrożone: §02: H2 „Budujemy to, czego brakowało nam przy własnych dzieciach.”; zdanie powtórzone z homepage (K14) usunięte; „Nie chcemy dokładać rodzinie kolejnego obowiązku…” zamiast ogólników. Imiona i role przed publikacją (zaślepka). Dwa podpisy mapy zostają w tickecie o mapie.
- `Audience:` parent
- `ProblemOrOpportunity:` Rodzic klika na homepage „Poznaj nas i naszą metodę nauki” i na `/o-nas/` czyta to, co już zna. Strona zaufania nie dodaje nowej informacji.
- `DirectObservation:` Krytyka 2026-12-06: F10 — zdanie „Jesteśmy małym zespołem, który łączy perspektywę rodziców z zainteresowaniem edukacją i technologią.” jest słowo w słowo w homepage §06 (po K14) i w `/o-nas/` §02; F11 — H2 §02 „Tworzymy coś, z czego sami chcielibyśmy korzystać.” powtarza homepage „Stworzyliśmy aplikację, której sami potrzebowaliśmy”; F17 — mapa ma dwa podpisy.
- `NextAction:` Zostawić zdanie na homepage (zatwierdzone K14). Na `/o-nas/` §02 zamiast niego: kim jesteśmy konkretnie (przed publikacją imiona i role, decyzja 2026-12-06); do tego czasu jedno zdanie, które dodaje nowy fakt, nie powtarza strony głównej. Przepisać H2 §02 (propozycja: „Budujemy to, czego brakowało nam przy własnych dzieciach.”). Propozycje tekstu do akceptacji.
- `Effort:` S
- `Confidence:` high
- `OwnerDecisionNeeded:` resolved 2026-12-06 — teksty zaakceptowane
- `RecommendationState:` explore
- `NoExperimentBecause:` higiena treści; nie wymaga testu
- `LabelsUsed:` DirectObservation | Opinion

### 2026-12-06 — [Ticket] `/o-nas/`: zaufanie przez konkret, nie deklaracje

- `Status:` completed
- `Outcome:` 2026-12-06 — teksty zaakceptowane i wdrożone: koniec hero mówi, co robi produkt; §03 kończy się mechanizmem powrotu procenty → ułamki („może skierować”, product-context §6.2); §04 „Zaufanie…” podaje dwa konkretne ograniczenia (wskaźnik nie jest prognozą — §8; 15 minut to założenie — §7).
- `Audience:` parent
- `ProblemOrOpportunity:` Strona deklaruje uczciwość i metodę, ale ich nie pokazuje. Lękliwy rodzic dostaje obietnice bez dowodu.
- `DirectObservation:` Krytyka 2026-12-06: F14 — §04 obiecuje „rzetelnie pokazywać możliwości naszego narzędzia i jego ograniczenia”, a strona nie podaje żadnego ograniczenia; F15 — §03 kończy się „To właśnie ta perspektywa leży u podstaw naszej metody” bez mechanizmu (diagnoza → sesja → powrót do podstaw); F22 — hero kończy „Z tej potrzeby powstało egzaminy.net.” bez jednego zdania, co produkt robi.
- `NextAction:` Propozycje tekstu: (1) 2–3 konkretne ograniczenia w §04, np. „Wynik diagnozy to orientacyjny wskaźnik, nie prognoza wyniku egzaminu.”; (2) w §03 jedno zdanie o mechanizmie: „Dlatego diagnoza sprawdza też umiejętności, na których opiera się dany temat, a sesja zaczyna od nich, zanim wróci do procentów.”; (3) koniec hero: „Z tej potrzeby powstało egzaminy.net: narzędzie, które po krótkiej diagnozie podpowiada, co ćwiczyć dalej.” Fakty sprawdzić z `product-context.md`.
- `Effort:` S
- `Confidence:` medium
- `OwnerDecisionNeeded:` resolved 2026-12-06 — teksty zaakceptowane
- `RecommendationState:` prioritize
- `LinkedExperiment:` `docs/product/experiments.md` — 2026-12-05 — Runda 1 z rodzicami: strony zaufania + CTA na telefonie
- `LabelsUsed:` DirectObservation | Hypothesis

### 2026-12-06 — [Ticket] `/o-nas/`: jakość treści i język do rodzica

- `Status:` completed
- `Outcome:` 2026-12-06 — teksty zaakceptowane i wdrożone: §04 przekonania 2–3 opisują zachowanie produktu; §05 H2 „Napisz nam, co działa, a co nie.” i jedno zdanie „Czytamy wiadomości… Twoje uwagi pomagają nam zdecydować, co poprawić najpierw.” (obietnica do dotrzymania po uruchomieniu kontaktu).
- `Audience:` parent
- `ProblemOrOpportunity:` Część tekstu brzmi jak strona dowolnej firmy technologicznej albo jak notatka zespołu produktowego, nie jak rozmowa z rodzicem.
- `DirectObservation:` Krytyka 2026-12-06: F12 — §05 „Dobry produkt powstaje w rozmowie z użytkownikami”, „czy aplikacja działa poprawnie”; F11 — §02 ogólniki („coś”, „rozwiązania”, „rzeczywiste problemy”, „kolejne narzędzia”); przekonania 2–3 w §04 pasowałyby do każdej strony „O nas”.
- `NextAction:` Propozycje: §05 H2 „Napisz nam, co działa, a co nie.”, treść „Czytamy każdą wiadomość od rodziców, uczniów i nauczycieli. Twoje uwagi decydują, co poprawimy najpierw.”; §02 treść „Nie chcemy dokładać dziecku kolejnej aplikacji. Chcemy, żeby wieczorem było jasne, co ćwiczyć.”; przekonania 2–3 przepisać na konkretne zachowania produktu. Do akceptacji.
- `Effort:` S
- `Confidence:` medium
- `OwnerDecisionNeeded:` resolved 2026-12-06 — teksty zaakceptowane
- `RecommendationState:` explore
- `NoExperimentBecause:` jakość tekstu; ocenić w rundzie z rodzicami razem z ticketem o zaufaniu
- `LabelsUsed:` DirectObservation | Opinion

### 2026-12-06 — [Ticket] `/o-nas/`: spójność przekazu z homepage

- `Status:` completed
- `Outcome:` 2026-12-06 — teksty zaakceptowane i wdrożone: forma „Ty” w finale; nawigacja „Wartości”; przycisk w nagłówku „Rozpocznij bezpłatną diagnozę” (K2); glify: hero `g--point`, zespół `g--pair`, metoda `g--arc`, wartości `g--ring`, kontakt `g--line`; wpis w `decisions.md` o H1 wariantu D poprawiony.
- `Audience:` parent
- `ProblemOrOpportunity:` Po przejściu z homepage rodzic trafia na inną formę zwracania się, inne nazwy i inną symbolikę. Strona wygląda na część innego serwisu.
- `DirectObservation:` Krytyka 2026-12-06: F8 — „masz” (:164) obok „Zacznijcie… zobaczcie… Waszym” (:184), a homepage mówi do rodzica w liczbie pojedynczej (K11); F16 — symbole sekcji niezgodne ze znaczeniem w systemie (hero `g--ring`, metoda `g--point`, trzy razy `g--line`); F20 — „Wierzymy” w nawigacji to czasownik obok rzeczowników; przycisk w nagłówku „Rozpocznij diagnozę” zamiast „Rozpocznij bezpłatną diagnozę” (K2); F21 — `decisions.md` (2026-12-05) podaje H1 „Mały zespół / jasna metoda”, którego na stronie nie ma.
- `NextAction:` Liczba pojedyncza w całej stronie (np. finał: „Zacznij od bezpłatnej diagnozy i zobacz, czy nasze podejście odpowiada potrzebom Twojego dziecka.”); symbole: hero `g--point`, zespół `g--pair`, metoda `g--arc`, przekonania `g--ring`, kontakt `g--line`; nawigacja „Wartości”; nazwa przycisku jak K2; poprawić wpis w `decisions.md`. Tekst do akceptacji, reszta to kod.
- `Effort:` S
- `Confidence:` high
- `OwnerDecisionNeeded:` resolved 2026-12-06 — teksty zaakceptowane
- `RecommendationState:` explore
- `NoExperimentBecause:` spójność z zatwierdzonymi decyzjami K2 i K11; nie wymaga testu
- `LabelsUsed:` DirectObservation

### 2026-12-06 — [Ticket] `/o-nas/`: ścieżka rodzica i układ (UX/UI)

- `Status:` completed
- `Outcome:` 2026-12-06 — (1) link „Rozpocznij bezpłatną diagnozę” (`.arrow-link`) pod mapą metody w sekcji 03: na 390 px pierwsza akcja diagnozy na ok. 2850 px z 5681 (wcześniej ok. 5000); (2) układ desktopowy zrobiony wcześniej przez `.split` (historia obok zdjęcia, mapa przy tekście metody); (3) „Skontaktuj się z nami” jako `.arrow-link` zamiast `.btn`, więc jedynym przyciskiem pozostaje diagnoza; (4) nawigacja na telefonie zostaje w tickecie 2026-11-29 „Mobile chrome”.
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

- `Summary:` Rodzic, który nie założy od razu konta, po zamknięciu przeglądarki traci wynik diagnozy i musi ją robić od nowa.
- `Status:` completed
- `Audience:` parent
- `ProblemOrOpportunity:` Bez konta wynik diagnozy jest trzymany tylko w sesji przeglądarki. Rodzic, który nie założy konta od razu (np. rozwiązuje z dzieckiem wieczorem, a decyduje następnego dnia), traci wynik i musi zaczynać od nowa.
- `DirectObservation:` Właściciel 2026-12-06: dane diagnozy bez konta żyją tylko w sesji przeglądarki.
- `Hypothesis:` Jasna informacja o utracie wyniku i lekka opcja zachowania go (e-mail) zwiększą liczbę rodziców, którzy wrócą i założą konto.
- `NextAction:` Propozycja dla aplikacji, do decyzji: (1) na ekranie wyniku komunikat „Wynik zniknie po zamknięciu przeglądarki”; (2) akcja główna „Załóż konto rodzica — zachowasz wynik i dostaniesz sesję próbną”, akcja druga „Wyślij wynik na mój e-mail” (podsumowanie + link do założenia konta z przypiętym wynikiem, ważny np. 14 dni); (3) opcjonalnie wynik w `localStorage` przez np. 7 dni. Wariant (2) wymaga zgody przy polu e-mail i opisu w polityce prywatności (wiadomość usługowa, por. decyzja 2026-11-15). Po wdrożeniu e-maila zaktualizować FAQ homepage (wersja docelowa w `docs/design/homepage-copy-proposals.md`, K8).
- `Effort:` M
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `RecommendationState:` explore
- `NoExperimentBecause:` decyzja zakresu aplikacji; skuteczność zmierzyć po wdrożeniu (odsetek wyników zachowanych przez konto lub e-mail)
- `LabelsUsed:` DirectObservation | Hypothesis
- `OwnerNote:` 2026-12-13 — ponoć sesja w przeglądarce trzyma ise długo - nawet tydzień, do potwierdzenia z Claude

### 2026-12-06 — [Ticket] Pełny dostęp: do dnia egzaminu, a co z 7. klasą?

- `Summary:` Jak sprzedawać pełny dostęp uczniom 7. klasy; decyzja dopiero w fazie testów aplikacji.
- `Status:` deferred
- `Outcome:` 2026-12-13 — właściciel odłożył decyzję do fazy testów aplikacji.
- `Audience:` parent
- `ProblemOrOpportunity:` Premium to jednorazowa opłata. Dostęp „na rok od zakupu” rozjeżdża się z celem (egzamin w maju 8. klasy): kupujący w styczniu płaci za miesiące po egzaminie, kupujący w czerwcu 7. klasy traci dostęp tuż przed egzaminem.
- `Decision:` 2026-12-06 — właściciel zatwierdził model „dostęp do dnia egzaminu w wybranym roku” (`docs/product/decisions.md`); homepage zapowiada „jednorazową opłatę za dostęp do dnia egzaminu — bez subskrypcji i automatycznego odnawiania”.
- `NextAction:` Zdecydować ofertę dla 7. klasy: (a) „dostęp do egzaminu 2028” obejmujący 7. i 8. klasę za wyższą cenę albo (b) dostęp roczny z tańszym przedłużeniem na 8. klasę. Sprawdzić, czy aplikacja ma treści na zakres 7. klasy. Cena pozostaje niepubliczna.
- `Effort:` S
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `RecommendationState:` explore
- `NoExperimentBecause:` decyzja biznesowa; można ją później sprawdzić w rozmowach z rodzicami 7. klasy
- `LabelsUsed:` DirectObservation | Hypothesis | OpenQuestion
- `OwnerNote:` 2026-12-13 — w przypadku 7 klasy dostęp do aplikacji jest do daty najblizszego egzaminu, być może można sprzedawać dostęp na dwie klasy 7. i 8. w niższej cenie niż za osobne 2 razy 1 rok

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

### 2026-11-29 — [Ticket] Podstrona `/zakres-materialu/` z przykładem nauki (wariant D)

- `Summary:` Podstrona pokazująca rodzicowi zakres egzaminu i przykład powrotu z procentów do ułamków jest zbudowana i czeka na zatwierdzenie tekstów.
- `Status:` completed
- `Outcome:` 2026-12-13 — zrobione na wersji plansza (HP-10); test 60–75 s jest w Rundzie 1 (HP-14).
- `Audience:` parent
- `ProblemOrOpportunity:` Draft copy i decyzje UX/produktowe dla podstrony „Zobacz zakres materiału” są gotowe; brak prototypu HTML pod ścieżką `/zakres-materialu/`, więc link z homepage §03 nadal kończy się 404 w lokalnym serwerze.
- `DirectObservation:` Prototyp w `prototype/homepage-illustrated/zakres-materialu/` (sekcje 01–07 + okaz D); link §03 `/zakres-materialu/` działa przy serwowaniu katalogu Pages.
- `Hypothesis:` Po zatwierdzeniu copy rodzic w 60–75 s zrozumie źródło (podstawa + Informator CKE), non-claim wobec CKE oraz powrót Procenty → Ułamki.
- `NextAction:` Owner review copy + layout; micro-test 60–75 s; Pages po pushu `main`.
- `Effort:` M
- `Confidence:` high
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `LabelsUsed:` DirectObservation | Hypothesis
- `OwnerNote:` 2026-12-13 — Ważne, wrócić do tego w następnej sesji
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

### 2026-11-29 — [Ticket] Telefon: brak menu i przycisku diagnozy w nagłówku

- `Summary:` Na telefonie po przewinięciu w dół rodzic nie ma pod ręką ani menu, ani przycisku rozpoczynającego diagnozę.
- `Status:` completed
- `Outcome:` 2026-12-13 — naprawione na wersji plansza (HP-7). Przegląd impeccable: HP-20.
- `Audience:` parent
- `ProblemOrOpportunity:` Na 390×844 nawigacja sekcji ma `display: none`, przycisk `.top__cta` ma `display: none`, brak hamburgera — po scrollu rodzic nie ma stałego dojścia do diagnozy ani do sekcji.
- `DirectObservation:` `getComputedStyle` na mobile: nav `none`, header CTA `display:none` / szerokość 0; hero CTA nadal w pierwszym viewportcie (~y 643 przy wysokości 844).
- `Hypothesis:` Po zejściu do mapy/FAQ spada jasność „co kliknąć”, bo nie ma sticky CTA.
- `NextAction:` Zdecydować: sticky CTA, uproszczony mobile menu, albo świadomie zostawić tylko CTA w hero/finale.
- `Effort:` S
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `RecommendationState:` explore
- `VerifiedFact:` `docs/design/design-direction.md` §8 (Header): „Na mobile tylko marka — CTA hero jest od razu widoczne” — obecny stan to świadoma decyzja designu, nie przeoczenie.
- `Opinion:` 2026-12-05 — najtańsza zmiana, jeśli runda testu pokaże problem: pokazać istniejący `.top__cta` także poniżej 700 px (komponent już jest, tylko `display: none`); sprawdzić w rundzie testu.
- `LinkedExperiment:` `docs/product/experiments.md` — 2026-12-05 — Runda 1 z rodzicami: strony zaufania + CTA na telefonie
- `LabelsUsed:` DirectObservation | Hypothesis
- `OwnerNote:` 2026-12-13 — sprawdzić to z impeccable lub innym dobry skillem. Wrócić do tego w sesji z Claude - ważne!!!

### 2026-11-29 — [Ticket] Do kogo mówi strona: nagłówek do rodzica, kroki do ucznia

- `Summary:` Na starej stronie nagłówek zwraca się do rodzica, a trzy kroki w „Jak to działa?” do ucznia, więc rodzic może nie wiedzieć, dla kogo jest strona.
- `Status:` rejected
- `Outcome:` 2026-12-13 — dotyczy tylko starej strony; wersja plansza nie ma sekcji z krokami i mówi do rodzica. Sprawdzenie komunikacji i ścieżki rodzica: HP-20.
- `Audience:` parent
- `ProblemOrOpportunity:` Hero mówi do rodzica („Twoje dziecko”), a kroki 1–3 w „Jak to działa?” używają głosu ucznia („Sprawdź, co już umiesz”).
- `DirectObservation:` Nagłówki kroków w DOM: „Sprawdź, co już umiesz”, „Ucz się na własnym poziomie”, „Sprawdzaj swoje postępy”; lead sekcji wspomina rodzica obserwującego postępy.
- `Hypothesis:` Rodzic może chwilowo nie wiedzieć, czy strona jest „dla mnie” czy „dla dziecka”, co osłabia zrozumienie metody.
- `NextAction:` Nie zmieniać zatwierdzonego copy bez zgody; jeśli problem się potwierdzi — osobna decyzja copy / mikrokopia przy krokach.
- `Effort:` S
- `Confidence:` low
- `OwnerDecisionNeeded:` no
- `RecommendationState:` explore
- `LabelsUsed:` DirectObservation | Hypothesis
- `OwnerNote:` 2026-12-13 — sprawdzić komunikację i user journey, bo było sporo zmian na stronach. Do weryfikacji, ewentualne ważne

### 2026-11-29 — [Ticket] Czy rodzic rozumie mapę umiejętności bez klikania

- `Summary:` Rodzic może zobaczyć ładną mapę umiejętności, ale nie zrozumieć, że dzięki niej aplikacja wraca do podstaw i dobiera codzienne zadania.
- `Status:` cancelled
- `Outcome:` 2026-12-13 — scalone z HP-14 (Runda 1) i HP-20 (przegląd impeccable).
- `Audience:` parent
- `ProblemOrOpportunity:` Sekcja mapy pokazuje legendę trzech stanów i graf zależności, ale nie ma CTA w samej sekcji; zrozumienie „dlaczego wracamy do podstaw” zależy od odczytania wizualizacji + listy.
- `DirectObservation:` Tag „Przykład — dane demonstracyjne”; legenda Dobrze poszło / Warto utrwalić / Warto powtórzyć; lista węzłów z „Prowadzi do: …”; brak `<a class="btn">` wewnątrz `#mapa`.
- `Hypothesis:` Część rodziców zobaczy ładny graf, ale nie zwiąże go z codzienną sesją / adaptacją.
- `NextAction:` Wybrać wśród `prototype/skill-map-decision/?variant=A|B|C` (I w stylu „Wynik diagnozy”; beat 2 na --raised). Micro-test. Nie scalać do homepage-illustrated bez decyzji.
- `Effort:` M
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `OwnerNote:` 2026-12-13 — do sprawdzenia w impeccable. Ważne w następnej sesji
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

### 2026-11-29 — [Task] Telefon: przykładowe zadanie ma być widoczne bez długiego przewijania

- `Summary:` Na telefonie przykładowe zadanie zaczyna się poniżej pierwszego ekranu i rodzic może go nie zauważyć.
- `Status:` cancelled
- `Outcome:` 2026-12-13 — scalone z HP-14 (Runda 1).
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
