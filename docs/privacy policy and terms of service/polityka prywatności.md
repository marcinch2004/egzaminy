# Polityka prywatności serwisu egzaminy.net

Wersja robocza 1.2 (2026-12-05) — do uzupełnienia i weryfikacji przed publikacją  
**Uwaga:** dokument nie stanowi porady prawnej. Przed publikacją wymagany jest przegląd przez człowieka (prawnika).

---

## Do uzupełnienia przed uruchomieniem pełnej wersji strony

Poniższe pozycje **blokują** publikację finalnej Polityki prywatności. Placeholdery `[…]` w tekście odpowiadają tej liście.

| # | Co uzupełnić | Status |
|---|---|---|
| 1 | Pełne dane **Administratora** (imię i nazwisko lub firma, adres, wymagane identyfikatory) | Do uzupełnienia — firma / forma działalności jeszcze nieustalone |
| 2 | Realny **adres e-mail** kontaktowy (RODO, żądania osób) zamiast `[adres kontaktowy]` | Do uzupełnienia |
| 3 | **Okres przechowywania** diagnozy bez konta (dane na serwerze) oraz zasady usuwania / anonimizacji | 14 dni (z kodu bety, 2026-12-13); do potwierdzenia z zespołem aplikacji: od kiedy liczony termin i okres kopii zapasowych |
| 4 | Okresy przechowywania: logi techniczne; dane po usunięciu konta (jeśli inne niż ogólna zasada) | Do uzupełnienia |
| 5 | Lista **dostawców** (hosting, baza, e-mail, auth, GA4) oraz umowy powierzenia; transfery poza EOG | Serwer w Polsce (właściciel, 2026-12-13); nazwy dostawców i transfery do uzupełnienia |
| 6 | **Data wejścia w życie** dokumentu | Do uzupełnienia |
| 7 | Wdrożenie **banera zgód cookies** + Consent Mode v2 **przed** włączeniem produkcyjnego GA4 | Patrz `cookies-ga4-wdrozenie.md` |
| 8 | Potwierdzenie z prawnikiem podstawy prawnej przetwarzania **danych ucznia** oraz ewentualnej DPIA | Do uzupełnienia |
| 9 | Publikacja dokumentu w stopce i w ścieżkach rejestracji / diagnozy | Stopka + `/polityka-prywatnosci/` — zrobione; rejestracja / diagnoza — do wdrożenia |

Powiązane: `research.md`, `regulamin serwisu.md`, `cookies-ga4-wdrozenie.md`.

---

## §1. Informacje ogólne

Niniejsza Polityka prywatności określa zasady przetwarzania danych osobowych osób korzystających z serwisu internetowego egzaminy.net („Serwis”), w tym rodziców, opiekunów prawnych oraz uczniów korzystających z funkcji edukacyjnych.

Administratorem danych osobowych jest [imię i nazwisko lub pełna nazwa podmiotu, adres, wymagane dane identyfikacyjne], dalej zwany „Administratorem”.

Z Administratorem można skontaktować się pod adresem e-mail: [adres kontaktowy].

Administrator przetwarza dane zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 („RODO”) oraz innymi mającymi zastosowanie przepisami, w tym przepisami dotyczącymi komunikacji elektronicznej w zakresie plików cookies i podobnych technologii.

## §2. Jakie dane przetwarzamy?

W zależności od sposobu korzystania z Serwisu możemy przetwarzać następujące kategorie danych:

1. **Dane rodzica lub opiekuna:** adres e-mail, informacje związane z kontem, dane uwierzytelniające w odpowiednio zabezpieczonej postaci oraz inne informacje dobrowolnie przekazane podczas korzystania z konta.
2. **Dane dotyczące nauki ucznia:** odpowiedzi na zadania, wyniki diagnoz, historia ćwiczeń, szacowany poziom opanowania umiejętności, postępy w nauce oraz informacje o aktywności w Serwisie. **Nie wymagamy imienia ucznia** do korzystania z funkcji edukacyjnych; przetwarzamy identyfikator powiązany z dostępem oraz wyniki. Brak imienia nie oznacza automatycznie anonimowości danych.
3. **Dane techniczne:** adres IP, identyfikatory sesji, informacje o przeglądarce i urządzeniu, logi związane z działaniem oraz bezpieczeństwem Serwisu.
4. **Dane korespondencyjne:** adres e-mail i informacje zawarte w wiadomościach kierowanych do Administratora.
5. **Dane analityczne (opcjonalne):** identyfikatory i zdarzenia zbierane przez Google Analytics 4 (GA4) oraz powiązane pliki cookies / podobne technologie — wyłącznie po uzyskaniu zgody na kategorię analityczną (zob. §10).

Nie wymagamy od ucznia podawania danych, które nie są niezbędne do korzystania z odpowiedniej funkcjonalności Serwisu.

## §3. Cele i podstawy przetwarzania danych

Dane mogą być przetwarzane w następujących celach:

1. **Utworzenie i obsługa konta rodzica oraz świadczenie usług edukacyjnych** — art. 6 ust. 1 lit. b RODO, w zakresie danych niezbędnych do wykonania umowy zawartej z rodzicem lub opiekunem. W zakres usługi wchodzi m.in. udostępnianie informacji o postępach ucznia w koncie oraz **wiadomości usługowe** związane z działaniem Serwisu (np. okresowy raport o aktywności i postępach dziecka). Wiadomości usługowe nie są marketingiem i nie wymagają osobnej zgody marketingowej.
2. **Obsługa danych ucznia i personalizacja nauki** — [podstawa prawna do ostatecznego ustalenia w odniesieniu do danych dziecka, jego udziału w usłudze oraz roli rodzica; do potwierdzenia z prawnikiem].
3. **Zapewnienie bezpieczeństwa Serwisu, przeciwdziałanie nadużyciom i diagnostyka techniczna** — art. 6 ust. 1 lit. f RODO — prawnie uzasadnionym interesem Administratora jest zapewnienie bezpieczeństwa i ciągłości działania Serwisu, wykrywanie nadużyć oraz usuwanie błędów technicznych.
4. **Obsługa korespondencji i zgłoszeń** — art. 6 ust. 1 lit. b RODO, gdy korespondencja dotyczy zawartej umowy (np. Konta Rodzica); w pozostałych przypadkach art. 6 ust. 1 lit. f RODO — prawnie uzasadnionym interesem Administratora jest udzielenie odpowiedzi na wiadomość.
5. **Realizacja obowiązków prawnych** — art. 6 ust. 1 lit. c RODO, jeżeli odpowiedni obowiązek znajduje zastosowanie.
6. **Analityka stron (GA4) wymagająca zgody** — art. 6 ust. 1 lit. a RODO oraz wymogi przepisów o komunikacji elektronicznej dotyczących zgody na storage/access w urządzeniu użytkownika. GA4 nie jest uruchamiane przed udzieleniem zgody na cookies analityczne.
7. **Dochodzenie lub obrona roszczeń** — art. 6 ust. 1 lit. f RODO — prawnie uzasadnionym interesem Administratora jest ustalenie, dochodzenie lub obrona roszczeń.

**Marketing (w tym marketingowe cookies i komunikacja reklamowa)** nie jest stosowany w wersji startowej Serwisu. Gdyby został uruchomiony, będzie wymagał odrębnej zgody (art. 6 ust. 1 lit. a RODO), o ile przepisy nie przewidują innej podstawy, oraz aktualizacji niniejszej Polityki.

Jeżeli podstawą przetwarzania jest zgoda, można ją wycofać w dowolnym momencie, bez wpływu na zgodność z prawem wcześniejszego przetwarzania.

**Czy podanie danych jest obowiązkowe?** Podanie adresu e-mail oraz ustalenie hasła jest warunkiem utworzenia Konta Rodzica (wymóg umowny); bez tych danych założenie konta nie jest możliwe. Diagnoza bez konta nie wymaga podawania imienia, nazwiska ani adresu e-mail. Podanie danych w korespondencji jest dobrowolne, ale niezbędne do udzielenia odpowiedzi. Podanie danych nie jest wymogiem ustawowym.

## §4. Dane dzieci i udział rodzica

Serwis służy wspieraniu nauki uczniów przygotowujących się do egzaminu ósmoklasisty.

Konto rodzica może utworzyć wyłącznie osoba pełnoletnia uprawniona do zarządzania dostępem dziecka.

Rodzic lub opiekun prawny uruchamia dostęp do funkcji nauki dla dziecka oraz zapoznaje się z informacjami dotyczącymi przetwarzania jego danych.

W sytuacjach, w których przetwarzanie danych dziecka w związku z usługą oferowaną bezpośrednio dziecku opiera się na zgodzie zgodnie z art. 8 RODO, zastosowanie mają przepisy dotyczące zgody osoby sprawującej władzę rodzicielską lub opiekę.

Administrator nie wykorzystuje danych o wynikach nauki dziecka do reklamy behawioralnej ani nie sprzedaje takich danych reklamodawcom.

Dane o postępach edukacyjnych dziecka są udostępniane powiązanemu z nim rodzicowi lub opiekunowi w ramach konta oraz w ramach wiadomości usługowych opisanych w §3, zgodnie z funkcjonalnościami Serwisu.

Administrator stosuje środki bezpieczeństwa odpowiednie do ryzyka przetwarzania danych osób niepełnoletnich.

## §5. Bezpłatna diagnoza

Serwis umożliwia przeprowadzenie bezpłatnej diagnozy matematycznej bez konieczności utworzenia konta.

W toku diagnozy analizowane są odpowiedzi udzielone na pytania w celu przedstawienia orientacyjnej oceny przygotowania i wskazania obszarów do dalszej nauki.

Wynik diagnozy nie jest oficjalnym wynikiem egzaminacyjnym ani gwarancją uzyskania określonego wyniku na egzaminie.

**Przechowywanie danych diagnozy niezwiązanej z kontem:** dane (w szczególności odpowiedzi, wynik oraz identyfikator sesji / techniczny) mogą być przechowywane **zarówno w przeglądarce użytkownika** (np. cookie lub localStorage konieczne do przebiegu diagnozy), **jak i w bazie danych na serwerze**. Brak podania imienia lub nazwiska nie oznacza, że dane są anonimowe w rozumieniu RODO, jeżeli możliwe jest powiązanie ich z identyfikatorem, sesją, urządzeniem lub adresem IP.

Okres przechowywania danych diagnozy bez konta na serwerze: **14 dni od ukończenia diagnozy**. Kopie zapasowe: **[okres — do uzupełnienia]**. Po upływie tego okresu dane są usuwane lub anonimizowane, o ile nie zostaną wcześniej powiązane z Kontem Rodzica albo nie istnieje inna ważna podstawa dalszego przechowywania.

W przypadku zdecydowania się na zachowanie wyniku w koncie rodzica dane mogą zostać powiązane z tym kontem zgodnie z zasadami opisanymi w niniejszej Polityce.

## §6. Automatyczna analiza postępów

Serwis wykorzystuje mechanizmy automatycznej analizy odpowiedzi i postępów w nauce w celu szacowania poziomu opanowania umiejętności oraz dopasowywania kolejnych zadań.

Analiza ma charakter pomocniczy i edukacyjny. Jej wyniki mogą ulegać zmianom w miarę rozwiązywania kolejnych zadań.

Wyniki prezentowane przez Serwis nie stanowią ocen szkolnych ani oficjalnych wyników egzaminu państwowego.

[Po sprawdzeniu działania algorytmu należy uzupełnić informację o ewentualnym zautomatyzowanym podejmowaniu decyzji, w tym profilowaniu, o którym mowa w art. 22 RODO — jeżeli ma zastosowanie.]

## §7. Odbiorcy danych

Dane mogą być przekazywane podmiotom świadczącym na rzecz Administratora usługi techniczne, hostingowe, utrzymania baz danych, obsługi poczty elektronicznej, analityki (GA4 — po zgodzie), bezpieczeństwa lub inne usługi niezbędne do działania Serwisu.

Podmioty działające jako procesorzy przetwarzają dane na podstawie odpowiednich umów powierzenia, gdy wymagają tego przepisy.

Dane diagnozy i Konta Rodzica są przechowywane na serwerze w Polsce.

Kategorie odbiorców i wykorzystywani dostawcy: **[uzupełnić po audycie technicznym — nazwy, role, lokalizacja]**.

Ewentualne przekazywanie danych poza Europejski Obszar Gospodarczy (w tym w związku z GA4 / Google) następuje wyłącznie przy zapewnieniu podstaw i zabezpieczeń wymaganych przez RODO. **[Wskazać rzeczywiste transfery, państwa i stosowane mechanizmy po ustaleniu konfiguracji.]**

## §8. Okres przechowywania danych

1. Dane konta rodzica oraz powiązane dane edukacyjne są przechowywane przez okres niezbędny do świadczenia usługi, a następnie przez odpowiedni okres wynikający z podstawy prawnej i celu przetwarzania.
2. Po usunięciu konta dane są usuwane lub anonimizowane, z wyjątkiem informacji, które Administrator ma obowiązek lub uzasadnioną podstawę zachować.
3. Dane dotyczące diagnozy bez konta (serwer): **14 dni od ukończenia diagnozy** (zob. §5).
4. Logi techniczne są przechowywane przez **[okres lub obiektywne kryterium — do uzupełnienia]**.
5. Dane korespondencyjne są przechowywane przez okres niezbędny do obsługi sprawy i ewentualnych roszczeń.
6. Dane przetwarzane wyłącznie na podstawie zgody (w tym analityka GA4) są przechowywane do jej wycofania lub ustania celu, chyba że istnieje inna ważna podstawa dalszego przechowywania.

## §9. Prawa osób, których dane dotyczą

W zakresie przewidzianym przez RODO przysługuje prawo do:

- dostępu do danych osobowych;
- sprostowania danych;
- usunięcia danych;
- ograniczenia przetwarzania;
- przenoszenia danych;
- sprzeciwu wobec przetwarzania;
- wycofania zgody, jeśli stanowi ona podstawę przetwarzania.

Żądania dotyczące danych można kierować na adres: [adres kontaktowy].

Osobie, której dane dotyczą, przysługuje również prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych.

Prawa dotyczące danych osoby małoletniej realizowane są z uwzględnieniem przepisów o przedstawicielstwie ustawowym i praw przysługujących samej osobie małoletniej.

## §10. Pliki cookies i podobne technologie

Serwis wykorzystuje pliki cookies i inne technologie przechowywania lub odczytu informacji na urządzeniu użytkownika (np. localStorage), w zakresie opisanym poniżej.

### Kategorie

| Kategoria | Czy wymagana zgoda | Przykłady w Serwisie |
|---|---|---|
| **Niezbędne** | Nie (zawsze aktywne) | Sesja, bezpieczeństwo, logowanie, zapamiętanie wyboru zgód, storage konieczny do przeprowadzenia lub odtworzenia diagnozy / powiązania z identyfikatorem sesji |
| **Analityczne** | Tak — przed uruchomieniem | Google Analytics 4 (GA4) i powiązane identyfikatory |
| **Marketing** | Tak — obecnie **niewykorzystywane** w v1 | Brak skryptów marketingowych w wersji startowej |

Technologie niezbędne mogą działać bez uprzedniej zgody, o ile są konieczne do świadczenia usługi żądanej przez użytkownika lub do innych wyjątków przewidzianych przepisami.

Technologie opcjonalne (analityczne) są uruchamiane **dopiero po** uzyskaniu zgody poprzez baner ustawień cookies. Skrypty GA4 nie ładują się przed zgodą. Przy korzystaniu z rozwiązań Google stosowany jest mechanizm Consent Mode (sygnały zgody), który **nie zastępuje** obowiązku uzyskania zgody.

### Zarządzanie zgodami

Użytkownik może zarządzać zgodami na opcjonalne technologie przez:

1. baner wyświetlany przy pierwszej wizycie (oraz gdy wymagana jest ponowna decyzja),
2. link **„Ustawienia cookies”** w stopce Serwisu — umożliwiający zmianę lub wycofanie zgody w dowolnym momencie.

Wycofanie zgody jest równie proste jak jej udzielenie.

### Dane zapisywane w urządzeniu

| Nazwa | Kategoria | Cel | Czas przechowywania |
|---|---|---|---|
| `egzaminy.pendingGuestClaim` (localStorage) | Niezbędne | Powiązanie wyniku diagnozy wykonanej bez konta z Kontem Rodzica (token i czas zapisu) | Do 14 dni |
| `egzaminy-theme` (localStorage) | Niezbędne — ustawienie wybrane przez użytkownika | Zapamiętanie wybranego motywu wyświetlania | **[do uzupełnienia; kwalifikacja do potwierdzenia]** |
| Zapamiętanie wyboru zgód | Niezbędne | Zapis decyzji z banera cookies | **[do uzupełnienia po wdrożeniu banera]** |
| Cookies GA4 | Analityczne | Statystyki korzystania z Serwisu — tylko po zgodzie | **[do uzupełnienia po wdrożeniu]** |

Szczegóły wdrożenia technicznego: dokument `cookies-ga4-wdrozenie.md` (wewnętrzny).

## §11. Bezpieczeństwo danych

Administrator stosuje odpowiednie środki techniczne i organizacyjne, mające na celu ochronę danych przed nieuprawnionym dostępem, utratą, zniszczeniem oraz niezgodnym z prawem wykorzystaniem.

Zakres zabezpieczeń jest dostosowywany do charakteru danych oraz ryzyka związanego z ich przetwarzaniem, w tym ryzyka związanego z danymi osób niepełnoletnich.

## §12. Zmiany Polityki prywatności

Polityka prywatności może być aktualizowana w związku ze zmianami funkcjonalności Serwisu, przepisów prawa lub sposobów przetwarzania danych.

Aktualna wersja dokumentu jest dostępna w Serwisie.

W przypadku istotnych zmian Administrator odpowiednio poinformuje osoby, których dane dotyczą, a jeśli będzie to wymagane, uzyska nową zgodę.

Data wejścia w życie: **[data — do uzupełnienia]**.
