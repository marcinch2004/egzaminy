# Wariant „plansza” strony głównej

> **Status:** propozycja do oceny właściciela · od 2026-12-07
> **Baza:** kopia `prototype/homepage-illustrated/` (wersja 1.13). Oryginał nie został zmieniony.
> **Uruchomienie:** `python3 -m http.server 8771 --bind 127.0.0.1` w tym katalogu, potem http://127.0.0.1:8771/

## Co zmieniono względem oryginału

- Bez lewej kolumny indeksu („01 Matematyka · Egzamin ósmoklasisty 2027” itd.).
- Układ z `prototype/homepage-conversion/warianty/plansza-2/`: każda sekcja to cienka linia, nagłówek po lewej (4/12), treść po prawej (8/12).
- Hero: zatwierdzony nagłówek + schemat „Jak egzaminy.net układa naukę”. Przykładowe zadanie jest osobną sekcją z drabinką pomocy.
- Typografia: Source Serif 4 (nagłówki, tekst), Barlow (UI, małe nagłówki), Barlow Condensed (etykiety, liczby). Fonty lokalne w `fonts/`.
- Kolory: kobalt `#2847A6` (był `#2B3FD6`), trzeci kolor musztarda `#E0B04A` (grafiki) i `#8E600C` (tekst). Ilustracje przekolorowane.
- Układ strony głównej jest w `home.css`. Podstrony mają nowe kolory i fonty, ale stary układ.

## Plan poprawek (krytyka impeccable z 2026-12-07)

Pełny raport: `.impeccable/critique/2026-12-07T19-50-15Z__prototype-homepage-plansza-index-html.md` (F1–F25).
Tryb pracy: etapami, każdy etap pokazany i zaakceptowany przed następnym.

| Etap | Zakres | Stan |
|---|---|---|
| 0 | Błędy bez zmian tekstu: wynik 55% (F1), pasek CTA na telefonie (F2), przyciski 44 px (F23), linia na mapie (F19) | zatwierdzone 2026-12-07 |
| 1 | Typografia: H1 krótszy i szersza kolumna (F8), etykieta „Matematyka · Egzamin ósmoklasisty 2027” przy logo, nie nad H1 (F6; reguła impeccable zabrania etykiet nad nagłówkiem), „wkrótce” jako mała etykieta (F5), myślniki przy Free/Premium tylko dla czytników ekranu (F17), cyfry w Barlow Condensed (F18), etykiety min. 14 px | zatwierdzone 2026-12-07 |
| 2 | Kolor i spójność: musztarda tylko jako stan „utrwalić”, punkt startu i akcent grafik/ilustracji oraz marker w H1 (F13), przyciski i kontrolki z narożnikiem 3 px i strzałką (F15), cieńsze linie schematu i tarcza bez skali kresek (F14), zamknięcie na kobaltowej płaszczyźnie z papierową tarczą (F25) | zatwierdzone 2026-12-07 |
| 3 | Teksty z plansza-2 do akceptacji: lead hero (F7), nagłówek zadania (F11), sekcja wyniku (F10), widok rodzica + Premium (F4, F9), cennik krokami (F16), FAQ (F12), zamknięcie (F25), lista mikrocopy spoza `homepage-content.md` (F24) | |
| 4 | Struktura: schemat zastępuje sekcję „Plan…” (F3), wynik we własnej sekcji (F10, F20), nawigacja Zadanie/Wynik (F22), wersja przy logo (F21), polish, ponowna krytyka, decyzja o `DESIGN.md` | |

## Decyzje właściciela (2026-12-07)

- Schemat w hero zastępuje zatwierdzoną sekcję „Plan na egzamin ósmoklasisty — krok po kroku”; wynik diagnozy dostaje własną sekcję.
- Ilustracje postaci zostają; grubość linii schematów dopasować do nich.
- Zamknięcie na kobaltowej płaszczyźnie; granatowa mapa zostaje jedyną ciemną płaszczyzną.

## Teksty spoza `homepage-content.md` (do akceptacji)

Z plansza-2: podpis schematu „Jak egzaminy.net układa naukę”, legenda 1–4 (w tym „Premium, wkrótce.”), „Najpierw rozwiąż przykładowe zadanie”, „Rozwiąż zadanie tak, jak rozwiązuje je dziecko w aplikacji. Podpowiedzi są trzy, każda mówi trochę więcej.”, „Jak działa pomoc” i opisy drabinki.
