# Propozycje zmian treści — strona główna

> **Status:** propozycje do akceptacji · 2026-12-06
> **Źródło:** krytyka `/impeccable critique` z 2026-12-06 (`.impeccable/critique/`), numery F w nawiasach.
> **Zasada:** zmiany treści są dozwolone, jeśli pomagają konwersji, marketingowi lub spójności przekazu — ale wchodzą dopiero po akceptacji właściciela (`docs/product/decisions.md`, 2026-12-06). Po akceptacji zmieniamy jednocześnie `homepage-content.md` i `prototype/homepage-illustrated/`.
> **Fakty** pochodzą z `docs/product/product-context.md` (numer sekcji przy propozycji). Nie dodajemy ceny Premium (§10, design-direction §12).

Akceptacja: wpisz przy numerze **tak**, **nie** albo własną wersję.

**Stan 2026-12-06:** K1–K10 zaakceptowane i wprowadzone (w `homepage-content.md` i na stronie). K4 w wersji „jedna sesja próbna”, K8 w wersji na dziś, K9 z modelem „do dnia egzaminu”. **K10 rozstrzygnięte odwrotnie niż propozycja:** właściciel wybrał nagłówki **bez kropki na końcu** — usunięto końcowe kropki z H1 i nagłówków 03, 04, 06; 05 i 08 bez zmian.

---

## K1. Most od zadania w hero do diagnozy (F1) — konwersja

- **Gdzie:** blok wyjaśnienia po sprawdzeniu odpowiedzi w zadaniu demo (mikrocopy spoza `homepage-content.md`).
- **Teraz:** blok kończy się przyciskiem „Spróbuj ponownie”.
- **Propozycja:** pod wyjaśnieniem dodać linię i link:
  > Tak działają zadania w egzaminy.net. Zacznij od sprawdzenia, co dziecko już umie.
  > **[Rozpocznij bezpłatną diagnozę →]**
- **Dlaczego:** zadanie to najmocniejszy moment strony; dziś zaangażowanie kończy się ślepą uliczką.

## K2. Jedna nazwa przycisku diagnozy (F21) — spójność, konwersja

- **Teraz:** „Rozpocznij bezpłatną diagnozę” (01, 08) · „Wypróbuj bezpłatną diagnozę” (02) · „Rozpocznij diagnozę za darmo” (05).
- **Propozycja:** wszędzie **„Rozpocznij bezpłatną diagnozę”**.
- **Dlaczego:** jedna akcja = jedna nazwa; rodzic rozpoznaje ten sam krok w każdym miejscu.

## K3. Jedna obietnica o wyniku (F6) — spójność

- **Teraz:** hero „Bez rejestracji · Około 15 minut · Wynik od razu”; finał „Bez konta. Bez płatności. Wynik po zakończeniu diagnozy.”
- **Propozycja:**
  - hero: bez zmian,
  - finał: **„Bez rejestracji · Bez opłat · Wynik od razu po diagnozie”**.
- **Dlaczego:** dwie różne obietnice o tym samym momencie. Fakt: „wynik jest dostępny od razu po ukończeniu” (§10).

## K4. Jedna nazwa darmowej sesji (F5) — spójność

- **Teraz:** „jedną sesję zadań” (02) · „jedna bezpłatna jednodniowa sesja nauki” (05) · „bezpłatnej sesji próbnej” (FAQ 3) · „jedną bezpłatną jednodniową sesję” (FAQ 5) · „sesji próbnej” (FAQ 6).
- **Propozycja (zaakceptowana):** wszędzie **„jedna bezpłatna sesja próbna”** (w aplikacji jedna sesja = jeden dzień, więc „jednodniowa” nic nie dodaje):
  - 02, krok 2: „Po założeniu konta rodzica dziecko może przejść jedną bezpłatną sesję próbną.”
  - 05, Free: „Jedna bezpłatna sesja próbna dla dziecka”
  - FAQ 3: „…udostępnić dziecku link do bezpłatnej sesji próbnej.” (bez zmian)
  - FAQ 5: „Tak. Po założeniu konta rodzica dziecko może przejść jedną bezpłatną sesję próbną i zobaczyć, jak działają zadania, podpowiedzi i wyjaśnienia.”
- **Dlaczego:** pięć nazw jednej rzeczy; „jednodniowa” brzmi niejasno przy krótkiej sesji.

## K5. Kto rozwiązuje diagnozę (F12, F15) — konwersja, zapobieganie błędom

- **FAQ 1, teraz:** „Tak. Możesz rozpocząć i ukończyć diagnozę bez zakładania konta oraz zobaczyć swój wynik.”
- **Propozycja:** „Tak. Dziecko może rozpocząć i ukończyć diagnozę bez zakładania konta, a wynik zobaczycie od razu.”
- **08, lead, teraz:** „…Pierwszy krok zajmie około kwadransa.”
- **Propozycja:** „Sprawdź orientacyjny poziom przygotowania Twojego dziecka do egzaminu ósmoklasisty z matematyki. Diagnozę rozwiązuje dziecko — zajmie mu to około kwadransa.”
- **Dlaczego:** „swój wynik” sugeruje, że test robi rodzic; rodzic klikający w pracy może zacząć diagnozę za dziecko. Fakt: „Uczeń wykonuje diagnozę” (§10).

## K6. Druga korzyść dla rodzica (F17) — marketing

- **04, „Masz wgląd w postępy”, teraz:** „Możesz sprawdzić, nad czym dziecko pracuje i co udało mu się poprawić.” (prawie to samo co punkt wyżej)
- **Propozycja:** „Widzisz, czy dziecko ćwiczy regularnie i jak zmienia się jego przygotowanie w czasie.”
- **Dlaczego:** jedyna sekcja wprost dla kupującego daje dziś jeden powód zamiast dwóch. Fakt: rodzic widzi, czy dziecko wykonało sesję, i zmiany przygotowania w czasie (§9).

## K7. Uczciwość wyniku — czytelny nagłówek (F13) — spójność

- **06, teraz:** „Gotowość to ocena przygotowania do egzaminu” (słowo „Gotowość” nie pada nigdzie indziej).
- **Propozycja:** **„Wynik pokazuje kierunek, nie prognozę”** (treść pod spodem bez zmian).

## K8. Dane dziecka — nowe pytanie w FAQ (F19) — zaufanie

- **Fakt (właściciel, 2026-12-06):** bez konta wynik diagnozy żyje tylko w sesji przeglądarki; po jej zamknięciu przepada.
- **Propozycja, wersja na dziś** (zgodna z obecnym działaniem aplikacji) — nowe pytanie po „Czy dziecko potrzebuje własnego adresu e-mail?”:
  > **Co dzieje się z wynikiem i danymi dziecka?**
  > Diagnoza nie wymaga konta ani adresu e-mail dziecka. Bez konta wynik zostaje tylko w przeglądarce i znika po jej zamknięciu. Żeby go zachować, załóż konto rodzica — dziecko dostanie wtedy od Ciebie link dostępu. Szczegóły opisujemy w [polityce prywatności](/polityka-prywatnosci/).
- **Wersja docelowa** (jeśli aplikacja doda wysyłkę wyniku e-mailem): drugie zdanie → „Bez konta wynik zostaje w przeglądarce — możesz też wysłać go na swój e-mail albo założyć konto rodzica, żeby go zachować.”
- **Zależność:** polityka prywatności (wersja robocza) musi opisać przechowywanie wyniku i ewentualny e-mail bez konta.

## K9. Premium bez ceny, ale z modelem płatności (F3) — konwersja

- **05, notka Premium, teraz:** „Przygotowujemy uruchomienie sprzedaży. Już teraz możesz bezpłatnie sprawdzić, jak działa egzaminy.net.”
- **Propozycja:** „Przygotowujemy uruchomienie sprzedaży. Planujemy jednorazową opłatę za dostęp do dnia egzaminu — bez subskrypcji i automatycznego odnawiania. Już teraz możesz bezpłatnie sprawdzić, jak działa egzaminy.net.”
- **FAQ 6:** dopisać to samo zdanie o jednorazowej opłacie.
- **Zależność:** brzmienie „do dnia egzaminu” zakłada model dostępu powiązany z rokiem egzaminu (propozycja w rozmowie 2026-12-06). Przy innym modelu zostaje sama część „jednorazowa opłata, bez subskrypcji”.
- **Dlaczego:** koszt to pierwsza obawa rodzica; „bez subskrypcji” odpowiada na nią bez podawania ceny. Fakt: „jednorazowy zakup dostępu, a nie subskrypcja” (§10).

## K10. Kropki w nagłówkach (F22) — spójność

- **05:** „Zacznij za darmo. O dalszej nauce zdecydujesz później**.**”
- **08:** „Zacznij od diagnozy. Resztę zaplanujemy krok po kroku**.**”
- **Dlaczego:** pozostałe nagłówki z dwóch zdań kończą się kropką.
- **Zastąpione 2026-12-13:** nagłówki nie kończą się kropką (`DESIGN.md` → Typography).

---

# Runda 2 — propozycje z 2026-12-06 (F14, F31)

**Stan:** K11–K13 zaakceptowane i wprowadzone 2026-12-06.

## K11. Hero: jedna forma zwracania się do rodzica (F14) — spójność

- **Teraz:** H1 „Sprawdź…” (ty), a zaraz pod nim lead „Zacznijcie… Potem możecie…” (wy).
- **Propozycja:** „Zacznij od bezpłatnej diagnozy, która pokaże orientacyjny poziom przygotowania dziecka do egzaminu ósmoklasisty z matematyki. Potem dziecko może wypróbować zadania dopasowane do swoich potrzeb, a Ty zobaczysz, jak działa nasza metoda nauki.”
- **Dlaczego:** decyzja z 2026-12-05 — strona mówi do rodzica. W jednym ekranie H1 i lead używają dziś różnych form; nowa wersja mówi też jasno, kto co robi.

## K12. Krok 1 „Jak to działa?” w liczbie pojedynczej (F14) — spójność

- **Teraz:** „1. Sprawdźcie, co dziecko już umie” · „…Zobaczycie orientacyjny poziom przygotowania i tematy, które warto powtórzyć.”
- **Propozycja:** „1. Sprawdź, co dziecko już umie” · „…Zobaczysz orientacyjny poziom przygotowania i tematy, które warto powtórzyć.”
- **Dlaczego:** krok 3 to „Ty widzisz postępy” (ty); krok 1 w liczbie mnogiej wybija z rytmu.
- **Bez zmian:** FAQ 1 „…a wynik zobaczycie od razu” — tu rodzic i dziecko naprawdę oglądają wynik razem.

## K13. Mniej pauz w zdaniach (F31) — czytelność

Pauzy w etykietach („FREE — 0 zł”, „Przykład — dane demonstracyjne”, legenda mapy, „Plan… — krok po kroku”) to element systemu typograficznego i zostają. Zmieniam tylko pauzy w środku zdań:

- **Premium (notka i FAQ 6):** „…dostęp do dnia egzaminu — bez subskrypcji…” → „…dostęp do dnia egzaminu, bez subskrypcji i automatycznego odnawiania.”
- **FAQ „Co dzieje się z wynikiem…”:** „…załóż konto rodzica — dziecko dostanie wtedy od Ciebie link dostępu.” → „…załóż konto rodzica. Dziecko dostanie wtedy od Ciebie link dostępu.”
- **Finał, lead:** „Diagnozę rozwiązuje dziecko — zajmie mu to około kwadransa.” → „Diagnozę rozwiązuje dziecko. Zajmie mu to około kwadransa.”
- **Bez zmian:** „Dlatego tworzymy egzaminy.net — narzędzie, które…” (wtrącenie, pauza jest tu naturalna) i dymek „Spróbuj — kliknij odpowiedź”.
- **Uwaga:** reguła detektora („em-dash overuse”) jest pisana pod angielski; w polszczyźnie pauza jest poprawna. Po zmianach w zdaniach zostaje jedna pauza.

---

# Runda 3 — propozycje z 2026-12-06 (F23)

**Stan:** K14 zaakceptowane 2026-12-06 w wariancie A i wprowadzone. Wariant B czeka na imiona, rok i zdjęcie.

## K14. „Dlaczego egzaminy.net?” — konkret zamiast anonimowego „my” (F23) — zaufanie

- **Gdzie:** sekcja 06, pod esejem (`.why__copy`), przed zasadami.
- **Teraz:** jedyny dowód zaufania to „Stworzyliśmy aplikację, której sami potrzebowaliśmy jako rodzice”. Nie wiadomo, kim są „my”.
- **Ograniczenia:** bez opinii, statystyk i logotypów (design-direction §12). Nie wymyślamy faktów: imiona, role i rok egzaminu dziecka podaje właściciel.
- **Wariant A (na dziś, bez nowych faktów):** jedno zdanie przeniesione z wersji D strony `/o-nas/` (`o-nas-content-d.md`, sekcja 02):
  > Jesteśmy małym zespołem, który łączy perspektywę rodziców z zainteresowaniem edukacją i technologią.
- **Wariant B (gdy będą imiona i zdjęcie):** podpis pod esejem, z małym zdjęciem `founders-duo.jpg` planowanym dla `/o-nas/`:
  > **[Imię] i [Imię]** — rodzice [ucznia / uczennicy], która zdawała egzamin ósmoklasisty w [rok]. Twórcy egzaminy.net.
- **Rekomendacja:** A teraz, B przed publikacją. Strona `/o-nas/` i tak potrzebuje tych samych danych (decyzja 2026-12-05).

---

# Runda 2026-12-13: strona plansza (HP-2)

> **Status:** K15–K23 zaakceptowane i wprowadzone 2026-12-13 · **Źródło:** piąta krytyka `prototype/homepage-plansza/` (2026-12-07), numery F w nawiasach. Teksty do sprawdzenia w aplikacji: `specs/2026-12-13-integracja-z-aplikacja.md`.

| Nr | Gdzie | Było | Jest | Dlaczego |
|---|---|---|---|---|
| K15 (F4) | Notka pod przyciskiem: hero i „Bezpłatnie” | Bez rejestracji · Bez opłat · Około 15 minut | Rozwiązuje dziecko · Bez rejestracji · Około 15 minut | Rodzic od razu wie, kto siada do diagnozy. „Bez opłat” powtarza słowo „bezpłatną” z przycisku. W zamknięciu notka zostaje, bo mówi o tym zdanie nad nią. |
| K16 (F12) | Hero, lead, 2. zdanie | Po założeniu konta rodzica dziecko wypróbuje jedną bezpłatną sesję nauki. | Po założeniu konta rodzica dziecko wypróbuje jedną bezpłatną sesję próbną. | Ta sama nazwa co w cenniku i FAQ (K4). |
| K17 (F2) | „Co zobaczysz po diagnozie”, lead | Nie tylko wynik. Mapę tematów: co idzie dobrze, co warto utrwalić, co warto powtórzyć. | Nie tylko wynik, ale też listę tematów: co idzie dobrze, co warto utrwalić, co warto powtórzyć. | Ta sekcja pokazuje listę. Mapa umiejętności jest w następnej. |
| K18 (F15) | Menu i hamburger | Wynik | Wynik diagnozy | Samo „Wynik” można wziąć za wynik egzaminu. |
| K19 (F9) | Stopka, wszystkie strony | brak linku do wyniku | Wynik diagnozy (po „Jak to działa?”) | Stopka ma wtedy wszystkie pozycje menu, w tej samej kolejności i z tymi samymi nazwami, oraz dwie dodatkowe. |
| K20 (F12) | Pełny dostęp, lista | Regularne sesje zadań dopasowanych do poziomu | Codzienne sesje zadań dopasowanych do poziomu | Schemat i część dla ucznia mówią „codzienna sesja”. |
| K21 (F12) | Pełny dostęp, lista | Sprawdziany i obserwowanie postępów | Sprawdziany co jakiś czas i obserwowanie postępów | Właściciel 2026-12-13: sprawdziany odbywają się co jakiś czas; to nie to samo co ponowna diagnoza. Szczegóły z dokumentacji aplikacji uzupełniamy przy integracji (HP-4). |
| K22 (F20) | FAQ „Kiedy ruszy pełny dostęp?” | Przygotowujemy uruchomienie sprzedaży: jednorazowa opłata, bez subskrypcji. W międzyczasie możesz skorzystać z bezpłatnej diagnozy i sesji próbnej. | Nie mamy jeszcze daty. Damy znać w newsletterze, do którego zapiszesz się po założeniu bezpłatnego konta rodzica. Planujemy jednorazową opłatę za dostęp do dnia egzaminu, bez subskrypcji. | Pytanie brzmi „kiedy”, więc odpowiedź zaczyna się od daty i mówi, skąd rodzic się dowie (K23 B). |

**F3, bez zmian:** część dla ucznia ma już dopisek, że codzienne sesje to pełny dostęp (wkrótce).

## K23 (F8). Następny krok dla rodzica, który chce pełnego dostępu

**Decyzja właściciela 2026-12-13: wariant B.** Rodzic z kontem może zapisać się do newslettera i dowie się z niego, kiedy rusza pełny dostęp.

- **Gdzie:** notka pod listą pełnego dostępu, ostatnie zdanie.
- **Było:** „Już teraz możesz bezpłatnie sprawdzić, jak działa egzaminy.net.”
- **Jest:** „Chcesz wiedzieć, kiedy ruszy? Załóż bezpłatne konto rodzica i zapisz się do newslettera.”
- **Warunek publikacji:** zapis, zgoda i wysyłka działają, a polityka prywatności opisuje newsletter (HP-18).
- Odrzucone: A (bez następnego kroku), C (lista oczekujących z samym adresem e-mail).

---

# Runda 2026-12-13: `/zakres-materialu/` (HP-8 i HP-10)

> **Status:** K24–K38 zaakceptowane i wprowadzone 2026-12-13 do `prototype/homepage-plansza/zakres-materialu/` i `docs/design/zakres-materialu-content.md`.
> **Źródła faktów:** podstawa programowa, Dz.U. 2024 poz. 996 (matematyka, klasy VII i VIII: działy I–XV; tylko dział XV „może zostać zrealizowany po egzaminie ósmoklasisty”); Informator CKE od 2024/2025 (zadanie 37 sprawdza dział XIV; 20 z 39 oznaczeń klas przy zadaniach to klasy IV–VI).

## HP-8: fakty i nazwy

| Nr | Gdzie | Było | Jest | Dlaczego |
|---|---|---|---|---|
| K24 | Spis działów, nowy wiersz | brak | XIV · Długość okręgu i pole koła | **Błąd:** strona mówi, że spis obejmuje cały materiał, a pomija dział, który jest na egzaminie. Grafika na końcu dostaje dziesiąty punkt. |
| K25 | Spis działów, XII–XIII | Dane, statystyka, elementy losowości | Kombinatoryka, prawdopodobieństwo i statystyka | Brakuje kombinatoryki; kolejność jak w podstawie. |
| K26 | „Co obejmuje przygotowanie”, oba akapity | Numeracja i nazwy działów nawiązują do podstawy programowej dla klas VII i VIII (w zasięgu egzaminu) oraz do Informatora CKE o egzaminie ósmoklasisty z matematyki. / Spis działów obejmuje cały materiał egzaminu — od potęg po elementy losowości. | To działy z podstawy programowej dla klas VII i VIII, które obejmuje egzamin. Zadania egzaminacyjne sięgają też do materiału z klas IV–VI, na przykład ułamków, brył i obliczeń praktycznych. | **Błąd:** sam spis klas VII–VIII to nie cały materiał. Krócej i bez „w zasięgu egzaminu”. |
| K27 | Podpis pod spisem | Nasze zestawienie na podstawie dokumentów CKE — nie oficjalny dokument. Numeracja grupuje sąsiednie działy dla czytelności. | Nasze zestawienie według podstawy programowej, nie oficjalny dokument. Niektóre działy łączymy w pary. | Działy pochodzą z podstawy (rozporządzenie ministra), nie z dokumentu CKE. |
| K28 | Warstwy szkoły | Liczby naturalne i działania · Figury · Dane i szansa | Liczby i działania · Geometria płaska · Dane i prawdopodobieństwo | Dwie pierwsze nazwy jak w wyniku i na mapie; „szansa” nie jest nazwą szkolną. |
| K29 | Przykład po diagnozie | brak grupy „Warto utrwalić” | Warto utrwalić: Ułamki 58% | Sesja wraca do ułamków, a przykład ich nie pokazywał. Wartość jak na stronie głównej. |
| K30 | Podpisy pod łukiem | Ułamki: podstawa · Procenty: luka | Ułamki: warto utrwalić · Procenty: warto powtórzyć | Te same nazwy stanów co wszędzie. |

Nazwy w przykładzie (Procenty, Twierdzenie Pitagorasa, Liczby i działania, Geometria płaska) zostają: są takie same jak na stronie głównej. Nazw ze spisu nie da się użyć, bo nie ma w nim ułamków ani działań (klasy IV–VI).

## HP-10: pozostałe teksty

| Nr | Gdzie | Było | Jest | Dlaczego |
|---|---|---|---|---|
| K31 | H1 | …nie przypadkowy zbiór zadań. | …nie przypadkowy zbiór zadań | Nagłówki bez kropki na końcu (K10). |
| K32 | Notka pod przyciskiem, 2 razy tu i raz na `/o-nas/` | Bez rejestracji · Około 15 minut · Wynik od razu (na `/o-nas/` bez „Wynik od razu”) | Rozwiązuje dziecko · Bez rejestracji · Około 15 minut | Jak na stronie głównej (K15). |
| K33 | Przykład, krok 2 | Gdy procenty się sypią, może wrócić do ułamków | Gdy procenty nie wychodzą, może wrócić do ułamków | Ton i słowa jak na stronie głównej. |
| K34 | „Co zrobi aplikacja?” | Nie musicie sami układać planu. | Nie musisz układać planu. | Strona główna mówi do rodzica „Ty”. |
| K35 | Zamknięcie, nagłówek | Sprawdź, gdzie jest Wasze dziecko w tym zakresie | Sprawdź, co z tego zakresu Twoje dziecko już umie | „Ty” i obietnica z nagłówka strony głównej. |
| K36 | Zamknięcie, lead | Zacznijcie od bezpłatnej diagnozy — orientacyjny obraz przygotowania do egzaminu ósmoklasisty z matematyki. | Zacznij od bezpłatnej diagnozy. Pokaże orientacyjny poziom przygotowania do egzaminu ósmoklasisty z matematyki. | Dwa pełne zdania zamiast urwanego. |
| K37 | Zamknięcie, podpis grafiki | 9 działów · stan nieznany do diagnozy | 14 działów z klas VII i VIII. Diagnoza pokaże, od czego zacząć | Działów jest 14, nie 9; „stan nieznany” to język wewnętrzny. |
| K38 | „Czego nie obiecujemy”, punkt 1 | Dobór zadań i algorytm adaptacyjny = egzaminy.net — bez certyfikatu, zatwierdzenia ani „pieczątki” CKE. | Zadania dobieramy własną metodą. CKE nie zatwierdza ani nie certyfikuje egzaminy.net. | Ten sam sens bez żargonu i znaku „=”. |
