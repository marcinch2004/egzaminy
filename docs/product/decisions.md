# Product decisions

Lightweight log of product choices that are not full ADRs.
Record lasting architecture or system trade-offs in `docs/adr/` instead.

## How to add an entry

Newest first. Each entry: date, decision, context, and consequences.

## Log

### 2026-12-14 — Strony publiczne: decyzje P1–P6

- **Decision:** (P1) Strona główna ma teksty prototypu, poprawione tam, gdzie przeczą aplikacji. (P2) Pytanie o klasę 7 lub 8 zostaje. (P3) Przykładowy wynik bez konta wygląda jak w aplikacji: poziom słowami, bez procentów i ocen tematów. (P4) Oferta opisuje dzisiejszy okres próbny z jego datą, bez „wkrótce” i newslettera. (P5) Mapa ma 9 tematów z dopiskiem, że to wybór; nazwy stanów „Dobrze poszło”, „Warto utrwalić”, „Warto powtórzyć” i „Do sprawdzenia” obowiązują w całej aplikacji. (P6) Publikujemy regulamin i politykę z tego repozytorium, w etapie 3.4, z nowymi numerami wersji; rozbieżności z aplikacją są zadaniami.
- **Context:** Prototyp i aplikacja mówiły co innego o wyniku, ofercie i stanach umiejętności, a rodzice akceptują dziś wersje dokumentów, do których nie ma tekstów. Właściciel aplikacji przeszedł pytania po kolei.
- **Consequences:** Szczegóły w `specs/2026-12-14-migracja-designu.md` §8.4. Zadania HP-22–HP-25. Teksty stanów zmienią się też na ekranach ucznia i rodzica. Newsletter (HP-18) nie wchodzi na stronę. Prawnik ocenia, czy dotychczasowi rodzice muszą zaakceptować dokumenty ponownie.

### 2026-12-14 — Strony publiczne wchodzą do migracji razem z treścią

- **Decision:** Strona główna, `/o-nas/`, `/zakres-materialu/`, polityka prywatności i regulamin przechodzą z `prototype/homepage-plansza/` do aplikacji razem z treścią, jako część migracji designu.
- **Context:** Wcześniej plan przenosił tylko wygląd, a treść odkładał. Strona główna, nagłówek i stopka wymagają połączenia z tym, co aplikacja już ma.
- **Consequences:** Etap 3 w `specs/2026-12-14-migracja-designu.md` dzieli się na 3.1–3.4; sposób łączenia opisuje §8. Pytania P1–P6 z §8.4 rozstrzyga wpis „Strony publiczne: decyzje P1–P6”.

### 2026-12-14 — Dwa kroje zamiast trzech: Source Serif 4 i Noto Sans

- **Decision:** Barlow i Barlow Condensed wychodzą z systemu. Source Serif 4: nagłówki, tekst do czytania i duże liczby. Noto Sans (z Noto Sans Math dla znaków): zadania, kontrolki, etykiety. Wagi 400 i 600. Znak słowny to rysunek SVG w niezmienionym kształcie. Wersaliki tylko w etykietach 14 px do trzech słów. Na telefonie przycisk diagnozy mieści się w jednym wierszu od 360 px.
- **Context:** Barlow nie ma części znaków matematycznych, więc w zadaniach wchodził font systemowy, a na jednym ekranie aplikacji spotykały się cztery kroje. Właściciel obejrzał stronę przed i po zmianie i wybrał ten wariant.
- **Consequences:** Ta sama zmiana jest w aplikacji (`web/`) i w `prototype/homepage-plansza/`. `DESIGN.md`: The Two Voices Rule i The Short Capitals Rule zastępują The Three Voices Rule. Teksty strony bez zmian.

### 2026-12-14 — Migracja designu do aplikacji: zakres i kolejność

- **Decision:** (1) Motyw ciemny powstanie na podstawie nowego designu, w osobnym kroku. (2) Stany umiejętności w aplikacji przechodzą z zieleni, żółci i czerwieni na kobalt, musztardę i koral, zawsze ze znakiem i słowem. (3) Nowy design zastępuje stary dokument w repozytorium aplikacji; stary zostaje do wglądu jako `ui-design/design-old.md`. (4) Panel personelu na razie bez przebudowy układu.
- **Context:** Plan migracji `specs/2026-12-14-migracja-designu.md`. Najpierw przenosimy wygląd, treścią zajmiemy się później.
- **Consequences:** Aplikacja jest tylko jasna do czasu etapu z motywem ciemnym. Po etapie 1 o designie rozstrzyga `ui-design/design-system-foundations.md` w aplikacji, a to repozytorium zostaje miejscem prototypów. Zdanie „Zielone, żółte, czerwone…” na stronie głównej aplikacji zmieni się razem z kolorami na: „Widzisz, co już idzie dobrze, a co warto powtórzyć, zanim pokaże to egzamin.” Właściciel aplikacji zgodził się na te zmiany.

### 2026-12-14 — Powrót do papieru `#F3F0E8`

- **Decision:** Tło strony wraca do `#F3F0E8`. Razem z nim `cobalt-30` `#B2BBCF`, `mustard-30` `#EDDDB9` i linie na tuszu; `cobalt-10` to teraz `#DEDEE0`.
- **Context:** Właściciel po obejrzeniu `#F6F4F0` na stronie poprosił o poprzedni kolor tła.
- **Consequences:** Cofa wpis „Jaśniejszy papier `#F6F4F0`”. Kolor `cobalt-10` i stany odpowiedzi (wariant „Gruby obrys”) zostają. Wartości `#E0E2E7` we wcześniejszych wpisach dotyczą jaśniejszego papieru.

### 2026-12-14 — Stany odpowiedzi w zadaniu: wariant „Gruby obrys”

- **Decision:** Pod kursorem odpowiedź dostaje tylko cienki kobaltowy obrys i jasny klucz. Wybrana ma obrys 3 px, tło `cobalt-10` i klucz w tuszu. Po sprawdzeniu stoi „✓ Poprawna” albo „✕ Twoja odpowiedź” (wcześniej „poprawna” i „wybrana”), a pozostałe odpowiedzi cichną.
- **Context:** Przegląd z impeccable: wiersz pod kursorem i wybrany wyglądały prawie tak samo, a błąd od poprawnej odpowiedzi odróżniał głównie kolor. Użytkownikiem jest ósmoklasista. Właściciel wybrał wariant 1 z `prototype/odpowiedzi/`; odrzucone: pole z literą i pełny kobaltowy wiersz.
- **Consequences:** Zastępuje wygląd hovera i wyboru z wpisu „Kobaltowy hover i wybór odpowiedzi, 14. kolor”; kolor `cobalt-10` i rola `--choice` zostają. Warianty nie były sprawdzone z uczniami.

### 2026-12-14 — Kobaltowy hover i wybór odpowiedzi, 14. kolor `cobalt-10`

- **Decision:** Odpowiedź pod kursorem w przykładowym zadaniu ma kobaltowy obrys i tło `cobalt-10` `#E0E2E7` (10% kobaltu na papierze). To 14. kolor bazowy, używany przez rolę `--choice`. Wybrana odpowiedź ma ten sam obrys i tło, a jej klucz wypełnia tusz (wcześniej: obrys tuszem, tło papieru).
- **Context:** Poprzedni hover (tło papieru, obrys tuszem) był prawie niewidoczny: kontrast tła 1,05. Właściciel wybrał wariant 3. Odrzucone: sam obrys z kółkiem `cobalt-30` oraz pełne tło `cobalt-30`, mocniejsze niż odpowiedź już wybrana.
- **Consequences:** Klucz wybranej odpowiedzi zostaje w tuszu, bo pełny kobaltowy klucz z dopiskiem znaczy „poprawna”. Po sprawdzeniu zadania wygląd odpowiedzi jest taki jak wcześniej. Hover nie działa na wybranej odpowiedzi ani po sprawdzeniu zadania, a na dotyk widać go tylko w chwili naciśnięcia. `cobalt-10` zależy od papieru: przy powrocie do `#F3F0E8` należy go zmienić na `#DEDEE0`.

### 2026-12-14 — Jaśniejszy papier `#F6F4F0`

- **Decision:** Tło strony (`paper`) w `prototype/homepage-plansza/` to `#F6F4F0` (było `#F3F0E8`). Odcienie mieszane z papierem: `cobalt-30` to `#B5BED4`, `mustard-30` to `#EFE0BE`. `raised`, `paper-2`, `rule` i pozostałe kolory bez zmian.
- **Context:** Właściciel chciał tła trochę jaśniejszego i trochę mniej ciepłego. Wybrał B z trzech propozycji: A `#F5F3ED`, B `#F6F4F0`, C `#F6F6F3`.
- **Consequences:** Zmienione tokeny, linie na tuszu, favicon i papier wtopiony w `illustrations/student-desk-diagnosis.png`. Kontrast tekstu rośnie (tusz 15,6 → 16,2, kobalt 8,4 → 8,7), a karty `raised` odcinają się od tła słabiej (1,09 → 1,05), więc wyróżnia je głównie obrys. Szkice, `o-nas/warianty/`, starsze prototypy, dashboard i skill `illustration-direction` zostają przy starym papierze.
- **Powrót do oryginału:** przywróć razem wszystkie wartości z tabeli w `styles.css`, `favicon.svg`, `DESIGN.md`, `.impeccable/design.json` i `docs/design/visual-references.md`. Ilustrację PNG weź z commita `c31f3bc` (ostatni ze starym papierem): `git checkout c31f3bc -- prototype/homepage-plansza/illustrations/student-desk-diagnosis.png`.

| Token | Oryginał (do 2026-12-14) | Teraz |
|---|---|---|
| `--paper` | `#F3F0E8` | `#F6F4F0` |
| `--cobalt-30` | `#B2BBCF` | `#B5BED4` |
| `--mustard-30` | `#EDDDB9` | `#EFE0BE` |
| `--line` na tuszu | `rgba(243, 240, 232, .2)` | `rgba(246, 244, 240, .2)` |
| `--line-strong` na tuszu | `rgba(243, 240, 232, .4)` | `rgba(246, 244, 240, .4)` |

### 2026-12-13 — `/zakres-materialu/`: bez numerów działów, fakty o egzaminie na wierzchu

- **Decision:** Spis działów i wymagania CKE nie mają numerów rzymskich. Fakty o egzaminie stoją nad spisem jako trzy liczby. W przykładowym wyniku „Geometria płaska” to teraz „Kąty i pola figur” (także na stronie głównej). Przy bezpłatnej sesji mówimy o koncie rodzica.
- **Context:** Druga krytyka (25/36): numery wyglądały jak klasy, „14 działów” stało przy 10 wierszach, przykład przeczył liście. Właściciel przyjął zmiany 1–5.
- **Consequences:** Zmienione `/zakres-materialu/`, strona główna, mapa umiejętności, dokument treści i `DESIGN.md` (nowy styl `.facts`). Link „Przejdź do treści” leży teraz nad nagłówkiem na wszystkich stronach.

### 2026-12-13 — Pięć stopni pisma i osiem odstępów

- **Decision:** (1) Tekst ma pięć stałych stopni: 14, 16, 18, 22 i 28 px. Lead ma 22 px, a poniżej 700 px 18 px. Płynne zostają tylko H1, H2 i „0 zł”. (2) Odstępy wewnątrz części i komponentów: 4, 8, 12, 16, 24, 32, 48 i 64 px. Zastępuje to skalę co 4 px z punktu (2) wpisu „Jedna linia rysunku i wszystkie odstępy ze skali”; jej wartości 20, 28, 40 i 56 znikają. Punkt (1) tamtego wpisu, linia 3 px, zostaje.
- **Context:** Właściciel uznał, że 16, 17, 18, 19 i 20 px to prawie równe stopnie, i poprosił o spójną skalę. Cztery stopnie uznał za zbyt mało; zatwierdził pięć po obejrzeniu tabeli przed i po.
- **Consequences:** Tokeny: `--fs-label`, `--fs-ui`, `--fs-text`, `--fs-title`, `--fs-lead`, `--fs-subtitle`. Nie ma już `--fs-note`, `--fs-body`, `--fs-dek`, `--fs-title-m/-l/-xl` i `--fs-question`. Skala i zasady są w `DESIGN.md` (Typography → Skala, Layout → Odstępy i linie). `tokens.test.mjs` odrzuca rozmiar i odstęp spoza skali.

### 2026-12-13 — Jedna linia rysunku i wszystkie odstępy ze skali

- **Decision:** (1) Każda linia w infografikach ma 3 px (`--w-draw`), także na telefonie. (2) Marginesy, paddingi i odstępy siatki biorą wartości ze skali co 4 px; do skali dochodzą 20 i 28.
- **Context:** Właściciel poprosił 2026-12-13 o jednolite infografiki i odstępy oparte na design systemie, bez zmiany charakteru strony.
- **Consequences:** Znikają linie 1.5, 2 i 3.5 px w rysunkach oraz odstępy 5, 6, 10, 14, 18, 22, 26 px. Wyjątki: tarcza wyniku, gęsta mapa umiejętności i odstępy ustawiające tekst względem rysunku. Tego samego dnia właściciel przyjął też wspólne punkty i obrysy: mały punkt 16 px z obrysem tuszem 2 px, węzeł schematu `r="17"` z obrysem 2.5 px, koralowy pierścień 3 px. Porównanie sprzed zmiany: `prototype/infografiki/index.html`.

### 2026-12-13 — `/zakres-materialu/`: drzewko zamiast warstw

- **Decision:** Sekcja „Egzamin korzysta z tego, czego dziecko uczyło się od IV klasy” pokazuje drzewko w białym boksie: klasy IV–VI u góry, egzamin na dole. Linia podstaw biegnie do egzaminu, a klasy VII–VIII odchodzą od niej i wracają przed egzaminem. Zastępuje to warstwy w kolejności Egzamin → Nowy materiał → Podstawy (2026-12-06, 2026-12-13).
- **Context:** Właściciel odwrócił kolejność i wybrał wariant A2 z `prototype/zakres-warstwy/a.html`. Style mają pochodzić z design systemu, a infografiki mają być jednolite.
- **Consequences:** Komponent `.layers` znika, dochodzą `.tree` i znak celu `.s-goal`, opisane w `DESIGN.md`. Na `/zakres-materialu/` nie ma już płaszczyzny w tuszu. Teksty bez zmian.

### 2026-12-13 — Układ stron prawnych zostaje

- **Decision:** `/polityka-prywatnosci/` i `/regulamin/` zachowują obecny układ: kolumna indeksu „01 Dokument prawny”, pionowa linia, paragrafy z tytułem po lewej i tekstem po prawej. Nie przebudowujemy ich na części 4/8.
- **Context:** Właścicielowi układ się podoba (2026-12-13). Poprosił o sprawdzenie, czy typografia i style pochodzą z design systemu.
- **Consequences:** Układ jest opisany w `DESIGN.md` → Layout → „Dokument prawny” jako jedyne miejsce z kolumną indeksu. Tytuły paragrafów mają teraz ten sam krój co pytania FAQ, a pogrubienie w prozie jest opisane w Typography. W HP-6 zostaje tylko `/diagnoza/`, razem z HP-4.

### 2026-12-13 — `/zakres-materialu/`: nagłówek o egzaminie i prostszy język

- **Decision:** Nagłówek „Co będzie na egzaminie z matematyki / i od czego zacząć powtórki” zastępuje „Zakres jak w oficjalnych dokumentach — nie przypadkowy zbiór zadań”. Działy i wymagania CKE zachowują oficjalne nazwy, a pod nimi jest jedna linijka prostym językiem. Dochodzą fakty o egzaminie z Informatora CKE i informacja, że codzienne sesje są częścią pełnego dostępu (wkrótce).
- **Context:** Krytyka strony 2026-12-13 (23/36): rodzic nie rozumiał listy i mógł uznać sesje za dostępne bezpłatnie. Właściciel wybrał nagłówek i przyjął propozycje tekstów.
- **Consequences:** Zmienione strona i `docs/design/zakres-materialu-content.md`. Nowy wspólny styl `.row-note` jest w `DESIGN.md`. Uwagi wyłącznie wizualne z krytyki czekają.

### 2026-12-13 — Wynik bez konta: tylko informacja o 14 dniach przy wyniku

- **Decision:** Pod wynikiem mówimy: „Wynik zobaczysz od razu. Przechowujemy go 14 dni. Załóż bezpłatne konto rodzica, żeby go zachować.” Nie dodajemy wysyłki wyniku e-mailem ani dłuższego przechowywania w przeglądarce. Menu na `/zakres-materialu/`: „Klasy IV–VIII” zamiast „Warstwy”.
- **Context:** HP-12 (wariant B) i HP-9. Rodzic ma poznać termin wtedy, gdy może zareagować.
- **Consequences:** Zmienione `homepage-plansza` i spec integracji; aplikacja ma pokazać ten sam komunikat na ekranie wyniku.

### 2026-12-13 — Nazwy „Bezpłatnie” i „Pełny dostęp” w całym produkcie

- **Decision:** „Bezpłatnie” i „Pełny dostęp” zastępują „Free” i „Premium” w całym produkcie.
- **Context:** HP-16; strona plansza używała już nowych nazw, regulamin i dokumenty produktowe jeszcze starych.
- **Consequences:** Zmienione regulamin, `homepage-content.md`, `product-context.md`, `PRODUCT.md`, `DESIGN.md`. Zapisy historyczne, stare prototypy i identyfikatory w kodzie bez zmian.

### 2026-12-13 — 7. klasa: decyzja o ofercie odłożona

- **Decision:** Wybór między jednym tańszym dostępem na 7. i 8. klasę a dostępem rocznym z przedłużeniem zapadnie w fazie testów aplikacji.
- **Context:** Właściciel, 2026-12-13.
- **Consequences:** Ticket w `docs/product/backlog.md` ma status `deferred`.

### 2026-12-13 — `/zakres-materialu/`: bez dodatkowego przycisku diagnozy

- **Decision:** Nie dodajemy przycisku w środku strony i nie zmieniamy kolejności sekcji (właściciel zostawił wybór agentowi).
- **Context:** HP-9; po HP-7 przycisk jest w dolnym pasku na telefonie i w nagłówku na komputerze, więc drugi powtarzałby to samo. Kolejność zakres → klasy → przykład odpowiada obietnicy strony.
- **Consequences:** Kolejność sekcji sprawdzamy w Rundzie 1.

### 2026-12-13 — Mapa metody na `/o-nas/` i nagłówki bez kropek

- **Decision:** (1) Mapa metody pokazuje Ułamki → Procenty → Równania z przerywanym powrotem od procentów do ułamków, tymi samymi znakami co schemat na stronie głównej. (2) Nagłówki nie kończą się kropką, na wszystkich stronach.
- **Context:** HP-11; właściciel wybrał propozycję zamiast własnej mapy i poprosił o usunięcie kropek oraz zapisanie zasady 2026-12-13.
- **Consequences:** Rama schematu (podpis, legenda, numery) jest wspólna w `styles.css`. Stara animacja `o-nas/method-map-loop.svg` usunięta. Nowe teksty przy mapie: podpis „Jak sesja wraca do podstaw”, tag „Schemat · przykład” i trzy punkty legendy. Zasada o kropkach jest w `DESIGN.md` → Typography i zastępuje propozycję K10 z 2026-12-06; sprawdza ją `layout.test.mjs`. Kropki zniknęły z `/o-nas/` i `/diagnoza/`; pozostałe strony już ich nie miały.

### 2026-12-13 — Starsze style stron (HP-17): co trafia do design systemu

- **Decision:** (1) Warstwy na `/zakres-materialu/` zostają i stają się komponentem design systemu: obrys i narożnik jak w `.sheet`, bez czarnej górnej linii. (2) Zmieniamy zasadę „The System First Rule”: element używany tylko na stronie głównej może zostać w `home.css`, jeśli jest opisany w `DESIGN.md`. (3) Spis działów i źródła to ta sama lista wierszy co FAQ i zasady, bez linii nad pierwszym wierszem. Etykiety tematów, pasek nagłówka boksu, grafika „wróć do ułamków” i drobne dopiski dostają po jednym wspólnym stylu. Linki do dokumentów CKE to `.link-btn`. Okręgi w zamknięciu to opisany wariant zamknięcia. (4) W `home.css` scalamy powtórzone reguły bez zmiany wyglądu, a poprawki wspólnych komponentów przenosimy do `styles.css`.
- **Context:** Przegląd HP-17; właściciel przyjął propozycje 2026-12-13.
- **Consequences:** Wdrożone 2026-12-13.

### 2026-12-13 — Jeden układ strony zapisany w design systemie; `/o-nas/` przebudowane

- **Decision:** `/o-nas/` w `prototype/homepage-plansza/` ma ten sam układ co strona główna i `/zakres-materialu/`: otwarcie, części 4/8 z linią tuszu, kobaltowe zamknięcie. Zasady układu są w `DESIGN.md` → Layout („Układ strony” i dalej), klocki w `styles.css`, a `layout.test.mjs` sprawdza, czy strony się ich trzymają.
- **Context:** Właściciel poprosił 2026-12-13, żeby `/o-nas/` dzieliło układ z pozostałymi stronami, a zasady układu były jasno określone w design systemie.
- **Consequences:** Z `/o-nas/` zniknęły numery i etykiety indeksu („O nas”, „Zespół”, „Nasze podejście”, „Wartości”, „Rozwijamy się”, „Poznaj egzaminy.net”). Pozostałe teksty bez zmian. Na telefonie zdjęcie stoi pod historią, nie przed nią. Notki o brakach mają wspólny styl `.todo-fill`. Zamknięcie pokazuje tarczę ze strony głównej na starcie, bez animacji. Mapa metody jest bez zmian poza ramką (HP-11). Stary układ mają jeszcze `/diagnoza/` i strony prawne (HP-6).

### 2026-12-13 — Runda 1 z rodzicami: rekrutacja i kryterium sukcesu

- **Decision:** Sukces w pierwszej fazie to pozytywny feedback i zainteresowanie aplikacją. Rodziców zapraszamy sami, przez nauczycieli albo przez akcje marketingowe, jeszcze nieokreślone (kampania w mediach społecznościowych).
- **Context:** HP-14 czekało na te dwie odpowiedzi; dotychczasowe progi sprawdzały tylko zrozumienie strony.
- **Consequences:** Pytania o zrozumienie zostają jako wskazówki do poprawek, ale nie decydują o sukcesie. Plan i proponowane progi: `docs/product/experiments.md`, wpis „Runda 1 z rodzicami”.

### 2026-12-13 — Newsletter i zmiana polityki prywatności odłożone

- **Decision:** HP-18 czeka na integrację designu z aplikacją. Do tego czasu nie zmieniamy ani tekstów o newsletterze na stronie, ani polityki prywatności.
- **Context:** Strona zaprasza do newslettera, a polityka §3 mówi, że komunikacja marketingowa nie jest stosowana na starcie. Nie wiadomo jeszcze, czy newsletter powstanie w aplikacji.
- **Consequences:** Sprzeczność zostaje świadomie na prototypie z `noindex`. Przed publikacją właściwego serwisu trzeba ją usunąć: opisać newsletter w polityce albo zdjąć go ze strony. Punkt blokujący jest w `prototype/homepage-plansza/LAUNCH-CHECKLIST.md`.

### 2026-12-13 — 13 kolorów bazowych i role

- **Decision:** System kolorów w `prototype/homepage-plansza/` ma 13 kolorów bazowych zamiast 16 (znikają `white`, `on-cobalt` i `mustard-ink`) i warstwę ról, osobną dla papieru, tuszu i kobaltu. Nowy kolor wymaga decyzji właściciela.
- **Context:** Właściciel poprosił o spójny system zgodny z dobrymi praktykami i zaakceptował go po audycie (`.impeccable/audit/2026-12-13T17-56-53Z__prototype-homepage-plansza.md`). Audyt znalazł około 15 odcieni spoza systemu i osobne wyjątki dla mapy i zamknięcia.
- **Consequences:** Reguła „The Thirteen Colours Rule” i tabela ról są w `DESIGN.md`. Glif „Warto utrwalić” ma obrys tuszem, a na mapie musztardowy. Podpowiedzi 1 i 2 mają tę samą jasną linię. Wyjątek: `.todo-fill` do publikacji. Szkice i nieużywane ilustracje zostają w starych kolorach.

### 2026-12-13 — GitHub Pages publikuje `homepage-plansza`

- **Decision:** Publiczny adres prototypu pokazuje `prototype/homepage-plansza/` zamiast `prototype/homepage-illustrated/` (HP-13).
- **Context:** Plansza jest zatwierdzoną wersją strony, a pod publicznym adresem była stara.
- **Consequences:** Numer wersji `--proto-ver` podbijamy odtąd tylko w `homepage-plansza/styles.css`. `homepage-illustrated` zostaje w repo jako poprzednia wersja. Zaślepki i `noindex` zostają do publikacji właściwego serwisu (HP-15).

### 2026-12-13 — Teksty K15–K23 na stronie; reszta wraca przy integracji

- **Decision:** K15–K23 (`docs/design/homepage-copy-proposals.md`) zaakceptowane i wprowadzone do `prototype/homepage-plansza/`. To, czego nie da się potwierdzić bez aplikacji, jest na liście `specs/2026-12-13-integracja-z-aplikacja.md`.
- **Context:** HP-2, spójność tekstów po piątej krytyce.
- **Consequences:** Przy łączeniu designu z aplikacją zaczynamy od tej listy.

### 2026-12-13 — Newsletter o starcie pełnego dostępu

- **Decision:** Rodzic z bezpłatnym kontem będzie mógł zapisać się do newslettera i dowie się z niego, kiedy rusza pełny dostęp. Bez osobnej listy oczekujących.
- **Context:** HP-2, propozycja K23: rodzic przekonany do pełnego dostępu nie miał następnego kroku.
- **Consequences:** Polityka prywatności §3 mówi dziś, że komunikacja marketingowa nie jest stosowana na starcie i że jej uruchomienie wymaga odrębnej zgody. Trzeba ją zmienić przed publikacją tekstu o newsletterze; zapis musi być dobrowolny i osobny od zakładania konta (HP-18). Sprawdziany odbywają się co jakiś czas; szczegóły z dokumentacji aplikacji uzupełniamy przy integracji.

### 2026-12-13 — Jeden biały boks i zasada „najpierw design system”

- **Decision:** Każdy biały boks w `prototype/homepage-plansza/` to komponent `.sheet`: obrys 1 px `rule` z czterech stron, narożnik 3 px, bez czarnej górnej linii. Nie tworzymy na stronach własnych stylów. Wyjątek najpierw omawiamy z właścicielem i dodajemy do design systemu.
- **Context:** Karta wyniku miała czarną górną linię, a karta zadania równe krawędzie. Właściciel wybrał wygląd karty zadania dla wszystkich boksów.
- **Consequences:** Zmienione: karta wyniku, okaz metody na `/zakres-materialu/`, rozwijane menu (także bez cienia) i ramka zdjęcia na `/o-nas/`. Reguła „The System First Rule” jest w `DESIGN.md` i `AGENTS.md`. Starsze style stron do przeglądu: HP-17.

### 2026-12-13 — Wynik diagnozy bez konta: 14 dni na serwerze w Polsce

- **Decision:** Teksty dopasowujemy do aplikacji. FAQ i polityka prywatności mówią, że wynik bez konta jest przechowywany 14 dni na serwerze w Polsce, a potem usuwany. Zastępuje to ustalenie z 2026-12-06, że wynik żyje tylko w sesji przeglądarki.
- **Context:** HP-3: FAQ i polityka przeczyły sobie. Publiczny kod bety pokazuje zapis na serwerze i tekst „Niezapisany wynik usuwamy po 14 dniach”. Lokalizację serwera podał właściciel.
- **Consequences:** Zmienione FAQ (`homepage-plansza`, `homepage-illustrated`, `homepage-content.md`) i polityka (§5, §7, §8, §10). Przed publikacją potwierdzić z zespołem aplikacji początek liczenia 14 dni, okres kopii zapasowych i dostawcę serwera. Polityka nadal jest wersją roboczą do sprawdzenia przez prawnika. Archiwalne warianty `homepage-conversion` bez zmian.

### 2026-12-13 — Mapa w tuszu zamiast granatu

- **Decision:** Ciemna płaszczyzna w `prototype/homepage-plansza/` (mapa na stronie głównej, górna warstwa na `/zakres-materialu/`) ma tło `ink` `#16181D` i korzysta tylko z kolorów systemu: `paper`, `rule`, `cobalt-30`, `mustard`, `coral`. Znika 6 tokenów `navy*`.
- **Context:** Granat `#111A3B` i jego odcienie nie pasowały do nowego kobaltu. Właściciel wybrał tusz zamiast `cobalt-deep`, bo przełamuje monotonię niebieskich (2026-12-13).
- **Consequences:** System ma 16 kolorów zamiast 22. Koral na tuszu ma kontrast 4,6 (grafika). `rule` może być tekstem drugorzędnym na tuszu, na papierze nadal nie. Wcześniejszy zapis z tego dnia o „granacie mapy bez zmian” już nie obowiązuje.

### 2026-12-13 — Ciemniejszy kobalt `#1C3F94` na całej planszy

- **Decision:** Kolor główny w `prototype/homepage-plansza/` to `#1C3F94` (był `#2847A6`). Hover `cobalt-deep` to `#142E6E`, jasny kobalt `cobalt-30` to `#B2BBCF`. Musztarda, koral, granat mapy i papier bez zmian.
- **Context:** Właścicielowi bardziej podobał się niebieski z wariantu `plansza-2`. Porównane na stronie także: `#1B3A86`, petrol `#17506B`, zieleń `#1F4F45` i granat `#22345F`. Wybrany 2026-12-13.
- **Consequences:** Zmienione tokeny, favicon, ilustracje używane na stronie (w tym PNG w zamknięciu) i mapa na `/o-nas/`, która miała jeszcze `#2B3FD6`. Kontrast kobaltu rośnie na papierze z 7,3 do 8,4, a z musztardą z 4,1 do 4,8. Szkice, nieużywane ilustracje i `o-nas/warianty/` zostają w starych kolorach.

### 2026-12-13 — `/zakres-materialu/` na układzie strony głównej

- **Decision:** Podstrona `/zakres-materialu/` w `prototype/homepage-plansza/` ma układ strony głównej: części z linią tuszu, nagłówek 4/12 i treść 8/12, kobaltowe zamknięcie. Zastępuje to układ `.split` z kolumną indeksu (decyzja z 2026-12-06) na tej stronie. Panel „Po diagnozie → sesja” zostaje na całą szerokość.
- **Context:** Właściciel wskazał stronę główną jako punkt odniesienia i poprosił o stosowanie design systemu wszędzie (2026-12-13).
- **Consequences:** Układ części, header z etykietą przedmiotu, stopka 4/8, stopnie H1/H2, marker H1, tagi i kobaltowe zamknięcie są wspólne w `styles.css`. Zniknęły numery i etykiety indeksu („Zakres jak Informator”, „Warstwy szkoły”, „Diagnoza → sesja”, „Źródła i zastrzeżenia”). Paski w przykładzie mają procenty ze strony głównej (38, 34, 82, 71%). Pozostałe teksty bez zmian. `/o-nas/` i `/diagnoza/` czekają na przebudowę (HP-6).

### 2026-12-13 — E-mail raz w tygodniu i trzy odpowiedzi dla ucznia (`#rodzic-uczen`)

- **Decision:** Strona główna w `prototype/homepage-plansza/` mówi, że rodzic raz w tygodniu dostaje e-mail z postępami dziecka. Punkty „Dla ucznia” zastępuje blok „Dziecko też dostaje trzy odpowiedzi”: „Co mam dziś zrobić?”, „Co, jeśli utknę?”, „Co mi to dało?”, każde z diagramem.
- **Context:** Właściciel potwierdził częstotliwość i wybrał wariant A z trzech propozycji 2026-12-13. Tygodniowy raport wynika z decyzji z 2026-11-15; treść bloku ucznia z `product-context.md` §7.
- **Consequences:** Dopisek mówi, że e-maile są częścią pełnego dostępu (wkrótce): to założenie, nie osobna decyzja. Przed publikacją sprawdzić, czy e-maile działają i co zawierają (`product-context.md` §9). „+2%”, „Ułamki” i „Procenty” to dane demonstracyjne.

### 2026-12-13 — Trzy odpowiedzi dla rodzica obok siebie (`#rodzic-uczen`)

- **Decision:** W `prototype/homepage-plansza/` trzy odpowiedzi dla rodzica („Czy ćwiczy?”, „Czy robi postępy?”, „Na co zwrócić uwagę?”) stoją obok siebie na całej szerokości, z numerami 1–3. Punkty „Dla ucznia” są pod nimi (tego samego dnia zastąpione, zob. wpis wyżej). Nagłówek: „Dziecko ćwiczy samo. Ty dostajesz trzy odpowiedzi” (dawniej „Dziecko ćwiczy samodzielnie. Ty widzisz, jak mu idzie”).
- **Context:** Właściciel wskazał układ z wariantu `prototype/homepage-conversion/warianty/plansza-2/` i wybrał nagłówek oraz miejsce punktów dla ucznia 2026-12-13.
- **Consequences:** Opis komponentu w `DESIGN.md` → „Pytania rodzica”. Pozostałe teksty sekcji, nazwa „pełny dostęp” i kotwica `#rodzic-uczen` bez zmian. Tag ma teraz myślnik („Przykład — dane demonstracyjne”), jak w reszcie strony.

### 2026-12-13 — `homepage-plansza` zatwierdzoną wersją strony głównej

- **Decision:** Rozwijamy `prototype/homepage-plansza/` w tym samym katalogu, bez kolejnej kopii. Zadania tej wersji są na osobnej tablicy `docs/product/backlog-homepage-plansza.md`.
- **Context:** Właściciel potwierdził zatwierdzenie 2026-12-13, gdy rozważaliśmy samodzielną wersję z wariantu `prototype/homepage-conversion/warianty/plansza-2/`.
- **Consequences:** Plansza 2 zostaje wariantem archiwalnym. Ważne zadania z `homepage-illustrated` są przepisane na nową tablicę z podanym źródłem. GitHub Pages nadal publikuje `homepage-illustrated` (HP-13), a część dokumentów wskazuje starą stronę (HP-16).

### 2026-12-07 — Polskie nazwy wersji na stronie: „Bezpłatnie” i „Pełny dostęp”

- **Decision:** Na stronie głównej (prototyp `prototype/homepage-plansza/`) wersje nazywają się „Bezpłatnie” (dawniej Free) i „Pełny dostęp” (dawniej Premium); nawigacja: „Bezpłatnie i pełny dostęp”.
- **Context:** Czwarta krytyka impeccable (F15): angielskie „FREE / PREMIUM” były jedynym obcym słowem na stronie dla polskich rodziców. Właściciel wybrał te nazwy 2026-12-07.
- **Consequences:** Strona używa nowych nazw we wszystkich 9 miejscach (nagłówek, menu, stopka, schemat, cennik, FAQ, widok rodzica). `docs/product/product-context.md`, `docs/design/homepage-content.md` i `prototype/homepage-illustrated/` nadal mówią Free/Premium — do ujednolicenia, jeśli nazwy obowiązują w całym produkcie. Kotwica `#free-premium` zostaje bez zmian. Pełne menu w nagłówku od 1440 px, bo dłuższa etykieta nie mieści się przy 1280.

### 2026-12-06 — `DESIGN.md` głównym dokumentem systemu wizualnego

- **Decision:** Zasady systemu wizualnego „Punkt, linia, okrąg” są teraz w `DESIGN.md` w katalogu głównym, w formacie impeccable: tokeny w YAML plus opis po polsku. Plik obejmuje kolor, typografię, siatkę, kształty, komponenty, wizualizacje, ruch, dostępność i ilustracje. `docs/design/design-direction.md` (v5.0) opisuje już tylko konkretne strony: układ sekcji homepage (§8), prawdziwość treści (§12), luki prototypu (§13), instrukcję (§15) i kryteria (§16). Przeniesione paragrafy zostały jako odsyłacze, więc stare odwołania „§N” nadal działają. Hierarchia źródeł: prototyp → `DESIGN.md` → `design-direction.md`.
- **Context:** `/impeccable init` + `document` (2026-12-06). Właściciel wybrał `DESIGN.md` jako główny dokument i podział starego pliku. Obok powstał `PRODUCT.md`, czyli skrót `product-context.md`, który pozostaje źródłem prawdy o produkcie.
- **Consequences:** Zmiana kierunku wizualnego: najpierw `DESIGN.md` i wpis tutaj, potem kod. Sidecar `.impeccable/design.json` regenerujemy razem z `DESIGN.md`. Zaktualizowano odwołania w `AGENTS.md`, `docs/agents/workflow-by-area.md`, `.cursor/rules/approved-content.mdc` i `PRODUCT.md`. Pozostałe dokumenty odwołują się do `design-direction.md` §N i trafiają przez odsyłacze.

### 2026-12-06 — Podstrony: celowe wyjście panelu poza siatkę

- **Decision:** Panel „Po diagnozie → sesja” na `/zakres-materialu/` (`.zm-okaz`) świadomie zajmuje całą szerokość kontenera i przecina linię marginesu. Taki zabieg wolno stosować od czasu do czasu (najwyżej raz na podstronę), żeby przełamać monotonię strony.
- **Context:** Analiza typografii i layoutu (`/impeccable`) wskazała panel jako jedyne miejsce łamiące siatkę; właściciel potwierdził, że to zamierzone wyróżnienie.
- **Consequences:** Zasada w `docs/design/design-direction.md` §5. Przeglądy nie zgłaszają tego jako błędu, o ile wyjście jest jedno na stronę i dotyczy najważniejszego okazu.

### 2026-12-06 — Podstrony na desktopie: podział sekcji `.split` zamiast wąskiej szpalty

- **Decision:** Od 1100 px sekcje `/o-nas/` i `/zakres-materialu/` dzielą strefę treści (kol. 3–12) na głowę (kol. 3–7: nagłówek, lead) i ciało (kol. 8–12: lista, schemat, zdjęcie, akcja) wspólnym komponentem `.split` w `prototype/homepage-illustrated/styles.css`. Odstęp sekcji na „Zakresie” zmniejszony do `clamp(56px, 6vw, 96px)`. Poniżej 1100 px układ bez zmian (stos w kolejności DOM).
- **Context:** Test pokazał, że na desktopie podstrony używały ok. połowy szerokości i wymagały długiego przewijania; strona główna już stosuje podziały asymetryczne (`design-direction.md` §5).
- **Consequences:** Strony krótsze o ok. 27–30% (1920 px: „O nas” 5775 → 4213 px, „Zakres” 7555 → 5265 px). Treść i kolejność czytania bez zmian. Nowe podstrony budować na `.split`; strony prawne zostają w jednej szpalcie.

### 2026-12-06 — `/o-nas/`: wersja próbna; zaślepki poza oceną, treść i UX w pracy

- **Decision:** `/o-nas/` to próbna wersja strony. Te elementy są świadomymi zaślepkami i do publikacji nie są traktowane jako błędy w przeglądach:
  - zdjęcie `founders-duo.jpg`: zostanie zastąpione właściwym, gdy będziemy gotowi;
  - przycisk diagnozy: prowadzi na razie do strony `/diagnoza/`, gdzie kiedyś pojawi się właściwa diagnoza (dotyczy całego prototypu);
  - kontakt: adres e-mail zostanie dodany w swoim czasie, teraz jest tylko mock-up;
  - zespół: przed publikacją podamy konkretne osoby (imiona, role);
  - mapa metody (`method-map-loop.svg`): właściciel nad nią pracuje; propozycja rozwiązania w backlogu.
- **W pracy (wszystkie uwagi o treści i działaniu strony):** ścieżka rodzica (user journey), budowanie zaufania do produktu, spójność przekazu z homepage, usuwanie zduplikowanej treści, jakość treści, UX i UI.
- **Context:** Krytyka `/impeccable critique` z 2026-12-06 (`.impeccable/critique/`) zgłosiła m.in. zaślepki jako problemy; właściciel wyjaśnił, które są znane.
- **Consequences:** Zaślepki są na liście przed publikacją (`prototype/homepage-illustrated/LAUNCH-CHECKLIST.md`). Uwagi o treści i działaniu są ticketami w `docs/product/backlog.md` (2026-12-06, `/o-nas/`). Zmiany treści wchodzą po akceptacji propozycji (decyzja 2026-12-06 o treści).

### 2026-12-06 — Ilustracja w finale: „Pierwszy punkt” odłożona

- **Decision:** W sekcji 08 zostaje dotychczasowa ilustracja (`illustrations/student-desk-diagnosis.png`). Szkic „Pierwszy punkt” (uczeń na palcach sięga po kobaltowy punkt; ręcznie budowane SVG według `illustration-direction`) właścicielowi się nie podobał — odłożony na później, nie odrzucony.
- **Context:** Etap 2 planu po krytyce `/impeccable` (F27: generyczne ilustracje). Koncepcja A wybrana przez właściciela, ale wynik nie przekonał.
- **Consequences:** Szkic w `prototype/homepage-illustrated/illustrations/drafts/`: `student-first-point.svg`, wariant mobilny `student-first-point-small.svg` oraz `final-first-point.patch` (podmiana w `index.html` + rozmiary w `styles.css`; `git apply` z katalogu głównego repo). Przed kolejną ilustracją ustalić z właścicielem, co nie zagrało.

### 2026-12-06 — Premium: jednorazowa opłata za dostęp do dnia egzaminu

- **Decision:** Premium to jednorazowy zakup dostępu ważnego do dnia egzaminu ósmoklasisty w wybranym roku, bez subskrypcji i automatycznego odnawiania. Homepage zapowiada ten model bez podawania ceny.
- **Context:** Krytyka homepage (koszt to pierwsza obawa rodzica) i propozycja K9. Dostęp „rok od zakupu” nie pasuje do terminu egzaminu.
- **Consequences:** Treść K9 w `homepage-content.md` i na stronie. Otwarte: oferta dla 7. klasy (ticket w `docs/product/backlog.md`). Cena 199 zł nadal tylko wewnętrzna.

### 2026-12-06 — Treść strony głównej można zmieniać po akceptacji propozycji

- **Decision:** Zatwierdzoną treść homepage (`docs/design/homepage-content.md`) wolno zmieniać, jeśli zmiana pomaga konwersji, marketingowi lub spójności przekazu. Agent najpierw przedstawia propozycję (obecny tekst → nowy tekst → uzasadnienie), a wprowadza ją dopiero po akceptacji właściciela.
- **Context:** Krytyka `/impeccable critique` z 2026-12-06 wskazała niespójności i braki w treści (nazwy CTA i sesji, obietnice o wyniku, kto rozwiązuje diagnozę).
- **Consequences:** Propozycje zbiera `docs/design/homepage-copy-proposals.md`. Po akceptacji zmieniamy razem `homepage-content.md` i `prototype/homepage-illustrated/`. Nadal obowiązują ograniczenia faktów: bez ceny Premium, bez prognoz wyniku CKE (`design-direction.md` §12).

### 2026-12-05 — Strona główna mówi do rodzica

- **Decision:** Strona główna zwraca się do rodzica w całości, także w krokach „Jak to działa?”, bo to rodzic decyduje o zakupie i o korzystaniu z aplikacji. Uczeń występuje w trzeciej osobie („dziecko”, „uczeń”).
- **Context:** UX review strony głównej (`docs/design/homepage-review.md`, P2-2): hero mówi do rodzica, a kroki sekcji 02 do ucznia („Ucz się…”, „udało Ci się”).
- **Consequences:** Kroki sekcji 02 (i każde inne miejsce w drugiej osobie do ucznia) dostały nowe brzmienie, zatwierdzone przez właściciela 2026-12-05 i wprowadzone w `docs/design/homepage-content.md` oraz na stronie. Pytanie (d) z Rundy 1 sprawdza teraz nowe brzmienie, a nie to, czy w ogóle mówić do rodzica.

### 2026-12-05 — Dokumenty prawne: wersja robocza 1.2; cookies/GA4 i formularze po stronie aplikacji

- **Decision:** Polityka prywatności i Regulamin zostają **wersją roboczą** z placeholderami (administrator, e-mail, daty, retencja, dostawcy) do czasu decyzji właściciela; publiczne strony `/polityka-prywatnosci/` i `/regulamin/` mają widoczne oznaczenie „Wersja robocza — dokument jeszcze nie obowiązuje”, żeby przed launchem nie zapomnieć o finalizacji. Treść poprawiona tam, gdzie wzmacnia zgodność (v1.2). Baner zgód, GA4 i brzmienie checkboxów rejestracji realizuje **aplikacja**; to repo dostarcza treść, design i przekaz.
- **Context:** Przegląd `docs/privacy policy and terms of service/review-2026-12-05.md` (skill `legal-document-review`): 3 blockery (dane administratora, retencja, podstawa danych ucznia), braki z art. 6 i 8 uśude oraz art. 13 RODO, checkbox „Akceptuję politykę prywatności” w becie. Beta nie ładuje GA/GTM (obserwacja 2026-12-05).
- **Consequences:** Lista „Do przekazania aplikacji” w przeglądzie; 7 pytań do prawnika. Nie jest to opinia prawna — przed publikacją wymagany przegląd prawnika.

### 2026-12-05 — Factory review #1: porządki, wspólna runda testu, spec homepage

- **Decision:** Zamknięte jako `completed`: ticket CTA 404 (podstrony istnieją), podróż rodzica (rozbita na tickety), opportunity obietnicy Free (rozstrzygnięta 2026-11-30). Ticket „Mobile chrome” wraca do decyzji właściciela (z adnotacją, że header tylko z marką na mobile to świadomy wybór z `design-direction.md` §8); task „demo na mobile” → `exploring` (research niezrobiony). Mikro-test `/zakres-materialu/` rozszerzony do „Runda 1 z rodzicami” (zakres + o-nas + CTA na telefonie + głos kroków) i podpięty do `/o-nas/` i mobile nav. Pierwsza specyfikacja dla aplikacji: `specs/2026-12-05-homepage.md` (draft). Właściciel potwierdził status `docs/design/homepage-content.md` jako „zatwierdzone” (nagłówek zaktualizowany; treść copy bez zmian).
- **Context:** Pierwszy przegląd skillem `factory-review`; przed nim 5 wpisów miało tag „brak testu”, a pula szans była prawie wyczerpana.
- **Consequences:** Dashboard: 0 stale, 0 brak testu; skrzynka = decyzje właściciela + spec homepage. Następny krok discovery: `factory-discover`, bo pula szans jest prawie pusta.

### 2026-12-05 — Factory: skille w repo i etap specyfikacji dla aplikacji

- **Decision:** Workflowy factory są wersjonowanymi skillami w `.cursor/skills/` (`factory-discover`, `factory-evaluate`, `factory-challenge`, `factory-review`); `.claude/skills` to symlink, więc Cursor i Claude Code mają te same. Dodany brakujący `legal-document-review` (triangulacja: prawo z cytatami ↔ fakty o produkcie ↔ treść dokumentu; wynik w `review-RRRR-MM-DD.md`, bez edycji draftów bez zgody). Przekazanie strony do aplikacji = `specs/RRRR-MM-DD-strona.md` z `docs/agents/templates/page-spec-template.md`; dashboard czyta `specs/` jako kind „app spec” (`draft` → `ready` → `handed-off`), Decide może tam zapisywać.
- **Context:** „Pody” z playbooka były tylko nazwami; `/legal-document-review` był wymieniany w 3 dokumentach, ale nie istniał. Brakowało artefaktu przekazania prototyp → aplikacja, a scalenie designu z apką blokuje launch.
- **Consequences:** `specs/` powstaje przy pierwszej specyfikacji (kandydaci po zatwierdzeniu copy: `/zakres-materialu/`, `/o-nas/`, `/diagnoza/`). `/research`, `/handoff`, `/grill-me`, `/prototype` pozostają globalnymi skillami właściciela.

### 2026-12-05 — Factory: bramka testu przed `prioritize`; jeden dokument po polsku

- **Decision:** Wpis (opportunity, idea, ticket) dostaje `prioritize` tylko z `LinkedExperiment:` albo `NoExperimentBecause:`; dashboard oznacza brak tagiem „brak testu”. Playbook i quick manual scalone w `docs/agents/product-factory.md` (po polsku). Jedno pole etykiet dowodów: `LabelsUsed` (zdublowane `EvidenceLabels` usunięte); fakt/założenie/propozycja to skrót 6 etykiet.
- **Context:** `experiments.md` i `rejections.md` były puste, a każda szansa dostawała `prioritize` — factory nie zbierało wiedzy od rodziców. Dwa dokumenty factory się dublowały i były po angielsku.
- **Consequences:** Pierwszy eksperyment: mikro-test `/zakres-materialu/` (kryteria do potwierdzenia przez właściciela). Szablon notatki: `docs/agents/templates/test-session-template.md`. 5 wpisów z `prioritize` czeka na `LinkedExperiment` lub `NoExperimentBecause`.

### 2026-12-05 — Factory: backlog osobno, lint „stale”, wspólne reguły agentów

- **Decision:** Tickety i taski żyją w `docs/product/backlog.md` (kind `ticket` w dashboardzie); `docs/design/user-journeys.md` zawiera tylko podróże. Dashboard oznacza wpisy ze sprzecznymi polami jako **stale** (np. `completed` + `OwnerDecisionNeeded: yes`). Reguły approve→commit i start dashboard są w `AGENTS.md` (wspólne dla Cursora i Claude Code, `CLAUDE.md` → `@AGENTS.md`); `.cursor/rules/*.mdc` tylko do nich odsyłają.
- **Context:** Analiza factory: nieaktualne wpisy w skrzynce decyzji, reguły widoczne tylko dla Cursora, tickety w pliku podróży. Parser nie rozpoznawał `OwnerDecisionNeeded: yes — komentarz`, więc część decyzji znikała z „Needs decision”.
- **Consequences:** Batch 1 z planu usprawnień. Dalej: batch 2 (eksperyment przed `prioritize`, jeden zwięzły dokument factory po polsku), batch 3 (skille factory w repo, w tym brakujący `legal-document-review`; etap `specs/`).

### 2026-12-05 — `/o-nas/` = wariant D (zespół + metoda)

- **Decision:** Kanoniczna podstrona `/o-nas/` w prototypie to **wariant D** (H1 na stronie: „Zaczęło się od prostego pytania: co ćwiczyć dalej?” — poprawione 2026-12-06, wcześniej błędnie „Mały zespół / jasna metoda”; sekcje zespół → metoda z mapą → granice → CTA). Copy draft: `docs/design/o-nas-content-d.md`. Mocki A/B/C/D zostają w `o-nas/warianty/` do porównania.
- **Context:** Research About + review starego draftu; owner wybrał D jako żywą stronę zamiast poprzedniego 6-sekcyjnego layoutu.
- **Consequences:** `prototype/homepage-illustrated/o-nas/index.html` + `styles.css` + `method-map-loop.svg`; hero: placeholder `founders-duo.jpg` pod H1. Nadal potrzebne: approve copy, prawdziwe zdjęcie, imiona/role.

### 2026-11-30 — Numer wersji prototypu w headerze (`--proto-ver`)

- **Decision:** W headerze `homepage-illustrated` przy brandzie widać mały numer wersji (obecnie **0.8**). Jedno źródło: CSS `:root --proto-ver` (wyświetlane przez `.top__ver::before`). Przy każdym commicie agenta: **+0.01** (`0.8` → `0.81` → `0.82` …); gdy wynik byłby **8.50** → zapisz **9.0**, potem znowu +0.01.
- **Context:** Właściciel chce widoczny licznik iteracji prototypu bez osobnego builda; skorygowano krok z 0.1 na 0.01 (przykład: kolejny commit = 0.81).
- **Consequences:** Reguła bump w `.cursor/rules/approve-commit.mdc`; HTML stron ma tylko pusty `.top__ver`.

### 2026-11-30 — `.arrow-link` trust-link: kobalt + wypełniona ikona

- **Decision:** Linki do podstron zaufania (`.arrow-link`) są kobaltowe z ikoną wypełnioną już w spoczynku; secondary względem `.btn` diagnozy. Outline-pill i „wiersz akcji” nie wchodzą do systemu teraz; wiersz akcji zapisany jako opcja na później w `docs/design/ux-decisions.md`.
- **Context:** Arrow-link wyglądał jak body; porównanie A/B/C na `/o-nas/` przy primary CTA.
- **Consequences:** design-direction v4.4; globalny CSS w `homepage-illustrated/styles.css`.

### 2026-11-30 — Nowe widoki na design systemie; lista prozy `.list`

- **Decision:** Każdy nowy widok / podstrona publiczna powstaje w oparciu o design system `prototype/homepage-illustrated/` + `docs/design/design-direction.md` (tokeny, siatka, komponenty). Listy punktowane i numerowane w prozie używają wyłącznie `class="list"` (`ul.list` / `ol.list`); brakujący komponent najpierw trafia do systemu, potem do widoku.
- **Context:** Listy w regulaminie/polityce były ad-hoc pod `.qa dd`; potrzeba wspólnego wzorca i reguły dla kolejnych stron.
- **Consequences:** `styles.css` — komponent `.list`; design-direction v4.2 (§7, §15.2); `AGENTS.md` + `workflow-by-area.md`. Specjalistyczne listy UI (`.ticks`, spisy, kroki) pozostają osobnymi komponentami.

### 2026-11-30 — CTA diagnozy: stub `/diagnoza/` teraz; docelowo działająca diagnoza po scaleniu z apką

- **Decision:** Ścieżka publiczna zostaje **otwarta diagnoza** (nie invite/waitlist jako docelowy model CTA). W tym repo, dopóki design nie jest scalony z działającą aplikacją, martwe CTA „Rozpocznij bezpłatną diagnozę” zastępujemy podstroną `/diagnoza/` — nawet minimalnym stubem z informacją w stylu „Tu będzie działająca diagnoza”. Nie budujemy interaktywnego testu na Pages. Po przeniesieniu designu homepage + podstron do właściwej aplikacji stub zastępuje prawdziwa diagnoza z bety.
- **Context:** Opportunity discovery 2026-11-30 (#1 bridge `/diagnoza/` + #3 obietnica Free vs dostęp). Aplikacja beta już ma diagnozę; ten projekt dostarcza design i podstrony do scalenia. Invite/waitlist odrzucone jako framing CTA na teraz — unikamy 404 i nie zmieniamy zatwierdzonej obietnicy Free bez konta.
- **Consequences:** Dodać `prototype/homepage-illustrated/diagnoza/` (stub OK). Opportunity #1 → prioritized / next: stub page; #3 → resolved by this posture (open diagnosis after merge). Pełny bridge copy (czas, non-claim, handoff) można rozwinąć później; nie jest wymagany przed stubem. Linked: `docs/product/opportunities.md`, ticket CTA 404 w `docs/product/backlog.md` (dawniej `user-journeys.md`).

### 2026-11-29 — Podstrona `/zakres-materialu/`: zaufanie merytoryczne + okaz metody D

- **Decision:** Podstrona `/zakres-materialu/` („Zobacz zakres materiału” z homepage §03) ma jedną pracę: przekonać rodzica, że zakres opiera się o podstawę programową i Informator CKE, oraz pokazać, jak diagnoza zamienia ten zakres w plan sesji. Homepage §03 sprzedaje zależności i stany na mapie; podstrona sprzedaje oficjalny zakres, źródła i okaz metody. Okaz metody na podstronie = layout wariantu D z `prototype/skill-map-decision/` (finding | decision + łuki powrotu). Nie scalać okazu D do `homepage-illustrated` bez osobnej decyzji.
- **Context:** Link z §03 prowadził do 404; lab trust + decision ustaliły, że sam spis działów bez metody jest niepełny, a sama mapa zależności na homepage nie dowodzi źródła CKE/podstawy. Kohorta 2027 = pre-Reforma26 (`research/cke-math-skill-taxonomy-for-map.md`). Non-claim: algorytm ≠ certyfikat CKE (`product-context` §6.3).
- **Consequences:** Draft copy: `docs/design/zakres-materialu-content.md` (do zatwierdzenia ownera). Kolejność sekcji i UX: `docs/design/ux-decisions.md`. Prototyp HTML po zatwierdzeniu copy — ticket w `docs/product/backlog.md` (dawniej `user-journeys.md`).

### 2026-11-29 — Homepage referencyjny: `prototype/homepage-illustrated/` (z ilustracjami)

- **Decision:** Obowiązującym wzorcem homepage jest `prototype/homepage-illustrated/` (system „Punkt, linia, okrąg” + figuratywne ilustracje). `prototype/homepage-OLD/` to archiwum wcześniejszego prototypu bez tych ilustracji. Figuratywne ilustracje są częścią zatwierdzonego designu; język wizualny: skill `illustration-direction` i `docs/design/illustration-references/`.
- **Context:** Pages i praca bieżąca już serwują wariant illustrated; właściciel potwierdził, że design homepage (w tym postaci) jest zatwierdzony. Dokumentacja wciąż wskazywała usunięty `prototype/homepage/` i traktowała illustrated jako eksperyment (§14 v4.0).
- **Consequences:** `docs/design/design-direction.md` → v4.1 (ścieżka wzorca, §14). Zaktualizowano mapę w `AGENTS.md`, `visual-references.md`, regułę `approved-content`, `workflow-by-area.md`. Wpis z 15.11.2026 pozostaje historyczny co do systemu wizualnego; ścieżka prototypu i status ilustracji nadpisuje ten wpis. Otwarte luki z §13 design-direction nadal obowiązują (linki, fonty lokalne, footer prawny, animacja mapy, mikrocopy).

### 2026-11-17 — Token `--cobalt-30` replaces translucent cobalt mix

- **Decision:** Design system uses opaque `--cobalt-30: #B7BBE3` instead of `color-mix(in srgb, var(--cobalt) 30%, transparent)`.
- **Context:** Transparent mixes depend on whatever sits behind; illustration direction already defines light cobalt as 30% cobalt flattened onto paper (`#B7BBE3`).
- **Status:** completed
- **Consequences:** Token `#B7BBE3` in `:root` of `prototype/homepage-illustrated/styles.css`, `prototype/homepage-OLD/styles.css`, `prototype/illustration-sketches/sketches.css`, `tools/factory-dashboard/static/styles.css`, and documented in `docs/design/design-direction.md`. Prefer `var(--cobalt-30)` for UI fills/strokes that previously used the 30% mix. Standalone SVG/PNG still bake the paper-flattened hex (or bg-specific tint) per illustration-direction. Verified 2026-11-29: no remaining `color-mix(... cobalt 30% ...)`.

### 2026-11-17 — Prototype: global `prefers-reduced-motion` kill deferred

- **Decision:** In `prototype/homepage-illustrated/`, temporarily remove the global CSS rule that set `animation: none !important` / `transition: none !important` under `prefers-reduced-motion`, so illustration loops (e.g. how-section plan bars) are easy to review on a test site.
- **Context:** The hard-stop hid CSS bar animations while SVG-in-`<img>` accents still moved; this is a review/prototype surface, not production.
- **Consequences:** Restore before public launch. Checklist: `prototype/homepage-illustrated/LAUNCH-CHECKLIST.md`.

### 2026-11-16 — Kierunek ilustracji figuratywnych: skill `illustration-direction`

- **Decision:** Ilustracje figuratywne (uczeń, rodzic, biurko, książki) rysujemy według `.cursor/skills/illustration-direction/` na podstawie trzech referencji z `docs/design/illustration-references/`. Paleta: tusz `#16181D`, kobalt `#2B3FD6` i jasny kobalt = 30% kobaltu spłaszczone do kryjącego koloru na deklarowanym tle (papier → `#B7BBE3`, raised → `#BDC2EC`, biel → `#BFC5F3`); skóra w kolorze tła. Tylko jasne tła. Ręcznie budowane SVG z prostych kształtów — bez autotracingu.
- **Context:** Wcześniejsze próby (`prototype/illustration-svg/` — autotracing, `prototype/illustration-sketches/`) nie oddawały stylu referencji. Przy 30% przezroczystości jasny kobalt znika na kobalcie i brudzi się na tuszu, więc właściciel wybrał kolor spłaszczony do tła.
- **Consequences:** Każde SVG deklaruje tło (`data-bg`) i używa pasującego odcienia. Szwy między kształtami w tym samym kolorze to przerwa w kolorze tła, nie linia tuszu. Skill obsługuje SVG (ręcznie budowane) i PNG (model generujący obrazy) przy jednym języku wizualnym w `SKILL.md`; gdy zadanie nie określa formatu, agent pyta. PNG jest sprawdzany i dociągany do palety skryptem `scripts/raster_palette.py`; bez narzędzia do generowania agent oddaje gotowy prompt, nie obraz. Decyzja nie zmienia statusu homepage: postaci nadal poza specyfikacją (`design-direction.md` §14) do decyzji właściciela.

### 2026-11-15 — Kierunek wizualny homepage: „Punkt, linia, okrąg”; referencje z `docs/design/references/`

- **Decision:** Obowiązujący design homepage to `prototype/homepage/` (system „Punkt, linia, okrąg”: papier + tusz + kobalt, widoczna siatka z kolumną indeksu, geometria punktu/linii/okręgu). Jedynymi referencjami wizualnymi są pliki w `docs/design/references/` (ASP Warszawa = forma; ekrany aplikacji egzaminy.net = treść okazów produktu). Wycofano kierunek v3.0 „Warm Editorial Learning” i referencje Easy Study / Twin / E-lab.
- **Context:** Dokumenty v3.0 opisywały inny, ciepły pastelowy kierunek i wskazywały nieistniejący plik `easy-study-reference.jpg`, a prototyp zrealizowano w innym systemie. Właściciel uznał prototyp za finalny design.
- **Consequences:** `docs/design/design-direction.md` i `docs/design/visual-references.md` przepisane do v4.0 na podstawie kodu prototypu (tokeny, siatka, typografia, komponenty, sekcje). Stare wersje w `docs/design/archive/`. `prototype/homepage-illustrated/` pozostaje eksperymentem bez statusu specyfikacji. Otwarte: mikrocopy demo spoza `homepage-content.md`, niepodłączone linki, lokalne hostowanie fontów, linki prawne w footerze, ciągła animacja na mapie.

### 2026-11-15 — Self-hosted CMP + GA4; raport e-mail jako wiadomość usługowa

- **Decision:** Na start wdrażamy lekki self-hosted baner zgód cookies + Google Consent Mode v2 (Plan B: Cookiebot/Osano). Marketing cookies nie w v1. Tygodniowy raport postępów dla rodzica traktujemy jako wiadomość usługową (część umowy/usługi), nie marketing.
- **Context:** Finalizacja PP/Regulaminu i plan pomiaru (cookies + GA4); firma/operator jeszcze nieustalone; mały zespół; łatwiejsze wdrożenie bez konta u vendora CMP.
- **Consequences:** Specyfikacja w `docs/privacy policy and terms of service/cookies-ga4-wdrozenie.md`. PP i Regulamin opisują kategorie cookies, GA4 po zgodzie oraz wiadomości usługowe. Nie włączać produkcyjnego GA4 bez CMP.

<!-- Example:
### YYYY-MM-DD — Short decision title

- **Decision:** …
- **Context:** …
- **Consequences:** …
-->
