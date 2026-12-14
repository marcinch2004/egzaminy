# Wariant „plansza” strony głównej

> **Status:** propozycja do oceny właściciela · od 2026-12-07
> **Baza:** kopia `prototype/homepage-illustrated/` (wersja 1.13). Oryginał nie został zmieniony.
> **Uruchomienie:** `python3 -m http.server 8771 --bind 127.0.0.1` w tym katalogu, potem http://127.0.0.1:8771/

## Co zmieniono względem oryginału

- Bez lewej kolumny indeksu („01 Matematyka · Egzamin ósmoklasisty 2027” itd.).
- Układ z `prototype/homepage-conversion/warianty/plansza-2/`: każda sekcja to cienka linia, nagłówek po lewej (4/12), treść po prawej (8/12).
- Hero: zatwierdzony nagłówek + schemat „Jak egzaminy.net układa naukę”. Przykładowe zadanie jest osobną sekcją z drabinką pomocy.
- Typografia (od 2026-12-14): Source Serif 4 (nagłówki, tekst, duże liczby) i Noto Sans (zadania, UI, etykiety); logo to rysunek SVG. Fonty lokalne w `fonts/`.
- Kolory: kobalt `#1C3F94` (od 2026-12-13; wcześniej `#2847A6` i `#2B3FD6`), trzeci kolor musztarda `#E0B04A` (tylko grafika); razem 14 kolorów bazowych i role, zob. `DESIGN.md`, Colors. Ilustracje przekolorowane.
- Układ strony (otwarcie, części 4/8, zamknięcie) jest wspólny w `styles.css`; zasady: `DESIGN.md` → Layout. `home.css` ma okazy strony głównej. `zakres-materialu/` i `o-nas/` mają ten sam układ, strony prawne mają układ dokumentu, a `diagnoza/` jeszcze stary (HP-4, HP-6).

## Plan poprawek (krytyka impeccable z 2026-12-07)

Pełny raport: `.impeccable/critique/2026-12-07T19-50-15Z__prototype-homepage-plansza-index-html.md` (F1–F25).
Tryb pracy: etapami, każdy etap pokazany i zaakceptowany przed następnym.

| Etap | Zakres | Stan |
|---|---|---|
| 0 | Błędy bez zmian tekstu: wynik 55% (F1), pasek CTA na telefonie (F2), przyciski 44 px (F23), linia na mapie (F19) | zatwierdzone 2026-12-07 |
| 1 | Typografia: H1 krótszy i szersza kolumna (F8), etykieta „Matematyka · Egzamin ósmoklasisty 2027” przy logo, nie nad H1 (F6; reguła impeccable zabrania etykiet nad nagłówkiem), „wkrótce” jako mała etykieta (F5), myślniki przy Free/Premium tylko dla czytników ekranu (F17), cyfry w Barlow Condensed (F18), etykiety min. 14 px | zatwierdzone 2026-12-07 |
| 2 | Kolor i spójność: musztarda tylko jako stan „utrwalić”, punkt startu i akcent grafik/ilustracji oraz marker w H1 (F13), przyciski i kontrolki z narożnikiem 3 px i strzałką (F15), cieńsze linie schematu i tarcza bez skali kresek (F14), zamknięcie na kobaltowej płaszczyźnie z papierową tarczą (F25) | zatwierdzone 2026-12-07 |
| 3 | Teksty z plansza-2 do akceptacji: lead hero (F7), nagłówek zadania (F11), sekcja wyniku (F10), widok rodzica + Premium (F4, F9), cennik krokami (F16), FAQ (F12), zamknięcie (F25), lista mikrocopy spoza `homepage-content.md` (F24) | zatwierdzone 2026-12-07 |
| 4 | Struktura: schemat zastępuje sekcję „Plan…” (F3), wynik we własnej sekcji (F10, F20), nawigacja Zadanie/Wynik (F22), wersja przy logo (F21), polish, ponowna krytyka, decyzja o `DESIGN.md` | zrobione (bez ponownej pełnej krytyki i bez `DESIGN.md`), zatwierdzone 2026-12-07 |

## Decyzje właściciela (2026-12-07)

- Schemat w hero zastępuje zatwierdzoną sekcję „Plan na egzamin ósmoklasisty — krok po kroku”; wynik diagnozy dostaje własną sekcję.
- Ilustracje postaci zostają; grubość linii schematów dopasować do nich.
- Zamknięcie na kobaltowej płaszczyźnie; mapa w tuszu (`--ink`, od 2026-12-13; wcześniej granat) zostaje jedyną ciemną płaszczyzną.

## Teksty spoza `homepage-content.md` (do akceptacji)

Z plansza-2: podpis schematu „Jak egzaminy.net układa naukę”, legenda 1–4 (w tym „Premium, wkrótce.”), „Najpierw rozwiąż przykładowe zadanie”, „Rozwiąż zadanie tak, jak rozwiązuje je dziecko w aplikacji. Podpowiedzi są trzy, każda mówi trochę więcej.”, „Jak działa pomoc” i opisy drabinki.

## Etapy 3–4: co zmieniono w treści (2026-12-07)

| Gdzie | Było (zatwierdzone) | Jest |
|---|---|---|
| Lead hero | „Zacznij od bezpłatnej diagnozy… a Ty zobaczysz, jak działa nasza metoda nauki.” | „Bezpłatna diagnoza pokaże orientacyjny poziom przygotowania do egzaminu ósmoklasisty 2027 z matematyki i tematy, które warto ćwiczyć dalej. Po założeniu konta rodzica dziecko wypróbuje jedną bezpłatną sesję nauki.” (plansza-2) |
| Zadanie, H2 | „Sprawdź, jak pomagamy zrozumieć błędy” | „Jak pomagamy zrozumieć błąd” (plansza-2) |
| Sekcja „Plan na egzamin… krok po kroku” | 3 kroki | usunięta (decyzja właściciela); metodę opisuje schemat w hero, kotwica `#jak-to-dziala` wskazuje schemat |
| Nowa sekcja `#wynik` | wynik bez nagłówka w „Plan…” | „Co zobaczysz po diagnozie” + „Nie tylko wynik. Mapę tematów: co idzie, co utrwalić, do czego wrócić.” (plansza-2) |
| Dla rodzica | dwa ogólne punkty + wykres bez podpisu | lead z plansza-2, etykieta „Przykład · dane demonstracyjne”, „Widok rodzica jest częścią Premium (wkrótce).”, trzy pytania z odpowiedziami. Dane demonstracyjne bez oparcia w dokumentacji: „5 z 7 dni z sesją”, „55% → 63% w 6 tygodni”, „Procenty, Bryły”. |
| Dla rodzica, H2 (2026-12-13) | „Dziecko ćwiczy samodzielnie. Ty widzisz, jak mu idzie” | „Dziecko ćwiczy samo. Ty dostajesz trzy odpowiedzi” (plansza-2, decyzja właściciela) |
| Dla rodzica, e-mail (2026-12-13) | brak | „Postępy także w e-mailu” + „Raz w tygodniu wyślemy Ci e-mail z postępami dziecka. Nie musisz pamiętać o zaglądaniu do panelu.” |
| Dla ucznia (2026-12-13) | dwa punkty: „Krótkie sesje ćwiczeń”, „Podpowiedź zamiast gotowej odpowiedzi” | „Dziecko też dostaje trzy odpowiedzi”: trzy pytania z diagramami, dopisek o pełnym dostępie i jednej bezpłatnej sesji |
| Dla ucznia (2026-12-07) | wykres schodków bez znaczenia | usunięty wykres; punkty bez zmian |
| Cennik | „Link dostępu dla dziecka”; brak notki pod przyciskiem; Premium jako równorzędna kolumna | „…, bez jego adresu e-mail”; notka „Bez rejestracji · Około 15 minut · Wynik od razu”; Premium pod Free jako blok drugorzędny |
| FAQ | „Dlaczego warto założyć konto rodzica?”, „Czy dziecko potrzebuje własnego adresu e-mail?”, „Czy można wypróbować naukę za darmo?” | połączone w „Czy trzeba zakładać konto? A e-mail dziecka?”; nowe „Czy to zastępuje korepetycje?” (product-context: aplikacja uzupełnia) i „Skąd są zadania?” (product-context: materiały CKE, bez certyfikatu) |
| Zamknięcie, lead | „…Zajmie mu to około kwadransa.” | „…około kwadransa, a Ty od razu zobaczysz, co ćwiczyć dalej.” (plansza-2) |
| Nawigacja | 4 linki | dodany „Wynik” |

Celowo pominięte teksty plansza-2 bez oparcia w dokumentacji: „Wracają rzadziej”, „Mały zespół rodziców, którzy sami przygotowywali dziecko do egzaminu”.
Nadal otwarte: numer wersji przy logo (F21, wymagany w prototypie), aktualizacja `DESIGN.md` po wyborze wariantu, ponowna pełna krytyka.

## Etap 5 — po drugiej krytyce (2026-12-07, wynik 25/32)

Raport: `.impeccable/critique/2026-12-07T20-14-44Z__prototype-homepage-plansza-index-html.md`.
Decyzja właściciela: tarcza w zamknięciu (liczy do 88, gwiazdki) zostaje bez zmian (uwaga F1 odrzucona).

Zrobione bez zmian w tekstach (zatwierdzone 2026-12-07):
- etykiety „wybrana/poprawna” przy odpowiedziach i oś mapy „Podstawy / Bardziej złożone zagadnienia” mają co najmniej 14 px (F10, F11);
- dymek „Spróbuj — kliknij odpowiedź” ma narożnik 3 px i znika także po otwarciu podpowiedzi (F14);
- pasek w wyjaśnieniu zadania pokazuje 4 × „200 zł” i „+200 zł” zamiast „25%” (F19);
- karta zadania wypełnia kolumnę, krawędź równa z kartą wyniku (F16);
- koniec łuku w wyniku i koniec wykresu postępu są kobaltowe; musztardowa kropka oznacza tylko start (F15);
- na telefonie ilustracja ucznia stoi nad kartą wyniku (F17);
- na desktopie nagłówki długich sekcji (cennik, „Dlaczego”, FAQ) zostają w widoku obok treści (F21).

### Teksty T1–T7 (zatwierdzone i wprowadzone 2026-12-07)

| # | Gdzie | Teraz | Propozycja |
|---|---|---|---|
| T1 (F4) | przycisk podpowiedzi | „Podpowiedź 1/3”, po trzeciej „3/3” | „Pokaż podpowiedź (1 z 3)” … „Wszystkie podpowiedzi pokazane” |
| T2 (F5) | nazwy słabszego stanu | „do czego wrócić”, „Warto powtórzyć”, „tematy do pracy”, „Na co zwrócić uwagę? / 2 obszary do pracy”, „obszary wymagające więcej uwagi” | jedna nazwa: „Warto powtórzyć” (dek wyniku, legenda schematu, widok rodzica: „Warto powtórzyć: 2 tematy”) |
| T3 (F2) | pod mapą | brak opisu łuków i strzałki | „Łuki łączą powiązane tematy. Przerywana strzałka to powrót do podstaw: gdy procenty nie wychodzą, nauka wraca do ułamków.” |
| T4 (F18) | legenda mapy | „zadania, z którymi uczeń radzi sobie dobrze” | „…z którymi dziecko radzi sobie dobrze” |
| T5 (F8) | notki pod przyciskami | 4 × „Bez rejestracji · Około 15 minut · Wynik od razu”, zamknięcie: „Bez rejestracji · Bez opłat · Wynik od razu po diagnozie” | jedna formuła wszędzie, np. „Bez rejestracji · Bez opłat · Około 15 minut” |
| T6 (F12) | lead hero | „…i tematy, które warto ćwiczyć dalej.” (powtarza H1) | „…i tematy do dalszej pracy.” |
| T7 (F13) | FAQ „Co dzieje się z wynikiem i danymi dziecka?” | zaczyna się od faktów z pytania o konto | zacząć od „Bez konta wynik zostaje tylko w przeglądarce…”; notka o Premium jednym brzmieniem w cenniku i FAQ |
| T8 | lead zamknięcia | „…a Ty od razu zobaczysz, co ćwiczyć dalej.” (powtarza H1) | „…a Ty od razu zobaczysz, które tematy warto powtórzyć.” |

Odłożone / decyzje produktowe: nawigacja po sekcjach na telefonie (F7), „Wyślij link dziecku” (F20), `prefers-reduced-motion` przed startem (F6, LAUNCH-CHECKLIST), musztardowe paski „utrwalić” poniżej 3:1 — wartości są w tekście (F22).

## Etap 6 — po trzeciej krytyce (2026-12-07, wynik 24/32)

Raport: `.impeccable/critique/2026-12-07T20-45-13Z__prototype-homepage-plansza-index-html.md`.
Zakres (decyzja właściciela): defekty bez zmian w tekstach, P1 + P2, do tego nawigacja na telefonie (F9) oraz F13 i F14.

Zrobione (zatwierdzone 2026-12-07):
- przejście A→D w zadaniu tylko obrysem ink; kobaltowe wypełnienie klawisza zostaje wyłącznie dla poprawnej odpowiedzi (F2);
- pełne menu w nagłówku od 1280 px (od etapu 8: 1440 px), linki bez łamania; poniżej, także na telefonie, hamburger (44 × 44, etykieta dla czytników „Sekcje strony”, po otwarciu ✕) z tymi samymi pięcioma linkami, zamyka się po wyborze, Escape i kliknięciu obok (F1, F9);
- 55% i procenty tematów są tekstem w HTML; łuk i paski animują się raz i nie wracają do zera (F3);
- tag „Przykład” i klucz łuków stoją razem nad wykresem mapy, bliżej legendy (F6);
- etykiety tematów na mapie mają co najmniej 14 px przy 1100–1279 px (F7);
- „55%” skaluje się z pierścieniem i nie dotyka łuku (F8);
- miejsce po dymku „Spróbuj — kliknij odpowiedź” zwija się po pierwszym ruchu (F13);
- podkreślenie „Pokaż podpowiedź (1 z 3)” jest jedną linią (F14).

Następny etap (7): propozycje tekstów do akceptacji: F5 (powtórzenia), F16 (Premium a demo), F17 („Poznaj nas”), F18 (zachowanie wyniku). F4 `prefers-reduced-motion`: właściciel zdecydował, że nie robimy (2026-12-07). Nadal odłożone: P3.

## Etap 7 — teksty po trzeciej krytyce (zatwierdzone i wprowadzone 2026-12-07)

| # | Gdzie | Teraz | Propozycja |
|---|---|---|---|
| T9 (F18) | notka pod przyciskiem w sekcji „Co zobaczysz po diagnozie” | „Bez rejestracji · Bez opłat · Około 15 minut” | „Wynik zobaczysz od razu. Zachowasz go, zakładając bezpłatne konto rodzica.” |
| T10 (F16) | lista Premium | „Podpowiedzi i wyjaśnienia błędów” | „Podpowiedzi i wyjaśnienia błędów we wszystkich zadaniach” |
| T11 (F5) | wstęp do mapy | „Diagnoza daje pierwszy, orientacyjny obraz przygotowania do egzaminu. To punkt startowy, od którego możesz obserwować postępy w nauce.” (powtarza sekcję wyniku) | „Mapa pokazuje więcej niż sam wynik: które tematy opierają się na innych i od czego zacząć, gdy coś nie wychodzi.” |
| T12 (F5) | legenda mapy | trzy stany z opisami (te same znaczenia co w wyniku) | same nazwy z glifami w jednym rzędzie nad wykresem, obok klucza łuków; opisy usunięte |
| T13 (F5) | FAQ „Kiedy będzie dostępna wersja Premium?” | dosłownie ta sama nota co w cenniku | „Przygotowujemy uruchomienie sprzedaży: jednorazowa opłata, bez subskrypcji. W międzyczasie możesz skorzystać z bezpłatnej diagnozy i sesji próbnej.” |
| T14 (F5) | pierwsza zasada w „Dlaczego” | „Zadania, które pomagają zrozumieć błąd” (powtarza tytuł sekcji zadania) | „Błąd też uczy” |
| T15 (F17) | FAQ, nowe pytanie przed pytaniem o dane | brak | „Kto stoi za egzaminy.net?” — „Rodzice, którzy szukali takiej pomocy dla własnych dzieci. Więcej o nas i naszej metodzie: Poznaj nas.” (link do `o-nas/`) |
| T16 (F12, opcjonalnie) | tekst w karcie wyniku | „Poniżej widać, co warto utrwalić, a co powtórzyć.” (na desktopie lista stoi obok) | „Lista tematów pokazuje, co warto utrwalić, a co powtórzyć.” |
| T17 (F15, opcjonalnie) | kolumna „Dla ucznia” | „Kilka minut ćwiczeń” — „Krótkie sesje łatwiej włączyć w codzienny plan nauki.” | „Krótkie sesje ćwiczeń” — „Łatwo je włączyć w codzienny plan nauki.” (bez podawania długości sesji) |

## Etap 8 — siatka i miara po czwartej krytyce (2026-12-07, wynik 24/32, bez P1)

Raport: `.impeccable/critique/2026-12-07T21-16-46Z__prototype-homepage-plansza-index-html.md`. Werdykt: layout nie jest za szeroki na dużym desktopie (kontener 1440 zostaje, bez powiększania od 2200 px); poprawione elementy, które uciekały z siatki, i miara.

Zrobione (zatwierdzone 2026-12-07):
- tarcza w zamknięciu od 1440 px przypięta do kontenera, nie do krawędzi ekranu — przy 1920 i 2560 stoi obok tekstu, ilustracja nie jest ucięta (F1);
- wyjaśnienie błędu, „co dalej” i podpowiedzi max 38rem (~62 znaki zamiast 100–105); odpowiedzi A–D max 40rem od 1280 px (F2, F8);
- wykres mapy max 1600 px — skrajne tematy na krawędziach tekstu (F3);
- nota pełnego dostępu max 34rem (F4);
- pełne menu w nagłówku od 1440 px, wyśrodkowane między podpisem a przyciskiem; poniżej hamburger; stopka na podziale 4/8 (F5);
- FAQ i zasady „Dlaczego”: pytanie nad odpowiedzią, odpowiedź max 40rem (F6);
- „Dlaczego”: tekst i ilustracja 7:5 (F7);
- legenda schematu w jednej kolumnie przy 1080–1279 px; cyfry 1–4 schematu min. 14 px (na telefonie 14,3 px zamiast 10,6) (F9);
- po mapie jeden odstęp zamiast podwójnego (F10);
- „200 zł” w wyjaśnieniach z JS z twardą spacją (F13);
- nazwy wersji: „Bezpłatnie” i „Pełny dostęp” (F15, decyzja w `docs/product/decisions.md`).

Nadal otwarte: F11 menu ≠ stopka, F12 aktywna sekcja w menu, F14 numer wersji, F16 kolumna ucznia, F18 demo od razu pokazuje poprawną odpowiedź, F19 mapa z klawiatury.
