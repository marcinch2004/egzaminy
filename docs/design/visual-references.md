# egzaminy.net — Visual References & Translation

> **Wersja:** 4.1 · 29.11.2026  
> **Rola:** co bierzemy z każdej referencji, jak to zostało przetłumaczone w `prototype/homepage-illustrated/` i czego nie kopiować.  
> **Decyzja:** jedynymi obowiązującymi referencjami formy/okazów produktu są pliki w `docs/design/references/` (zapis w `docs/product/decisions.md`, 15.11.2026; ścieżka prototypu zaktualizowana 29.11.2026).  
> **Dokument nadrzędny:** `docs/design/design-direction.md` v4.1 (system „Punkt, linia, okrąg” + ilustracje figuratywne).  
> **Ilustracje figuratywne:** osobny zestaw — `docs/design/illustration-references/` + skill `illustration-direction` (nie mylić z referencjami ASP / ekranów aplikacji poniżej).  
> **Wycofane:** Easy Study (`easy-study-reference.jpg` — plik nigdy nie trafił do repo), Twin, E-lab, Brilliant, GeoGebra, Wise, Khan Academy. Archiwum v3.0: `docs/design/archive/`.

## 1. Pliki i ich role

| Plik | Co przedstawia | Rola |
|---|---|---|
| `asp.waw.pl__utm_source=chatgpt.com.png` | Górna część strony głównej ASP w Warszawie (desktop) | **Struktura i typografia**: duże zdanie-manifest, cienkie linie, header w dwóch rzędach. |
| `asp.waw.pl__grid.com.png` | Fragment siatki aktualności ASP | **Siatka z widocznymi liniami**, wąska kolumna kategorii, okrągłe ikony strzałek, pigułkowe kontrolki. |
| `asp.waw.pl__full-page.png` | Cała strona ASP (miniatura długiego zrzutu) | **Rytm całej strony**: moduły w siatce, jedna duża płaszczyzna (zdjęcie budynku), spokojny footer. |
| `wynik_diagnozy.png` | Ekran wyniku diagnozy z aplikacji egzaminy.net | **Treść wizualizacji**: pierścień %, werdykt, informacja o orientacyjności, paski obszarów. |
| `egzaminy.net - przykladowe zadanie.png` | Karta zadania z aplikacji (stan po błędnej odpowiedzi) | **Mechanika demo w hero**: meta + temat, opcje A–D, stany „wybrana” / „poprawna”, wyjaśnienie „Dlaczego nie A?”. |

**Podział:** ASP = **forma** (siatka, linie, typografia, rytm). Ekrany aplikacji = **zawartość** okazów produktu (co pokazać, w jakiej kolejności). Wygląd ekranów aplikacji **nie** jest wzorcem stylistycznym homepage.

**Uczciwość źródeł [fakt]:** zrzuty ASP przedstawiają wyłącznie desktop; brak zrzutów mobile — mobilna kompozycja jest autorska (patrz `design-direction.md` §5, §8). Adres źródłowy ekranów aplikacji: lokalne zrzuty właściciela, nie publiczna strona.

## 2. ASP Warszawa — co przenosimy

### Obserwacje (widoczne na zrzutach)

- Białe tło, czarny tekst, **cienkie szare linie** dzielące stronę na pola siatki — pionowe i poziome.
- **Wąska lewa kolumna** z małą etykietą uppercase („NEWS”, „BEZ KATEGORII”) obok treści.
- Bardzo duży, **lekki grotesk** w zdaniu-manifeście; tytuły aktualności średnim groteskiem.
- **Okrągłe ikony strzałek** w obrysie; pigułkowe przyciski nawigacji karuselu.
- Zaokrąglone narożniki tylko na obrazach; pola siatki są prostokątne.
- Mocny akcent koloru (czerwono-pomarańczowa grafika z **punktami, liniami i strzałkami**) pojawia się punktowo, na tle neutralnej struktury.
- Na całej stronie jedna szeroka, ciężka płaszczyzna (fotografia budynku) przerywa rytm modułów.

### Tłumaczenie w egzaminy.net [fakt: prototyp]

| Zasada z ASP | Realizacja w egzaminy.net | Dlaczego |
|---|---|---|
| Widoczne linie siatki | `--rule` między sekcjami, linia marginesu `.ruled`, wiersze definicji między liniami | Porządek i wiarygodność „instytucji wiedzy” bez chłodu SaaS. |
| Wąska kolumna kategorii | **Kolumna indeksu**: numer 01–08 + nazwa sekcji + glif | Rodzic widzi strukturę strony jak spis treści. |
| Zdanie-manifest dużym groteskiem | H1 / H2 XL w Schibsted Grotesk 700, drugie zdanie kobaltowe | Mocniejsza waga niż ASP — strona ma prowadzić do działania, nie tylko informować. |
| Okrągła ikona strzałki | `.arrow-link` dla linków do podstron — okrąg **wypełniony kobaltem** (nie sam obrys jak ASP) + tekst kobaltowy | ASP = forma okręgu; egzaminy.net dodaje kolor działania, żeby trust-linki nie ginęły w body. |
| Punkt / linia / strzałka w grafice | Cały język wizualizacji: punkt startu, linia procesu, łuki zależności, pętla powrotu, pierścień wyniku | Geometria opowiada o metodzie nauki zamiast ozdabiać. |
| Jedna ciężka płaszczyzna | Granatowa sekcja 03 z mapą umiejętności na pełną szerokość | Najważniejszy obraz produktu dostaje najmocniejsze miejsce. |
| Neutralna baza + punktowy akcent | Papier `#F3F0E8` + tusz + jeden kolor działania (kobalt) | Ciepło przez papier i szeryf zamiast bieli; jeden akcent = jasne CTA. |

### Czego nie przejmujemy

Czystej bieli i lekkich wag nagłówków (za chłodne i za słabe dla CTA), fotografii, karuzeli, dwurzędowej nawigacji instytucji, gęstej siatki aktualności, czerwono-pomarańczowego koloru marki ASP, logotypu i ilustracji ASP.

## 3. Ekran „Wynik diagnozy” — co przenosimy

### Obserwacje

Nagłówek „Gotowość do egzaminu”, pierścień z „62%”, plakietka „Dobry początek”, werdykt „Masz solidne podstawy!”, ramka „To jest wynik orientacyjny”, tabela 6 obszarów z ikonami, paskiem, % i plakietką stanu („do powtórki / w trakcie / dobrze opanowane”) w kolorach czerwony / żółty / zielony; ilustracja góry z flagą.

### Tłumaczenie w okazie „Wynik diagnozy” (sekcja 02)

- **Zachowane:** kolejność odczytu *pierścień → werdykt → zastrzeżenie o orientacyjności → obszary z paskami i %*; przykładowa wartość 62%.
- **Zmienione:** stany na zatwierdzone etykiety **„Dobrze poszło / Warto utrwalić / Warto powtórzyć”**; obszary **pogrupowane według stanu** (3 × 3) zamiast tabeli z plakietkami; kolory na kobalt / ochrę / koral + różne kształty glifów; pierścień z podziałką w stylu przyrządu pomiarowego; tag „Przykład — dane demonstracyjne”.
- **Pominięte:** ikony tematów, ilustracja góry, emotikonowy ton („Masz solidne podstawy!”), słowo „Gotowość” jako etykieta wskaźnika, zielono-czerwona semantyka.

## 4. Ekran „Przykładowe zadanie” — co przenosimy

### Obserwacje

Karta z zaokrągleniami i cieniem, meta „Przykład zadania” + plakietka „Procenty”, zadanie o rowerze 800 → 1000 zł, opcje A–D w ramkach z kolorowym kluczem, stany „wybrana” (czerwony) i „poprawna” (zielony), wyjaśnienie z fioletową belką, dopisek „Podobne zadanie wróci za kilka dni.”

### Tłumaczenie w hero (sekcja 01)

- **Zachowane:** to samo zadanie i opcje, etykiety „wybrana” / „poprawna”, wzorzec „Dlaczego nie A?” z wyjaśnieniem liczenia względem ceny sprzed zmiany.
- **Dodane:** 3 stopniowane podpowiedzi (fakt produktowy: 2–3), wyjaśnienia dla każdej błędnej opcji, pasek 4 × 25% + 25% jako wizualny dowód, „Spróbuj ponownie”.
- **Zmienione:** karta → prostokątny panel `--raised` dochodzący do krawędzi okna; opcje jako wiersze między liniami; poprawna = kobalt, błędna = koralowy obrys (nie zielony / czerwony).
- **Pominięte:** cień i zaokrąglenia karty, fioletowa belka, dopisek o powrocie zadania (harmonogram powtórek nieustalony w `product-context.md`).

## 5. Mapowanie referencji na sekcje

| Sekcja | Forma (ASP) | Zawartość (ekrany aplikacji / produkt) |
|---|---|---|
| 01 Hero | Zdanie-manifest, kolumna indeksu, pionowa linia podziału | `egzaminy.net - przykladowe zadanie.png` |
| 02 Jak to działa? | Moduły w siatce, linia procesu (punkt → linia → okrąg) | `wynik_diagnozy.png` (okaz wyniku) |
| 03 Mapa | Jedna ciężka płaszczyzna na pełną szerokość; punkty, łuki, strzałka | `product-context.md` §6 (mapa zależności) — dane ilustracyjne |
| 04 Rodzic i uczeń | Podział siatki linią pionową | `product-context.md` §9 (co widzi rodzic) |
| 05 Free i Premium | Pola siatki o różnej wadze (linia ciągła vs przerywana) | `homepage-content.md` |
| 06 Dlaczego | Spokojny tekst w kolumnie, wiersze między liniami | — |
| 07 FAQ | Wiersze definicji między liniami | — |
| 08 Końcowe CTA | Okrągła forma wychodząca poza kadr | Pierścień wyniku bez wartości |

## 6. Zasady przenoszenia [zasada]

- Dla każdej decyzji: **„Z referencji X biorę zasadę Y, w egzaminy.net pokazuję ją przez Z, bo Z tłumaczy funkcję produktu W.”**
- Nie kopiować 1:1 kompozycji, logotypów, grafik, fotografii ani kolorów marki ASP.
- Ekrany aplikacji są źródłem **treści i kolejności**, nie stylu. Ich kolory, ikony, cienie i ilustracje nie przechodzą na homepage.
- Nowa referencja = nowy plik w `docs/design/references/` + wiersz w §1 + wpis w `docs/product/decisions.md`, jeśli zmienia kierunek.

## 7. Brakujące materiały [otwarte]

- Zrzuty mobile ASP (opcjonalnie — mobile prototypu jest autorskie i zaakceptowane razem z prototypem).
- Rzeczywisty ekran mapy umiejętności z aplikacji — potrzebny, zanim relacje na mapie zostaną pokazane jako prawdziwe.
- Zrzut panelu rodzica — jeśli sekcja 04 ma kiedyś pokazywać prawdziwy UI zamiast abstrakcyjnych figur.
