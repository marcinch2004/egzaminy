---
name: egzaminy.net
description: "Punkt, linia, okrąg": starannie złożony zeszyt z widoczną siatką, tuszem na ciepłym papierze i jednym kolorem działania.
colors:
  paper: "#F3F0E8"
  raised: "#FBFAF6"
  ink: "#16181D"
  ink-2: "#4A4E57"
  rule: "#CDC8BD"
  cobalt: "#2B3FD6"
  cobalt-30: "#B7BBE3"
  cobalt-deep: "#1E2EA6"
  ochre: "#B27A14"
  coral: "#D9573A"
  coral-ink: "#B03C22"
  navy: "#111A3B"
  navy-good: "#9DAAFF"
  navy-mid: "#E3A83E"
  navy-rep: "#F27D5E"
  navy-text: "#E4E2DB"
  navy-text-2: "#C4C8DA"
  navy-axis: "#AEB3C9"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.45rem, 1rem + 5.2vw, 4.4rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2rem, 1.25rem + 2.5vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.028em"
  headline-xl:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 1.2rem + 3.6vw, 4.6rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.028em"
  title:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.1875rem, 1.05rem + .45vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: ".75rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: ".08em"
  numeral:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "5rem"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "tnum"
rounded:
  focus: "2px"
  bar: "3px"
  option: "10px"
  pill: "999px"
  circle: "50%"
spacing:
  margin: "clamp(20px, 2.8vw, 40px)"
  gutter: "clamp(16px, 1.7vw, 24px)"
  section: "clamp(72px, 8.5vw, 132px)"
  container: "1440px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.white}"
    typography: "{typography.title}"
    rounded: "{rounded.pill}"
    padding: "17px 22px 17px 28px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-deep}"
    textColor: "{colors.white}"
  button-primary-small:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "10px 18px"
  button-primary-large:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "21px 26px 21px 34px"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "14px 22px"
  link-button:
    textColor: "{colors.cobalt}"
    padding: "8px 0"
  arrow-link:
    textColor: "{colors.cobalt}"
  arrow-link-hover:
    textColor: "{colors.cobalt-deep}"
  tag:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "5px 10px 4px"
  tag-dark:
    textColor: "{colors.navy-text-2}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "5px 10px 4px"
  answer-option:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.option}"
    padding: "10px 14px"
    height: "56px"
---

# Design System: egzaminy.net

> **Status:** główny dokument systemu wizualnego publicznych widoków egzaminy.net
> (decyzja z 2026-12-06 w `docs/product/decisions.md`). Zastąpił paragrafy
> systemowe w `docs/design/design-direction.md`. Tamten plik opisuje teraz już
> tylko konkretne strony: układ sekcji homepage (§8), prawdziwość treści (§12)
> i luki prototypu (§13).
>
> **Hierarchia źródeł:** implementacja referencyjna
> `prototype/homepage-illustrated/` (`styles.css` `:root`, komponenty) →
> ten plik → `design-direction.md`. Jeśli prototyp i ten plik się różnią,
> rozstrzyga prototyp, a różnicę trzeba zgłosić i poprawić tutaj.
> **Zmiana kierunku wizualnego:** najpierw aktualizujemy ten plik i dodajemy
> wpis w `decisions.md`, dopiero potem zmieniamy kod.

## Overview

**Creative North Star: "Punkt, linia, okrąg"**

Strona wygląda jak starannie złożony zeszyt albo katalog akademicki. Ma ciepły
papier, czarny tusz, cienkie linie siatki, kolumnę indeksu z numerem sekcji
i jeden kolor działania: kobalt. Grafika nie jest dekoracją. Każda forma to
**punkt** (start, stan umiejętności), **linia** (proces, zależność, postęp)
albo **okrąg** (wynik, cykl, cel). Ciepło daje papierowe tło, szeryfowy tekst
do czytania i spokojny rytm, a nie pastelowe pola czy maskotki.

Strukturę zainspirowała strona ASP w Warszawie
(`docs/design/references/asp.waw.pl__*`). Treść wizualizacji opiera się na
ekranach produktu (`wynik_diagnozy.png`,
`egzaminy.net - przykladowe zadanie.png`). Pozostałe inspiracje są w
`docs/design/visual-references.md`; to inspiracje, a nie wzorce do kopiowania.
Rodzic ma pomyśleć: „to rzetelne, przemyślane narzędzie; wiem, co dostanę i
co zrobić dalej”. Uczeń: „to nie szkolny formularz ani gra dla dzieci”.

Odrzucony kierunek: v3.0 „Warm Editorial Learning” oraz referencje Easy
Study, Twin i E-lab (archiwum: `docs/design/archive/`). Nie wracamy do nich.

**Key Characteristics:**
- widoczna siatka 12 kolumn z kolumną indeksu i linią marginesu jak w zeszycie;
- tusz na ciepłym papierze; kobalt to jedyny kolor działania;
- geometria punktu, linii i okręgu, w której każdy kształt coś znaczy;
- grotesk do skanowania, szeryf do czytania;
- prostokątne panele bez cieni; zaokrąglone są tylko pigułki i koła;
- jedna ciemna, granatowa płaszczyzna na stronie (mapa umiejętności);
- okazy produktu (zadanie, wynik diagnozy) zamiast kart z ikonami;
- figuratywne ilustracje w tuszu i kobalcie, bez maskotek i stocku.

## Colors

Paleta jest papierowa i atramentowa. Jeden mocny kobalt oznacza działanie.
Ochra i koral pojawiają się wyłącznie jako kolory stanu na grafikach.

### Primary
- **Kobalt** (`cobalt`): jedyny kolor działania. Oznacza CTA, linki, focus,
  wyróżnioną część nagłówka, stan „Dobrze poszło” i punkt startu.
- **Głęboki kobalt** (`cobalt-deep`): hover przycisków i `arrow-link`.
- **Jasny kobalt** (`cobalt-30`): 30% kobaltu spłaszczone na papier jako
  kryjący hex, bez alpha i bez `color-mix`. Służy do wypełnień ilustracji i
  półtonów figur.

### Secondary
- **Ochra** (`ochre`): stan „Warto utrwalić” (paski, glif). Tylko grafika.
- **Koral** (`coral`): stan „Warto powtórzyć”, pętla powrotu do podstaw i
  obrys błędnej odpowiedzi. Tylko grafika.
- **Koral do tekstu** (`coral-ink`): tekst przy błędnej odpowiedzi.

### Neutral
- **Papier** (`paper`): tło strony, czyli większość powierzchni.
- **Podniesiony papier** (`raised`): powierzchnia okazów produktu (zadanie
  w hero, wynik diagnozy).
- **Tusz** (`ink`): tekst główny, linie akcentujące 1.5 px, przycisk
  `btn--ink`.
- **Tusz drugorzędny** (`ink-2`): opisy, metadane, wordmark „.net”.
- **Linia** (`rule`): linie siatki, separatory i obrysy tagów. To element
  graficzny, nigdy tekst.
- **Granat** (`navy`): tło jedynej ciemnej sekcji (mapa). Na granacie role
  przejmują `navy-good`, `navy-mid` i `navy-rep`. Tekst jest w `paper`,
  `navy-text` albo `navy-text-2`, osie w `navy-axis`, a linie w papierze o
  kryciu 0.2–0.42 (podstawowa: token CSS `--navy-rule`, 0.2). Wszystkie
  są tokenami w `:root` i sekcja `.map` przemapowuje na nie `--c-*`.

**Kontrast WCAG** (policzony 15.11.2026): ink/paper 15.6 · ink-2/paper 7.3 ·
cobalt/paper 6.6 · biały/cobalt 7.5 · coral-ink/raised 5.7 · paper/navy 14.9 ·
navy-text-2/navy 10.2 · navy-good/navy 7.8. Grafika: coral/raised 3.7,
ochre/paper 3.2 (próg dla elementów nietekstowych to 3:1).

### Named Rules
**The One Voice Rule.** Kobalt oznacza wyłącznie działanie albo stan
„Dobrze poszło”. Nigdy nie służy do dekoracji.
**The Intensity Ladder Rule.** Intensywność rośnie w kolejności: papier
(większość strony) → raised (okazy) → granat (mapa) → kobalt (działanie).
Nie dodajemy kolejnych kolorowych teł sekcji.
**The Graphic-Only Rule.** Ochra i koral nie mogą być kolorem tekstu na
papierze. `rule` (kontrast 1.5:1) nigdy nie jest tekstem ani jedynym nośnikiem
informacji.
**The Opaque Tint Rule.** Odcienie kobaltu to kryjące hexy spłaszczone na
papier, a nie przezroczystości.

## Typography

**Display Font:** Schibsted Grotesk (z Helvetica Neue, Arial)
**Body Font:** Source Serif 4 (z Georgia, Times New Roman)

**Character:** Rzeczowy grotesk z ciasnym trackingiem niesie nagłówki, UI i
liczby. Spokojny szeryf niesie tekst do czytania. Razem dają ton notatek
starannego nauczyciela, a nie broszury.

### Hierarchy
- **Display** (H1): dwa zdania w dwóch blokach, drugie kobaltowe;
  `text-wrap: balance`.
- **Headline** (H2) i **Headline XL** (`.h2--xl`): Headline XL to „głos”
  strony, używany w sekcjach „Dlaczego” i w końcowym CTA.
- **Title** (1.1875–1.375rem, 700, tracking −0.01…−0.015em): tytuły kroków,
  zasad, pytań FAQ i punktów.
- **Lead** (max 38rem, `text-wrap: pretty`): akapity otwierające.
- **Body**: domyślny krój `body`. Rytm akapitów:
  `p:not(:last-of-type) { margin-bottom: 1rem }`.
- **Label** (UPPERCASE, +0.08em): indeks, tagi, meta zadania i etykiety. To
  jedyne miejsce na wersaliki.
- **Numeral** (800, `tabular-nums`, ciasny tracking): liczby-bohaterowie,
  np. „62%” do 5rem, „0 zł” do 7.5rem i numery kroków do 4.25rem.

### Named Rules
**The Scan/Read Rule.** Grotesk służy temu, co się skanuje (nagłówki, UI,
liczby, etykiety), a szeryf temu, co się czyta (lead, body, odpowiedzi). Nie
zamieniamy tych ról.
**The No-Shout Rule.** Nie używamy wag poniżej 400 ani wersalików w
nagłówkach.

Fonty ładują się teraz z Google Fonts CDN. W produkcji powinny być hostowane
lokalnie, żeby nie przekazywać adresu IP do Google (luka otwarta,
`design-direction.md` §13).

## Layout

- **Kontener** ma maksymalnie `container`, margines `margin` i gutter
  `gutter`. **Rytm pionowy** wyznacza padding sekcji `section`; końcowe CTA
  ma go ×1.15/×1.25.
- **Breakpointy:** poniżej 700 px jedna kolumna, a indeks jest poziomym
  paskiem nad treścią. 700–1099 px: 12 kolumn, indeks nad treścią. Od
  1100 px: 12 kolumn, **kolumny 1–2 to indeks**, **kolumny 3–12 to treść**.
- **Linia marginesu** (`.ruled`, od 1100 px) to pionowa linia `rule` między
  indeksem a treścią, jak margines w zeszycie. Ciemna sekcja jej nie ma.
- **Separatory sekcji** to `border-top: 1px solid rule`; tak samo w
  headerze i footerze.
- **Asymetria zamiast kart:** treść układa się w nierówne podziały (6/4,
  4/6, 3fr/4fr/3fr, 5/7).
- **Podział sekcji na podstronach** (`.split`, od 1100 px): głowa w
  kolumnach 3–7 (nagłówek, lead), ciało w kolumnach 8–12 (lista, schemat,
  zdjęcie, akcja). `.split--wide-head` daje 3–8 | 9–12 (od 1280 px),
  `.split--rail` stawia ciało obok dwóch bloków głowy, a `.split__stick`
  trzyma krótszą połowę w widoku. Poniżej 1100 px elementy układają się w
  kolejności DOM. Strony prawne mają jedną szpaltę.
- **Wyjście poza siatkę** (np. `.zm-okaz`, od 1100 px): jeden panel na stronę
  może zająć kolumny 1–12 i przeciąć linię marginesu. To tylko dla
  najważniejszego okazu. Najwyżej raz na podstronę i nigdy w dwóch
  sąsiednich sekcjach.

### Kolumna indeksu
Każda sekcja ma `.idx`: numer `01–08`, nazwę sekcji i **glif**, czyli
miniaturę geometrii, która mówi o sekcji. Glify to: `g--point` (start),
`g--line` (proces), `g--arc` (zależność), `g--pair` (dwie perspektywy),
`g--chain` (dwa etapy), `g--ring` (całość) i `g--start` (pusty wynik z
punktem na szczycie). Przypisanie glifów do sekcji homepage opisuje
`design-direction.md` §8.

### Named Rules
**The Visible Grid Rule.** Linie siatki i kolumna indeksu są elementem marki,
a nie rusztowaniem do ukrycia.
**The No Card Row Rule.** Nie budujemy rzędów identycznych kart.

## Elevation & Depth

System jest płaski. Nie ma cieni, gradientów dekoracyjnych ani
glassmorphismu. Głębię dają trzy rzeczy: **tonalne warstwy** (papier →
raised → granat), **grubość linii** i **wyjście panelu do krawędzi okna**.
Linie mają stałe znaczenia: 1 px `rule` to struktura; 1.5 px `ink` to akcent
albo początek bloku (meta zadania, wynik, linia procesu); 2 px `ink` to góra
planu Free; 1.5 px linia przerywana oznacza „jeszcze niedostępne” (Premium).
Jedyny „cień” w kodzie to `inset 0 0 0 1.5px rule` na nieaktywnym
`btn--ink`, który pełni rolę obrysu.

### Named Rules
**The Flat Paper Rule.** Powierzchnie leżą na papierze. Wyróżnia je ton i
linia, nigdy cień.
**The One Dark Plane Rule.** Na stronie jest najwyżej jedna ciemna
płaszczyzna (na homepage: mapa umiejętności).

## Shapes

Panele są prostokątne. Zaokrąglone są tylko pigułki (`pill`: przyciski,
tagi) i koła (`circle`: punkty, glify, ikona `arrow-link`, pierścień). Są
trzy wyjątki funkcjonalne: opcja odpowiedzi w zadaniu (`option`), pasek
obszaru (`bar`) i obrys focusa (`focus`). Kształty nie mają organicznych
masek. Gwiazdki w ilustracjach są geometryczne (10 punktów).

### Named Rules
**The Meaningful Geometry Rule.** Zanim dodasz kształt, odpowiedz, czy to
punkt, linia czy okrąg i co mówi o produkcie. Jeśli nic nie mówi, nie
dodawaj go.

## Components

### Buttons
- **Główny `.btn`** (`button-primary`) to kobaltowa pigułka z białym tekstem
  (grotesk 600, 1.0625rem). Na końcu ma **kropkę** (`.btn__dot`, 10 px),
  która przy hover przesuwa się o 3 px. Hover to `cobalt-deep`, przejście
  trwa .15 s. Warianty: `--small` (header), `--large` (końcowe CTA) i
  `--ink` (czarny, np. „Sprawdź odpowiedź”, żeby nie konkurował z CTA
  diagnozy). Nieaktywny `--ink` jest przezroczysty z obrysem `rule` i
  wygląda jak „czekam na wybór”, a nie jak martwa szara pigułka.
- **`.link-btn`** to tekstowy kobaltowy przycisk z podkreśleniem 1.5 px
  (offset 4 px). Służy np. do „Podpowiedź 1/3” i „Spróbuj ponownie”.
- **Hierarchia:** `.btn` to diagnoza (primary). `.arrow-link` prowadzi do
  zaufania albo podstrony (secondary). Kontakt i inne akcje drugorzędne
  nie dostają pigułki.

### Arrow link
Kobaltowy tekst (grotesk 600) i okrągła ikona 34 px **wypełniona kobaltem
już w spoczynku**, ze strzałką w kolorze papieru. Hover zmienia kolor na
`cobalt-deep`. `--down` obraca strzałkę o 90° i oznacza skok w dół tej samej
strony; strzałka w prawo prowadzi na inną stronę. Na granacie rolę kobaltu
przejmuje `navy-good`, strzałka jest granatowa, a hover zmienia kolor na
papier.

### Chips
- **`.tag`** to pigułka z obrysem `rule` i etykietą uppercase w `ink-2`,
  np. „Przykład — dane demonstracyjne”. `--dark` jest wersją na granat.

### Cards / Containers
- **Okaz produktu** (`raised`) to prostokąt bez promienia i bez cienia, z
  górną linią 1.5 px `ink`. Może dochodzić do krawędzi okna.
- **Wiersze definicji** (`dl`) mają tytuł groteskiem 700 i opis szeryfem
  w `ink-2`, oddzielone liniami `rule`. Od 700 px dzielą się 5/7, od 1100 px
  4/6. Używamy ich do punktów, zasad i FAQ. Wszystkie odpowiedzi FAQ są
  widoczne, bez akordeonu.

### Inputs / Fields
- **Opcja odpowiedzi** (`answer-option`) to prawdziwe `radio` w `fieldset`.
  Ma obrys 1.5 px `rule`, okrągły klucz A–D i minimum 56 px wysokości. Hover
  daje obrys `ink`. Focus to obrys 3 px kobalt na całym wierszu. Poprawna
  odpowiedź jest kobaltowa z dopiskiem „poprawna”, błędna ma koralowy obrys i
  dopisek „wybrana”.

### Navigation
- **Header:** marka w kolumnach 1–2, kotwice sekcji w kolumnach 3–9 (tylko od
  1100 px) i `btn--small` z CTA diagnozy (od 700 px). Na mobile jest tylko
  marka. Hover podkreśla link. Bieżąca strona ma dolną linię
  (`aria-current="page"`).
- **Footer** (wspólny dla wszystkich stron): marka, kotwice sekcji, linki
  podstron zaufania i linki prawne. Grotesk 500 .9375rem. Jedno źródło to
  `site-footer.mjs`. Skrypt wpisuje statyczny HTML do każdej strony
  (`npm run footer`), więc stopka działa bez JavaScriptu. Test
  `site-footer.test.mjs` sprawdza, czy żadna strona nie ma nieaktualnej
  stopki.
- **Znak marki:** otwarty łuk ¾ okręgu w kolorze tekstu z kobaltowym punktem
  w środku. Wordmark to „egzaminy” w wadze 800 i „.net” w `ink-2`.
  Favicona (`favicon.svg`) to ten sam znak na papierowym kwadracie z
  zaokrągleniem, żeby był czytelny także na ciemnym pasku kart.

### Lists
- **`.list`** to jedyny wzorzec listy w prozie (`ul` = disc, `ol` = decimal,
  wcięcie 1.35em, odstęp .35em). Globalny reset zostaje, więc w prozie
  **zawsze** dodajemy `class="list"`.
- **`.ticks`** to listy korzyści i planów: krótka kreska zamiast punktora, a
  w Premium kreski i separatory są przerywane.

### Wizualizacje danych (signature)
- **Pierścień wyniku:** kobaltowy łuk 11 px na cienkim torze `rule`, 50
  znaczników (co piąty dłuższy), punkt końcowy, liczba w środku i podpis
  „orientacyjny poziom przygotowania”. Zawsze ma tag demo i dopisek, że to
  nie prognoza wyniku egzaminacyjnego.
- **Paski obszarów:** 6 px, promień `bar`, kolor stanu na tle tuszu z
  kryciem 9%, a obok nazwa i %.
- **Glify stanu:** `good` to pełne kobaltowe koło, `mid` to koło z obrysem
  ochry wypełnione w połowie, `rep` to pusty koralowy okrąg. Jedyne
  etykiety stanów to „Dobrze poszło”, „Warto utrwalić” i „Warto powtórzyć”.
- **Mapa zależności:** łuki pokazują relację, a nie procent. Powrót do podstaw
  jest zawsze koralową linią przerywaną ze strzałką. Mapa pokazuje
  **zależności**, a pierścień i paski pokazują **poziomy**. Nie łączymy tych
  obrazów w jeden.
- Każda wizualizacja ma alternatywę tekstową (`sr-only`, `aria-label` albo
  `figcaption`).

### Ilustracje figuratywne
Postaci ucznia i rodzica oraz sceny biurka i planu nauki są częścią
systemu. Rysujemy je według skilla `.cursor/skills/illustration-direction/`
w palecie tusz, kobalt i jasny kobalt; skóra ma kolor tła. Wspierają sekcje,
ale nie zastępują okazów produktu. Wzorzec:
`prototype/homepage-illustrated/illustrations/`.

### Ruch
- Pierścień rysuje się raz (1.1 s) po wejściu w widok, a punkt końcowy
  pojawia się po 0.9 s. Okrąg końcowego CTA odtwarza animację przy każdym
  wejściu w widok.
- Hover zmienia tło w .15 s i przesuwa kropkę przycisku.
- Mapa: punkt krąży po pętli powrotu (7 s) i to jedyna ciągła animacja.
- **Stan faktyczny (2026-12-06):** globalne wyłączenie animacji przy
  `prefers-reduced-motion` jest zdjęte na czas testów prototypu (decyzja z
  2026-11-17). Trzeba je przywrócić przed publikacją
  (`LAUNCH-CHECKLIST.md`).

### Dostępność
Na stronie jest skip link „Przejdź do treści” i jeden H1. Sekcje to `section`
z `aria-labelledby`. Focus to `3px solid` kobalt z offsetem 3 px (na granacie
papier). Podpowiedzi mają `aria-live="polite"`. Węzły mapy można wybrać z
klawiatury, a dekoracyjne SVG mają `aria-hidden`. Na telefonie cele dotyku
mają co najmniej 44 px. Render sprawdzamy w szerokościach około 1440, 1000
i 390 px.

## Do's and Don'ts

### Do:
- **Do** buduj każdy nowy widok publiczny na `prototype/homepage-illustrated/styles.css`: na tych tokenach, tej siatce i tych komponentach. Brakujący komponent najpierw dodaj do systemu (CSS i ten plik), a dopiero potem go użyj.
- **Do** dawaj każdej sekcji indeks z numerem i glifem oraz separator 1 px `rule`.
- **Do** rozróżniaj stan umiejętności kształtem, tekstem i procentem, nigdy samym kolorem.
- **Do** oznaczaj każde dane demonstracyjne tagiem „Przykład — dane demonstracyjne”.
- **Do** w prozie używaj wyłącznie `.list`.
- **Do** zapewnij, że każda informacja jest dostępna bez ruchu i bez hovera.

### Don't:
- **Don't** wprowadzaj nowych kolorów, fontów, promieni, cieni ani teł sekcji bez decyzji zapisanej w tym pliku.
- **Don't** używaj cieni, gradientów dekoracyjnych, glassmorphismu, zdjęć stockowych, maskotek ani emoji.
- **Don't** używaj kobaltu do dekoracji ani ochry i koralu jako koloru tekstu na papierze.
- **Don't** dodawaj drugiej ciemnej płaszczyzny ani kolorowych teł sekcji.
- **Don't** buduj rzędów identycznych kart z ikonami.
- **Don't** używaj zieleni, żółci i czerwieni z ekranu aplikacji ani jego etykiet („do powtórki”, „Gotowość”) jako stanów.
- **Don't** łącz mapy zależności z pierścieniem i paskami poziomów w jeden obraz.
- **Don't** używaj wersalików poza etykietami ani wag poniżej 400.
