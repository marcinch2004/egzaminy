# Tablica zadań: homepage-plansza

Zadania zatwierdzonej wersji strony: `prototype/homepage-plansza/` ze wszystkimi podstronami. Utworzona 2026-12-13.

- **Podgląd:** `python3 tools/factory-dashboard/server.py` → http://127.0.0.1:8765/homepage-plansza
- **Numery** (`HP-1`, `HP-2`…) są stałe. Nowe zadanie dostaje następny wolny numer.
- **Priorytet:** P1 najpierw, P2 potem, P3 gdy będzie czas.
- **Format wpisu:** jak w `docs/product/backlog.md`, plus pola `Id`, `Priority` i `Source`.

## Zadania ze starej strony, których tu nie ma

| Zadanie w `docs/product/backlog.md` | Dlaczego |
|---|---|
| Do kogo mówi strona: nagłówek do rodzica, kroki do ucznia | Sekcji z krokami nie ma w wersji plansza, a strona mówi do rodzica |
| Pełny dostęp: do dnia egzaminu, a co z 7. klasą? | Decyzja o ofercie, nie o stronie; zostaje w ogólnym backlogu |
| Zadania zamknięte (literówki, linki 404, poprawki `/o-nas/` i `/zakres-materialu/`) | Plansza ma te same, już poprawione podstrony; wyjątek: zaślepka diagnozy (HP-4) |

## Entries

### 2026-12-07 — [Task] Strona plansza: etap 9 — defekty z piątej krytyki (bez zmian w tekstach)

- `Id:` HP-1
- `Priority:` P2
- `Status:` completed
- `Outcome:` 2026-12-13 — wszystkie 12 punktów wdrożone bez zmian w tekstach; sprawdzone przy 390, 700, 1100, 1440 i 1920 px, `node --test` bez błędów. Razem z podświetlaniem mapy zatrzymuje się też kropka na pętli powrotu.
- `Audience:` both
- `ProblemOrOpportunity:` Piąta krytyka impeccable strony `prototype/homepage-plansza/` (23/32) znalazła defekty układu, dostępności i zgodności z `DESIGN.md`, które da się poprawić bez zmian w tekstach.
- `DirectObservation:` Raport `.impeccable/critique/2026-12-07T21-43-40Z__prototype-homepage-plansza-index-html.md` (przegląd i detektor niezależnie). Pomiary: etykiety „PODPOWIEDŹ 1/2/3” 11 px Barlow wersalikami (`styles.css:602`); podpisy paska „800 zł”, „+200 zł = 25%” 13 px; odpowiedzi FAQ 75–80 znaków w linii, wyjaśnienie błędu 83; skrajne etykiety mapy przy 1920 px wystają 20–35 px poza tekst; nagłówek przy 1440 px: 74 px przed menu, 120 px za nim; logo na telefonie 36 px; podświetlanie mapy krąży bez końca (WCAG 2.2.2); na telefonie ilustracja wyniku stoi przed kartą (~250 px w dół).
- `NextAction:` Po akceptacji właściciela:
  - F7 — na telefonie kolejność: karta wyniku → ilustracja ~160 px → przycisk (właściciel zapytał, co lepsze dla użytkownika; rekomendacja: karta pierwsza, zgodnie z „treść przed dodatkiem”);
  - F5 — podświetlanie mapy: dwa cykle i stop; stop na stałe po pierwszej interakcji;
  - F6 — etykiety podpowiedzi: Barlow Condensed 600, 0.875rem;
  - F11 — tag demo wszędzie „Przykład — dane demonstracyjne” (jedna kropka → myślnik w `#rodzic-uczen`) — zrobione 2026-12-13;
  - F17 — podpisy paska ≥15 px, „+200 zł = 25%” Condensed, kobalt;
  - F19 — dok na telefonie chowa się przy karcie zadania;
  - F21 — mniej pustego granatu pod mapą (~170 px);
  - F24 — FAQ i wyjaśnienie ~65–70 znaków w linii;
  - F25 — skrajne etykiety mapy w krawędziach tekstu;
  - F26 — równe odstępy menu przy 1440 px;
  - F27 — logo 44 px na telefonie;
  - F22 — `DESIGN.md`: menu od 1440 px, hamburger poniżej, „Bezpłatnie” / „Pełny dostęp”, kolejność wyniku na telefonie; komentarz w `main.js` („below 1280px”); usunąć `drawTicks` w `initRing`.
  Po zmianach: zrzuty 390/1100/1440/1920, bump wersji, commit.
- `Effort:` M
- `Confidence:` high
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `NoExperimentBecause:` poprawki zgodności z systemem i WCAG, zmierzone w przeglądarce; nie wymagają testu
- `LabelsUsed:` DirectObservation | VerifiedFact
- Decyzje właściciela z tej krytyki: zadanie demo (F1) zostaje bez zmian — po złej odpowiedzi od razu pokazuje poprawną.

### 2026-12-07 — [Ticket] Strona plansza: teksty i decyzje z piątej krytyki

- `Id:` HP-2
- `Priority:` P2
- `Status:` completed
- `Outcome:` 2026-12-13 — K15–K23 zaakceptowane i na stronie. Sprawy do sprawdzenia w aplikacji: `specs/2026-12-13-integracja-z-aplikacja.md`. Punkty F10, F16 i F18 (nie teksty) przeniesione do HP-19.
- `Audience:` parent
- `ProblemOrOpportunity:` Teksty na stronie `prototype/homepage-plansza/` mieszają nazwy i nie odpowiadają na kilka pytań rodzica; jeden brak to decyzja produktowa.
- `DirectObservation:` Raport `.impeccable/critique/2026-12-07T21-43-40Z__prototype-homepage-plansza-index-html.md`: F2 „Mapę tematów” w sekcji wyniku myli się z mapą umiejętności; F3 kolumna ucznia opisuje codzienne sesje z pełnego dostępu bez notki „wkrótce”; F4 przy pierwszym przycisku nie widać, że diagnozę rozwiązuje dziecko; F9 menu i stopka mają różne listy sekcji i etykiety; F12 „sesja nauki” vs „sesja próbna”, „sprawdziany” bez wyjaśnienia; F15 „Wynik” w menu niejasne; F20 FAQ „Kiedy ruszy pełny dostęp?” nie odpowiada „kiedy”; F8 rodzic przekonany do pełnego dostępu nie ma następnego kroku.
- `NextAction:` Właściciel ocenia propozycje K15–K23 w `docs/design/homepage-copy-proposals.md` (runda 2026-12-13; F3 już rozwiązane). K23: wybrany wariant B, newsletter (HP-18). Potem wprowadzić przyjęte na stronę i do `homepage-content.md`. Do rozważenia przy tej samej rundzie: F10 aktywna sekcja w menu, F16 legenda schematu przy 1440–1919 px, F18 mapa z klawiatury, F23 kolumna ucznia.
- `Effort:` S
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `RecommendationState:` explore
- `NoExperimentBecause:` zmiany spójności tekstów; F8 może wymagać testu po decyzji
- `LabelsUsed:` DirectObservation | Opinion | OpenQuestion

### 2026-12-13 — [Ticket] FAQ i polityka prywatności mówią co innego o wyniku bez konta

- `Id:` HP-3
- `Priority:` P1
- `Status:` completed
- `Outcome:` 2026-12-13 — mylił się FAQ. Kod bety: wynik bez konta jest na serwerze i jest usuwany po 14 dniach. Właściciel wybrał dopasowanie tekstów do aplikacji; poprawione FAQ i polityka (plansza, illustrated, dokumenty źródłowe). Do potwierdzenia przed publikacją: od kiedy liczy się 14 dni, kopie zapasowe, dostawca serwera.
- `Audience:` parent
- `ProblemOrOpportunity:` Rodzic czyta w FAQ, że wynik bez konta nie opuszcza przeglądarki, a polityka prywatności dopuszcza zapis na serwerze. Jedna z tych informacji jest nieprawdziwa.
- `DirectObservation:` FAQ (`index.html:450`, ten sam tekst w `docs/design/homepage-content.md:206`): „Bez konta wynik zostaje tylko w przeglądarce i znika po jej zamknięciu”. Polityka §5: dane „mogą być przechowywane zarówno w przeglądarce użytkownika […], jak i w bazie danych na serwerze”, okres do uzupełnienia; lista wymienia też `egzaminy.pendingGuestClaim` w localStorage. Właściciel 2026-12-06: dane diagnozy bez konta żyją tylko w sesji przeglądarki.
- `NextAction:` Sprawdzić w aplikacji, co zapisuje serwer i localStorage. Potem poprawić dokument, który się myli (propozycja tekstu do akceptacji).
- `Effort:` S
- `Confidence:` high
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `NoExperimentBecause:` zgodność informacji o danych; nie wymaga testu
- `Source:` przegląd 2026-12-13
- `LabelsUsed:` DirectObservation | OpenQuestion

### 2026-12-13 — [Ticket] `/diagnoza/`: zaślepka zamiast ekranu startowego

- `Id:` HP-4
- `Priority:` P3
- `Status:` deferred
- `Audience:` parent
- `ProblemOrOpportunity:` Każdy przycisk diagnozy prowadzi do strony „Tu będzie działająca diagnoza”, z językiem wewnętrznym („Stub na czas prototypu”, „po scaleniu designu z aplikacją”).
- `DirectObservation:` `diagnoza/index.html`. Gotowa nowsza treść jest w `prototype/homepage-conversion/diagnoza/` („Diagnozę rozwiązuje dziecko. Wynik zobaczycie od razu”); lista tekstów w `prototype/homepage-conversion/README.md`, jeszcze niezaakceptowana.
- `NextAction:` Lista integracji: `specs/2026-12-13-integracja-z-aplikacja.md`. Odłożone do integracji designu z właściwą aplikacją (decyzja właściciela 2026-12-13); zaślepka zostaje do tego czasu. Przy integracji: po akceptacji tekstów przenieść treść do `homepage-plansza/diagnoza/` w stylu planszy. Zdanie o wyniku w przeglądarce uzgodnić z HP-3.
- `Effort:` M
- `Confidence:` high
- `OwnerDecisionNeeded:` no
- `RecommendationState:` defer
- `NoExperimentBecause:` usuwa ślepy zaułek; prawdziwa diagnoza przyjdzie z aplikacji
- `Source:` stary backlog: 2026-11-29 „CTA destinations 404 in prototype” (zamknięty zaślepką)
- `LabelsUsed:` DirectObservation

### 2026-12-13 — [Task] Stopki podstron: „Free i Premium” i niezdany test

- `Id:` HP-5
- `Priority:` P2
- `Status:` completed
- `Outcome:` 2026-12-13 — etykieta „Bezpłatnie i pełny dostęp” w `site-footer.mjs` i stopkach podstron; `node --test`: 28 z 28.
- `Audience:` parent
- `ProblemOrOpportunity:` Podstrony używają starych nazw wersji, choć właściciel wybrał „Bezpłatnie” i „Pełny dostęp” (2026-12-07).
- `DirectObservation:` Stopki pięciu podstron: „Free i Premium”. Strona główna ma „Bezpłatnie i pełny dostęp”, ale generator `site-footer.mjs` ma starą nazwę, więc `node --test` daje 27 z 28 (footer is up to date).
- `NextAction:` Zmienić etykietę `#free-premium` w `site-footer.mjs`, uruchomić `node site-footer.mjs`, potem `node --test`.
- `Effort:` S
- `Confidence:` high
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `NoExperimentBecause:` wdrożenie podjętej decyzji
- `Source:` przegląd 2026-12-13; decyzja 2026-12-07 w `docs/product/decisions.md`
- `LabelsUsed:` DirectObservation | VerifiedFact

### 2026-12-13 — [Ticket] Podstrony w układzie i z komponentami planszy

- `Id:` HP-6
- `Priority:` P2
- `Status:` deferred
- `Audience:` parent
- `ProblemOrOpportunity:` Po przejściu ze strony głównej na podstronę zmienia się układ i wygląd przycisków, więc serwis wygląda jak dwa różne.
- `DirectObservation:` `/diagnoza/` ma stary układ z kolumną indeksu; strony prawne mają ją na stałe (decyzja 2026-12-13); strona główna, `/zakres-materialu/` i `/o-nas/` mają układ 4/8. Kolory i kroje już się zgadzają. Zrobione 2026-12-13: przyciski i strzałki mają na wszystkich podstronach kształt ze strony głównej (narożnik 3 px, strzałka zamiast kropki), reguły są wspólne w `styles.css`. Zrobione 2026-12-13: `/zakres-materialu/` przebudowane na układ strony głównej (etykieta danych demonstracyjnych 3 px); header, stopka i stopnie nagłówków wspólne dla wszystkich podstron. Zrobione 2026-12-13: `/o-nas/` przebudowane na ten sam układ z kobaltowym zamknięciem; zasady układu są w `DESIGN.md` → Layout, pilnuje ich `layout.test.mjs`.
- `NextAction:` Został tylko układ `/diagnoza/`: zrobić razem z HP-4. Stron prawnych nie przebudowujemy.
- `Effort:` S
- `Confidence:` high
- `OwnerDecisionNeeded:` no
- `RecommendationState:` defer
- `NoExperimentBecause:` zgodność z `DESIGN.md`
- `Source:` README wersji plansza („Podstrony mają nowe kolory i fonty, ale stary układ”); przegląd 2026-12-13
- `LabelsUsed:` DirectObservation

### 2026-12-13 — [Task] Podstrony na telefonie: brak menu i stałego przycisku diagnozy

- `Id:` HP-7
- `Priority:` P2
- `Status:` completed
- `Outcome:` 2026-12-13 — menu na pięciu podstronach poniżej 1100 px (te same linki co w nagłówku na komputerze), nagłówek zostaje na ekranie; pasek z przyciskiem diagnozy poniżej 700 px na `/o-nas/` i `/zakres-materialu/`. Wspólny kod ze stroną główną: `site-nav.js`, `styles.css`; test zgodności linków `site-nav.test.mjs`. Strona główna bez zmian w wyglądzie.
- `Audience:` parent
- `ProblemOrOpportunity:` Na stronie głównej problem rozwiązują hamburger i pasek z przyciskiem. Na podstronach rodzic na telefonie widzi w nagłówku tylko logo.
- `DirectObservation:` Przy 390 px nagłówek pięciu podstron ma tylko logo. `/o-nas/`: przycisk diagnozy dopiero na ok. 2900 i 5000 px. `/zakres-materialu/`: na ok. 660, a potem 6800 px.
- `NextAction:` Przenieść hamburger ze strony głównej na podstrony, a pasek z przyciskiem na `/o-nas/` i `/zakres-materialu/`.
- `Effort:` M
- `Confidence:` high
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `NoExperimentBecause:` ten sam wzorzec działa już na stronie głównej; skuteczność sprawdzi HP-14
- `Source:` stary backlog: 2026-11-29 „Telefon: brak menu i przycisku diagnozy w nagłówku”
- `LabelsUsed:` DirectObservation

### 2026-12-13 — [Ticket] `/zakres-materialu/`: jedna nazwa materiału i spójny przykład

- `Id:` HP-8
- `Priority:` P2
- `Status:` completed
- `Outcome:` 2026-12-13 — K24–K30 zaakceptowane i na stronie (`docs/design/homepage-copy-proposals.md`). Poprawiony błąd: spis pomijał dział XIV, który jest na egzaminie (Dz.U. 2024 poz. 996).
- `Audience:` parent
- `ProblemOrOpportunity:` Ten sam materiał ma kilka nazw, a przykład sesji wraca do ułamków, których przykładowa diagnoza nie pokazała.
- `DirectObservation:` Podstrona ma tę samą treść co w `homepage-illustrated`, więc otwarte punkty zostają: nazwy w przykładzie, brak Ułamków w przykładzie, lead 02 bez klas IV–VI, wiersz XII–XIII „Dane, statystyka, elementy losowości” pomija kombinatorykę (`index.html:91`).
- `NextAction:` Zgodność nazw tematów z danymi aplikacji: `specs/2026-12-13-integracja-z-aplikacja.md`.
- `Effort:` M
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `RecommendationState:` explore
- `NoExperimentBecause:` spójność i poprawność faktów
- `Source:` stary backlog: 2026-12-06 „jedna nazwa materiału i spójny przykład” (tam sprawdzone źródła)
- `LabelsUsed:` DirectObservation | ResearchFinding | OpenQuestion

### 2026-12-13 — [Ticket] `/zakres-materialu/`: bliżej do odpowiedzi „co, gdy utknie w procentach?”

- `Id:` HP-9
- `Summary:` Przycisk diagnozy na podstronie z zakresem jest już zawsze pod ręką; została tylko niejasna nazwa „Warstwy” w menu.
- `Priority:` P3
- `Status:` completed
- `Outcome:` 2026-12-13 — menu: „Warstwy” → „Klasy IV–VIII” (właściciel zaakceptował).
- `Outcome:` 2026-12-13 — bez nowego przycisku i bez zmiany kolejności sekcji (decyzja UX przekazana agentowi): na telefonie przycisk diagnozy jest stale pod ręką w dolnym pasku (HP-7), na komputerze w nagłówku. Kolejność sekcji sprawdzić w Rundzie 1.
- `Audience:` parent
- `ProblemOrOpportunity:` Najmocniejsza odpowiedź dla rodzica leży za spisami, a na telefonie między przyciskami diagnozy jest ok. 6000 px.
- `DirectObservation:` Z dawnego zadania zostały dwa punkty: kolejność sekcji albo przycisk pod sekcją 04. Reszta (stopka, link powrotny, nazwa przycisku) jest zrobiona.
- `Effort:` S
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `RecommendationState:` explore
- `LinkedExperiment:` `docs/product/experiments.md` — 2026-12-05 — Runda 1 z rodzicami: strony zaufania + CTA na telefonie
- `Source:` stary backlog: 2026-12-06 „ścieżka rodzica i spójność z resztą serwisu”
- `LabelsUsed:` DirectObservation | Hypothesis

### 2026-12-13 — [Ticket] Zatwierdzenie tekstów `/zakres-materialu/`

- `Id:` HP-10
- `Priority:` P2
- `Status:` completed
- `Outcome:` 2026-12-13 — K31–K38 na stronie; `docs/design/zakres-materialu-content.md` zatwierdzony przez właściciela.
- `Audience:` parent
- `ProblemOrOpportunity:` Teksty podstrony mają nadal status roboczy, więc nie można jej uznać za gotową.
- `DirectObservation:` `docs/design/zakres-materialu-content.md` jest szkicem; poprawki z krytyki 2026-12-06 są na stronie.
- `NextAction:` Brak.
- `Effort:` S
- `Confidence:` high
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `LinkedExperiment:` `docs/product/experiments.md` — 2026-12-05 — Runda 1 z rodzicami: strony zaufania + CTA na telefonie
- `Source:` stary backlog: 2026-11-29 „Podstrona `/zakres-materialu/` z przykładem nauki (wariant D)”
- `LabelsUsed:` DirectObservation

### 2026-12-13 — [Ticket] `/o-nas/`: mapa metody pokazuje abstrakcję zamiast opisanej historii

- `Id:` HP-11
- `Priority:` P2
- `Status:` completed
- `Outcome:` 2026-12-13 — mapa Ułamki → Procenty → Równania z przerywanym powrotem, w ramie i znakach schematu ze strony głównej; legenda w HTML, jeden przebieg punktu (7 s).
- `Audience:` parent
- `ProblemOrOpportunity:` Tekst opowiada o procentach i ułamkach, a mapa pokazuje „Baza / Powiązanie / Trudniejsze”.
- `DirectObservation:` Mapa jest taka sama jak w `homepage-illustrated` i animuje się w pętli. Plik `o-nas/method-map-loop.svg` ma też krój Schibsted Grotesk (kolory poprawione 2026-12-13).
- `NextAction:` brak
- `Effort:` M
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `NoExperimentBecause:` zgodność z treścią sekcji; czytelność sprawdzi HP-14
- `Source:` stary backlog: 2026-12-06 „mapa metody pokazuje abstrakcję zamiast opisanej historii” (pełna propozycja)
- `LabelsUsed:` DirectObservation | Hypothesis

### 2026-12-13 — [Ticket] Wynik bez konta: jak rodzic może go zachować

- `Id:` HP-12
- `Summary:` Czy rodzic, który po diagnozie nie zakłada konta, potrzebuje dodatkowego sposobu na zachowanie wyniku, np. wysłania go e-mailem.
- `Priority:` P2
- `Status:` completed
- `Outcome:` 2026-12-13 — wariant B (właściciel): notka o 14 dniach pod wynikiem na stronie głównej; ten sam komunikat na ekranie wyniku w aplikacji wpisany do speca integracji. Bez wysyłki e-mailem i dłuższego przechowywania.
- `Audience:` parent
- `ProblemOrOpportunity:` Rodzic, który nie założy konta od razu, traci wynik i musi zaczynać od nowa.
- `DirectObservation:` Strona mówi o utracie wyniku dopiero w FAQ. Decyzja dotyczy aplikacji, ale zmienia FAQ i ekran `/diagnoza/`.
- `Update:` 2026-12-13 — założenie o utracie wyniku po zamknięciu przeglądarki było błędne: aplikacja trzyma go na serwerze 14 dni, a w kodzie bety jest też wysyłka wyniku e-mailem. Sprawdzić, czy zadanie jest jeszcze potrzebne.
- `Effort:` M
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `RecommendationState:` explore
- `NoExperimentBecause:` decyzja zakresu aplikacji; efekt mierzyć po wdrożeniu
- `Source:` stary backlog: 2026-12-06 „Wynik diagnozy bez konta znika po zamknięciu przeglądarki” (pełny opis opcji)
- `LabelsUsed:` DirectObservation | Hypothesis

### 2026-12-13 — [Ticket] GitHub Pages publikuje starą stronę

- `Id:` HP-13
- `Priority:` P2
- `Status:` completed
- `Outcome:` 2026-12-13 — workflow publikuje `prototype/homepage-plansza`; reguła wersji w `AGENTS.md` wskazuje ten sam katalog.
- `Audience:` parent
- `ProblemOrOpportunity:` Zatwierdzona wersja to plansza, a pod publicznym adresem prototypu jest `homepage-illustrated`. Test z rodzicami sprawdziłby nie tę stronę.
- `DirectObservation:` `.github/workflows/` wysyła `prototype/homepage-illustrated`. Reguła podbijania wersji w `AGENTS.md` też wskazuje stary katalog.
- `NextAction:` Po decyzji zmienić ścieżkę w workflow i regułę wersji w `AGENTS.md`. Najpierw HP-3 (HP-5 gotowe, HP-4 odłożone do integracji z aplikacją). Adres zmieni się po wypchnięciu `main`.
- `Effort:` S
- `Confidence:` high
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `NoExperimentBecause:` decyzja o publikacji
- `Source:` przegląd 2026-12-13
- `LabelsUsed:` VerifiedFact

### 2026-12-13 — [Ticket] Runda 1 z rodzicami na wersji plansza

- `Id:` HP-14
- `Priority:` P2
- `Status:` planned
- `Audience:` parent
- `ProblemOrOpportunity:` Zaplanowany test opisuje starą stronę. Kilka pytań ze starego backlogu można rozstrzygnąć tylko z rodzicami.
- `DirectObservation:` Mapa: ma legendę i zdanie o powrocie do ułamków, ale nie wiadomo, czy rodzic to zrozumie. Telefon: zadanie zaczyna się na ok. 1780 px (na starej stronie ok. 900), choć link „Najpierw rozwiąż przykładowe zadanie” jest w pierwszym ekranie.
- `NextAction:` Plan Rundy 1 jest zaktualizowany (2026-12-13). Zostało: wypchnąć `main`, żeby publiczny adres pokazywał aktualną wersję, zaprosić 3–5 rodziców i przeprowadzić rozmowy. W rozmowach sprawdzić też (scalone ze starego backlogu): czy mapa jest zrozumiała bez klikania i czy rodzic na telefonie trafia do przykładowego zadania.
- `Effort:` S
- `Confidence:` medium
- `OwnerDecisionNeeded:` no — rekrutacja i kryterium sukcesu ustalone 2026-12-13; progi liczbowe w planie to propozycja
- `RecommendationState:` experiment
- `LinkedExperiment:` `docs/product/experiments.md` — 2026-12-05 — Runda 1 z rodzicami: strony zaufania + CTA na telefonie
- `Source:` stary backlog: 2026-11-29 „Czy rodzic rozumie mapę umiejętności bez klikania” i „Telefon: przykładowe zadanie ma być widoczne bez długiego przewijania”
- `LabelsUsed:` DirectObservation | Hypothesis

### 2026-12-13 — [Task] Lista przed publikacją

- `Id:` HP-15
- `Priority:` P3
- `Status:` proposed
- `Audience:` parent
- `ProblemOrOpportunity:` Prototyp ma świadome zaślepki i uproszczenia, które trzeba usunąć przed startem.
- `DirectObservation:` `LAUNCH-CHECKLIST.md`: zdjęcie twórców i podpis „placeholder”, imiona i role, e-mail kontaktowy, prawdziwa diagnoza, numer wersji przy logo. „Ogranicz ruch” jest wyłączone w `main.js:64` i `zakres-materialu/index.html:386, 400`. Wszystkie strony mają `noindex`. Fonty są już lokalne.
- `NextAction:` Zaktualizować listę dla wersji plansza (fonty odhaczyć, dodać `noindex`) i przejść ją tuż przed publikacją. Zaślepki nie są błędami w przeglądach (decyzja 2026-12-06).
- `Effort:` M
- `Confidence:` high
- `OwnerDecisionNeeded:` no
- `RecommendationState:` explore
- `NoExperimentBecause:` lista kontrolna
- `Source:` `LAUNCH-CHECKLIST.md` ze starej strony
- `LabelsUsed:` DirectObservation | VerifiedFact

### 2026-12-13 — [Task] Dokumenty wskazują starą stronę i stare nazwy

- `Id:` HP-16
- `Priority:` P3
- `Status:` prioritized
- `Audience:` parent
- `ProblemOrOpportunity:` Kolejne prace mogą ruszyć od niewłaściwej strony albo tekstów.
- `DirectObservation:` `AGENTS.md`, `PRODUCT.md` i główne instrukcje wskazują już planszę (2026-12-13); część szablonów i skilli nadal podaje `homepage-illustrated`. `docs/design/homepage-content.md` i `docs/product/product-context.md` mówią Free/Premium; README planszy ma status „propozycja do oceny właściciela”.
- `NextAction:` Nazwy ujednolicone 2026-12-13 (regulamin, `homepage-content.md`, `product-context.md`, `PRODUCT.md`, `DESIGN.md`). Zostało: README planszy, szablony i skille wskazujące starą stronę, pełne uzgodnienie `homepage-content.md` z tekstami strony plansza.
- `Effort:` M
- `Confidence:` high
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `NoExperimentBecause:` porządek w dokumentach
- `Source:` decyzja 2026-12-07 w `docs/product/decisions.md`; przegląd 2026-12-13
- `LabelsUsed:` VerifiedFact

### 2026-12-13 — [Task] Starsze style stron spoza design systemu

- `Id:` HP-17
- `Priority:` P2
- `Status:` completed
- `Outcome:` 2026-12-13 — wdrożone: lista wierszy, warstwy, tematy, pasek nagłówka, drobne dopiski i schemat są wspólne w `styles.css`; poprawki komponentów przeniesione z `home.css`.
- `Audience:` parent
- `ProblemOrOpportunity:` Część wyglądu jest zapisana tylko dla jednej strony, więc podobne elementy mogą się znowu rozjechać.
- `DirectObservation:` Białe boksy są już wspólne (`.sheet`), a cień rozwijanego menu usunięty (2026-12-13). `/o-nas/` nie ma już własnych stylów poza kadrem zdjęcia i rozmiarem mapy. Zostają: warstwy, spis działów i mapa działów w `zakres-materialu/styles.css` (`.zm-*`); nadpisania wspólnych komponentów w `home.css`.
- `NextAction:` brak
- `Effort:` M
- `Confidence:` high
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `NoExperimentBecause:` zgodność z `DESIGN.md`
- `Source:` uwaga właściciela 2026-12-13; „The System First Rule” w `DESIGN.md`
- `LabelsUsed:` DirectObservation

### 2026-12-13 — [Ticket] Newsletter o starcie pełnego dostępu: zapis, zgoda i polityka prywatności

- `Id:` HP-18
- `Priority:` P2
- `Status:` deferred
- `Audience:` parent
- `ProblemOrOpportunity:` Strona ma zapraszać rodzica do newslettera, a polityka prywatności mówi, że na starcie nie ma komunikacji marketingowej.
- `DirectObservation:` Polityka §3: marketing „nie jest stosowany w wersji startowej Serwisu. Gdyby został uruchomiony, będzie wymagał odrębnej zgody”. Nie sprawdzono, czy aplikacja ma zapis do newslettera.
- `NextAction:` Odłożone do integracji designu z aplikacją (decyzja właściciela 2026-12-13). Do tego czasu teksty na stronie i polityka zostają bez zmian, a sprzeczność między nimi jest znana. Wtedy najpierw potwierdzić, czy newsletter powstaje. Jeśli nie: usunąć go z notki pod „Pełny dostęp” i z FAQ, polityka zostaje. Jeśli tak: dobrowolny zapis osobny od zakładania konta, wypisanie się z każdej wiadomości. Przed publikacją zmienić politykę prywatności (cel, podstawa, dostawca wysyłki, czas przechowywania) przez `/legal-document-review`. Lista integracji: `specs/2026-12-13-integracja-z-aplikacja.md`.
- `Effort:` M
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `NoExperimentBecause:` wdrożenie decyzji właściciela z 2026-12-13
- `Source:` HP-2, propozycja K23
- `LabelsUsed:` DirectObservation | OpenQuestion

### 2026-12-13 — [Task] Menu, schemat i mapa: trzy drobne punkty z piątej krytyki

- `Id:` HP-19
- `Priority:` P3
- `Status:` completed
- `Outcome:` 2026-12-13 — F10: menu zaznacza bieżącą sekcję. F16: legenda schematu ma jedną kolumnę na każdej szerokości, od 1280 px po dwie linie na punkt. F18 (mapa) przeniesiony do HP-21 jako ważny.
- `Audience:` parent
- `ProblemOrOpportunity:` Trzy punkty, które nie dotyczą tekstów, zostały po HP-2.
- `DirectObservation:` Piąta krytyka (2026-12-07): F10 menu nie pokazuje bieżącej sekcji; F16 legenda schematu przy 1440–1919 px ma punkt 3 w 4 krótkich liniach; F18 mapa ma 9 przystanków klawisza Tab.
- `NextAction:` brak
- `Effort:` S
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `RecommendationState:` explore
- `NoExperimentBecause:` dostępność i nawigacja, bez zmiany treści
- `Source:` HP-2
- `LabelsUsed:` DirectObservation

### 2026-12-13 — [Ticket] Ważne: poprawić mapę umiejętności na stronie głównej

- `Id:` HP-21
- `Summary:` Mapa umiejętności wymaga poprawy przed publikacją; na pewno trzeba ułatwić poruszanie się po niej klawiaturą.
- `Priority:` P1
- `Status:` deferred
- `Audience:` parent
- `ProblemOrOpportunity:` Osoba korzystająca z klawiatury musi nacisnąć Tab 9 razy, żeby przejść przez mapę do dalszej części strony.
- `DirectObservation:` Sprawdzone 2026-12-13 przy 1280–1920 px: 9 tematów, każdy jest osobnym przystankiem klawisza Tab (`main.js`, `.sm-node`). Punkt F18 z piątej krytyki.
- `NextAction:` Wrócić do mapy na sygnał właściciela, najpóźniej przed publikacją. Minimum: jeden przystanek Tab, strzałki między tematami, widoczny focus i nazwa tematu dla czytnika ekranu. Uwzględnić wnioski z HP-20 i odpowiedzi rodziców na pytanie o powrót do ułamków (HP-14).
- `Effort:` M
- `Confidence:` medium
- `OwnerDecisionNeeded:` no — właściciel odłożył poprawę i oznaczył ją jako ważną 2026-12-13
- `RecommendationState:` prioritize
- `NoExperimentBecause:` dostępność; zrozumiałość mapy sprawdza HP-14
- `Source:` HP-19 (F18); decyzja właściciela 2026-12-13
- `LabelsUsed:` DirectObservation

### 2026-12-13 — [Ticket] Przegląd impeccable: telefon, mapa i komunikacja do rodzica

- `Id:` HP-20
- `Summary:` Jeden przegląd nowej strony: menu na telefonie, zrozumiałość mapy umiejętności i ścieżka rodzica po ostatnich zmianach.
- `Priority:` P2
- `Status:` proposed
- `Audience:` parent
- `ProblemOrOpportunity:` Właściciel oznaczył w starym backlogu trzy rzeczy jako ważne do sprawdzenia; wpisy zamknięto lub scalono, więc sprawdzenie trzeba zachować.
- `NextAction:` Uruchomić `/impeccable critique` dla `prototype/homepage-plansza/` i podstron: menu i przycisk na telefonie, mapa umiejętności, komunikacja i ścieżka rodzica.
- `Effort:` S
- `Confidence:` medium
- `OwnerDecisionNeeded:` no
- `RecommendationState:` prioritize
- `NoExperimentBecause:` przegląd ekspercki; rozmowy z rodzicami są w HP-14
- `Source:` notatki właściciela z 2026-12-13 w `docs/product/backlog.md`
- `LabelsUsed:` OpenQuestion

### 2026-12-14 — [Ticket] Polityka prywatności: trzy poprawki przed etapem 3.4

- `Id:` HP-22
- `Summary:` Poprawić 14 dni, GA4 z banerem zgód i zdanie o imieniu ucznia.
- `Priority:` P1
- `Status:` planned
- `Audience:` parent
- `ProblemOrOpportunity:` Polityka opisuje trzy rzeczy inaczej, niż działa aplikacja.
- `DirectObservation:` (1) §5 i §8 liczą 14 dni od ukończenia diagnozy, aplikacja od jej rozpoczęcia (ADR-018 §9). (2) §2, §3, §7, §8 i §10 opisują GA4 i baner zgód, których nie ma; GA4 wymienia też regulamin §4. (3) §2 mówi „Nie wymagamy imienia ucznia”, a formularz dodania dziecka wymaga imienia lub nazwy (`ChildrenPage.tsx`, 1–40 znaków) i klasy.
- `NextAction:` Poprawić `prototype/homepage-plansza/polityka-prywatnosci/` i `regulamin/` oraz ich źródła w `docs/privacy policy and terms of service/`, potem `/legal-document-review`.
- `Effort:` S
- `Confidence:` high
- `OwnerDecisionNeeded:` no — zgoda właściciela 2026-12-14
- `RecommendationState:` prioritize
- `NoExperimentBecause:` zgodność dokumentów prawnych z aplikacją, nie hipoteza
- `Source:` decyzja P6 z 2026-12-14, `specs/2026-12-14-migracja-designu.md` §8.4
- `LabelsUsed:` DirectObservation | VerifiedFact

### 2026-12-14 — [Ticket] Regulamin i polityka: uzupełnić opis tego, co robi aplikacja

- `Id:` HP-23
- `Summary:` Dopisać do dokumentów zasady, które aplikacja już ma.
- `Priority:` P1
- `Status:` planned
- `Audience:` parent
- `ProblemOrOpportunity:` Dokumenty mają luki w nawiasach albo pomijają rzeczy, które aplikacja robi z danymi.
- `DirectObservation:` Z podręcznika aplikacji (rozdz. 14, „stan dziś”) i kodu: link lub kod dla dziecka jest jednorazowy i ważny 15 minut, a rodzic może usunąć urządzenie (regulamin §7); usunięcie dziecka lub konta zleca się w aplikacji, z 30 dniami na wycofanie (regulamin §6 i §11); kopie zapasowe wygasają po 30 dniach (polityka §5). Polityka pomija klasę dziecka i e-mail rodzica podany przez gościa, usuwany po wysłaniu wyniku. W §10 brakuje ciasteczek sesji rodzica, ucznia i gościa. Regulamin §7 mówi o „bezpłatnej sesji próbnej”, a aplikacja ma okres próbny (P4).
- `NextAction:` Uzupełnić dokumenty. Właściciel podaje dane administratora, e-mail i dostawców. Sprawdzić na serwerze, czy stare kopie naprawdę są usuwane: robi to zadanie instalowane ręcznie. Potem `/legal-document-review`.
- `Effort:` M
- `Confidence:` high
- `OwnerDecisionNeeded:` yes — dane administratora, adres e-mail i dostawcy
- `RecommendationState:` prioritize
- `NoExperimentBecause:` zgodność dokumentów prawnych z aplikacją, nie hipoteza
- `Source:` decyzja P6 z 2026-12-14, `specs/2026-12-14-migracja-designu.md` §8.4
- `LabelsUsed:` DirectObservation | VerifiedFact | OpenQuestion

### 2026-12-14 — [Ticket] Regulamin i polityka: pytania do prawnika

- `Id:` HP-24
- `Summary:` Zebrać odpowiedzi prawnika, bez których nie można opublikować dokumentów.
- `Priority:` P1
- `Status:` planned
- `Audience:` parent
- `ProblemOrOpportunity:` Kilku zapisów nie da się ustalić na podstawie aplikacji.
- `DirectObservation:` Rodzice zaakceptowali `terms-v1` i `privacy-v1`, do których nie było tekstów. Podstawa prawna danych dziecka (polityka §3), art. 22 RODO (§6) i tryb rozwiązania umowy (regulamin §11) mają w dokumentach nawiasy do uzupełnienia.
- `NextAction:` Przekazać prawnikowi oba dokumenty po HP-22 i HP-23 z pytaniami: (1) czy dotychczasowi rodzice muszą zaakceptować je ponownie; (2) jaka jest podstawa prawna danych dziecka, także w diagnozie bez konta; (3) czy dobór zadań podlega art. 22 RODO; (4) jak i kiedy rozwiązuje się umowa; (5) czy okresy przechowywania są właściwe; (6) czy politykę rodzic ma akceptować, czy tylko się z nią zapoznać.
- `Effort:` M
- `Confidence:` high
- `OwnerDecisionNeeded:` yes — wybór prawnika i akceptacja odpowiedzi
- `RecommendationState:` prioritize
- `NoExperimentBecause:` zgodność dokumentów prawnych z aplikacją, nie hipoteza
- `Source:` decyzja P6 z 2026-12-14, `specs/2026-12-14-migracja-designu.md` §8.4
- `LabelsUsed:` DirectObservation | OpenQuestion

### 2026-12-14 — [Ticket] Aplikacja: rozbieżności z regulaminem i polityką

- `Id:` HP-25
- `Summary:` Dostosować aplikację tam, gdzie dokumenty mówią więcej, niż ona robi.
- `Priority:` P1
- `Status:` planned
- `Audience:` parent
- `ProblemOrOpportunity:` Rodzic akceptuje dokumenty, których nie może przeczytać, a część ich zapisów nie ma pokrycia w aplikacji.
- `DirectObservation:` (1) Przy rejestracji, dodawaniu dziecka i zapisie wyniku gościa nie ma linków do dokumentów. (2) Rejestracja wymaga akceptacji polityki, a regulamin §6 mówi o zapoznaniu się z nią. (3) Nie znaleziono mechanizmu ponownej akceptacji ani powiadamiania o zmianach, o których mówią polityka §12 i regulamin §13. (4) Według podręcznika aplikacji nic nie usuwa starych zdarzeń bezpieczeństwa, wygasłych sesji i nieaktywnych kont (karty `FAC-87` i `FAC-90` w repozytorium aplikacji).
- `NextAction:` W 3.4: strony, linki i nowe numery wersji (`IDENTITY_ACTIVE_TERMS_VERSION`, `IDENTITY_ACTIVE_PRIVACY_VERSION`; zmiana na produkcji za osobną zgodą). Punkty 2 i 3 po odpowiedzi prawnika (HP-24). Punkt 4 prowadzą karty aplikacji; nie zakładać nowych. Przed startem właściciel potwierdza, że osoba wskazana przy `FAC-89` nie robi tego równolegle.
- `Effort:` M
- `Confidence:` high
- `OwnerDecisionNeeded:` yes — potwierdzenie w sprawie `FAC-89`
- `RecommendationState:` prioritize
- `NoExperimentBecause:` zgodność dokumentów prawnych z aplikacją, nie hipoteza
- `Source:` decyzja P6 z 2026-12-14, `specs/2026-12-14-migracja-designu.md` §8.4
- `LabelsUsed:` DirectObservation | VerifiedFact
