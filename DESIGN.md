---
name: egzaminy.net
description: '„Plansza: punkt, linia, okrąg”: plansza dydaktyczna złożona jak artykuł, tusz na ciepłym papierze, kobalt do działania i musztarda w grafice.'
colors:
  paper: "#F3F0E8"
  raised: "#FBFAF6"
  paper-2: "#E8E3D6"
  ink: "#16181D"
  ink-2: "#4A4E57"
  rule: "#CDC8BD"
  cobalt: "#1C3F94"
  cobalt-30: "#B2BBCF"
  cobalt-10: "#DEDEE0"
  cobalt-deep: "#142E6E"
  mustard: "#E0B04A"
  mustard-30: "#EDDDB9"
  coral: "#D9573A"
  coral-ink: "#B03C22"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.375rem, 1.35rem + 3.2vw, 4rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.025em"
    fontVariation: "\"opsz\" 60"
  headline:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.9rem, 1.3rem + 2vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.02em"
    fontVariation: "\"opsz\" 60"
  headline-xl:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.25rem, 1.2rem + 3.6vw, 4.6rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.022em"
    fontVariation: "\"opsz\" 60"
  title:
    fontFamily: "Noto Sans, Segoe UI, Arial, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.25
  lead:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontFamily: "Noto Sans, Segoe UI, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.4
  button:
    fontFamily: "Noto Sans, Segoe UI, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.2
  subtitle:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.15
  label:
    fontFamily: "Noto Sans, Segoe UI, Arial, sans-serif"
    fontSize: ".875rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: ".05em"
  numeral:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "clamp(4.5rem, 3rem + 5vw, 7rem)"
    fontWeight: 600
    lineHeight: 0.9
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
rounded:
  focus: "2px"
  control: "3px"
  circle: "50%"
spacing:
  margin: "clamp(20px, 2.8vw, 40px)"
  gutter: "clamp(16px, 1.7vw, 24px)"
  section: "clamp(72px, 8.5vw, 132px)"
  part-gap: "clamp(40px, 5vw, 88px)"
  part-top: "clamp(28px, 3vw, 44px)"
  container: "1440px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.raised}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "16px 24px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-deep}"
    textColor: "{colors.raised}"
  button-primary-small:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.raised}"
    rounded: "{rounded.control}"
    padding: "12px 16px"
  button-primary-large:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.raised}"
    rounded: "{rounded.control}"
    padding: "24px 24px 24px 32px"
  button-on-cobalt:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.cobalt}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "24px 24px 24px 32px"
  button-on-cobalt-hover:
    backgroundColor: "{colors.cobalt-30}"
    textColor: "{colors.cobalt}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.raised}"
    rounded: "{rounded.control}"
    padding: "16px 24px"
  link-button:
    textColor: "{colors.cobalt}"
    height: "44px"
  arrow-link:
    textColor: "{colors.cobalt}"
    typography: "{typography.button}"
  arrow-link-hover:
    textColor: "{colors.cobalt-deep}"
  tag:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "4px 8px"
  callout:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.raised}"
    rounded: "{rounded.circle}"
    size: "30px"
  sheet:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  task-card:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "clamp(20px, 3vw, 40px)"
  answer-option:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 16px"
    height: "56px"
  result-card:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "32px 24px"
  map-plane:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  closing-plane:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.raised}"
  phone-dock:
    backgroundColor: "{colors.paper}"
    padding: "12px 20px"
---

# Design System: egzaminy.net

> **Status:** główny dokument systemu wizualnego publicznych widoków egzaminy.net.
> Od 2026-12-07 opisuje wariant „plansza” strony głównej
> (`prototype/homepage-plansza/`). Poprzedni system „Punkt, linia, okrąg”
> (z kolumną indeksu) jest w archiwum:
> `docs/design/archive/DESIGN-punkt-linia-okrag-2026-12-07.md`
> (sidecar: `design-punkt-linia-okrag-2026-12-07.json`).
>
> **Hierarchia źródeł:** implementacja referencyjna
> `prototype/homepage-plansza/` (`styles.css`: tokeny w `:root`, układ strony i
> komponenty wspólne; `home.css`: okazy strony głównej) → ten plik →
> `docs/design/design-direction.md`. Jeśli prototyp i ten plik się różnią,
> rozstrzyga prototyp, a różnicę trzeba zgłosić i poprawić tutaj.
> **Zmiana kierunku wizualnego:** najpierw aktualizujemy ten plik i dodajemy
> wpis w `decisions.md`, dopiero potem zmieniamy kod.

## Overview

**Creative North Star: "Plansza: punkt, linia, okrąg"**

Strona wygląda jak plansza dydaktyczna złożona w układzie artykułu. Każda
sekcja zaczyna się cienką linią tuszu; po lewej stoi szeryfowy nagłówek, po
prawej treść: schemat, okaz produktu, lista albo odpowiedź. Na ciepłym
papierze pracują trzy kolory o rozdzielonych rolach: tusz niesie tekst i
rysunek, kobalt działanie i stan, musztarda akcent wewnątrz grafiki.
Geometria zostaje z poprzedniego systemu: każda forma to **punkt** (start,
stan umiejętności, krok), **linia** (proces, droga, zależność) albo
**okrąg** (wynik, cel). Schematy rysujemy grubą linią tuszu, jak na
szkolnej planszy, a figuratywne ilustracje ucznia i rodzica mają tę samą
grubość linii i tę samą paletę.

Ton ma być rzetelny i spokojny. Rodzic ma pomyśleć: „to przemyślane
narzędzie; wiem, co dostanę i co zrobić dalej”. Uczeń: „to nie szkolny
formularz ani gra dla dzieci”. Układ pochodzi z
`prototype/homepage-conversion/warianty/plansza-2/`; strukturę i treść
okazów nadal opieramy na ekranach produktu (`wynik_diagnozy.png`,
`egzaminy.net - przykladowe zadanie.png`).

**Zasięg:** system opisuje stronę główną wariantu „plansza” oraz
`zakres-materialu/` i `o-nas/`, które od 2026-12-13 mają ten sam układ
(zob. Layout). Header, stopka, stopnie pisma, przyciski i tagi są wspólne dla
wszystkich podstron (`styles.css`). Strony prawne mają własny układ
dokumentu z kolumną indeksu, a `diagnoza/` jeszcze **stary układ**. `prototype/homepage-illustrated/` w
całości używa archiwalnego systemu. Odrzucony kierunek v3.0 „Warm Editorial
Learning” (archiwum: `docs/design/archive/`) nadal nie wraca.

**Key Characteristics:**
- sekcja jako fragment artykułu: linia tuszu, nagłówek 4/12, treść 8/12;
- tusz na ciepłym papierze; kobalt to działanie i stan, musztarda tylko w grafice;
- geometria punktu, linii i okręgu, w której każdy kształt coś znaczy;
- dwa kroje: szeryf do nagłówków, czytania i dużych liczb, Noto Sans do zadań, kontrolek i etykiet;
- płasko, bez cieni; narożniki 3 px na kontrolkach, koła tylko dla punktów;
- dwie kolorowe płaszczyzny: mapa w tuszu (jedyna ciemna) i kobaltowe zamknięcie;
- okazy produktu (zadanie, wynik diagnozy) zamiast kart z ikonami;
- figuratywne ilustracje w tuszu i kobalcie z akcentem musztardy, bez maskotek i stocku.

## Colors

Paleta jest papierowa i atramentowa, z dwoma kolorami o twardo rozdzielonych
rolach. Kobalt działa, musztarda podkreśla w grafice, koral ostrzega.

Kolory mają dwie warstwy (od 2026-12-13): **14 kolorów bazowych** i **role**.
Komponent bierze kolor z roli. Rola ma inną wartość na każdym z trzech teł,
więc komponent nie potrzebuje wyjątków na mapie ani w zamknięciu.

### Role

| Rola | Papier (`:root`) | Tusz (`.map`) | Kobalt (`.final`) |
|---|---|---|---|
| `--text` | `ink` | `paper` | `raised` |
| `--text-2` | `ink-2` | `rule` | `raised` |
| `--line` (separator) | `rule` | papier 20% | `cobalt-30` |
| `--line-strong` (linia ze znaczeniem) | `ink` | papier 40% | `raised` |
| `--action` (link, przycisk) | `cobalt` | `cobalt-30` | `raised` |
| `--action-hover` | `cobalt-deep` | `paper` | `cobalt-30` |
| `--on-action` (tekst na przycisku) | `raised` | `ink` | `cobalt` |
| `--focus` | `cobalt` | `paper` | `raised` |
| `--choice` (wybrana odpowiedź i klucz pod kursorem, z obrysem `--action`) | `cobalt-10` | – | – |
| `--c-good` | `cobalt` | `cobalt-30` | – |
| `--c-mid` + `--c-mid-edge` | `mustard` + `ink` | `mustard` + `mustard` | – |
| `--c-rep` | `coral` | `coral` | – |
| `--strong` / `--strong-hover` (klucz wybranej odpowiedzi, `btn--ink`) | `ink` / `ink-2` | – | – |
| `--emphasis` / `--emphasis-soft` (druga część H1, duże liczby, numery) | `cobalt` / `cobalt-30` | – | – |
| `--error` (tekst błędu) | `coral-ink` | – | – |

„–” znaczy, że tej roli na tym tle nie używamy. Jeśli będzie potrzebna,
najpierw ustaw jej wartość w bloku „Planes” w `styles.css`.

### Primary
- **Kobalt ultramarynowy** (`cobalt`): działanie i stan. CTA, linki, focus,
  druga część H1, numerowane objaśnienia, stan „Dobrze poszło”, poprawna
  odpowiedź, wybrane dni w widoku rodzica. Od 2026-12-13
  `#1C3F94` (wcześniej `#2847A6`): ciemniejszy i spokojniejszy, żeby
  musztarda była najjaśniejszym akcentem.
- **Głęboki kobalt** (`cobalt-deep`): hover przycisków i `arrow-link` na papierze.
- **Jasny kobalt** (`cobalt-30`): 30% kobaltu spłaszczone na papier (kryjący
  hex). Wypełnienia ilustracji, dwie pierwsze podpowiedzi, działanie i
  „Dobrze poszło” na tuszu, hover na kobalcie.
- **Najjaśniejszy kobalt** (`cobalt-10`): 10% kobaltu na papierze, kryjący hex.
  Tylko tło wybranej odpowiedzi i klucza pod kursorem.

### Secondary
- **Musztarda** (`mustard`): akcent wyłącznie w grafice. Znaczy cztery
  rzeczy: stan „Warto utrwalić”, punkt startu (pierwszy krok drabinki i
  łańcucha, węzeł podstaw w schemacie, początek linii trendu, punkt na tarczy
  zamknięcia),
  akcenty wewnątrz schematów i ilustracji (słupki, gwiazdki) oraz pas
  markera pod drugą częścią H1 (w odcieniu `mustard-30`). Na płaszczyźnie
  w tuszu i kobaltowej używamy tego samego tonu.
- **Jasna musztarda** (`mustard-30`): pas markera w H1, kryjący hex.

### Tertiary
- **Koral** (`coral`): stan „Warto powtórzyć”, pętla powrotu do podstaw
  (linia przerywana), obrys błędnej odpowiedzi, tagi tematów do pracy w
  widoku rodzica (obrys przerywany). Tylko grafika.
- **Koral do tekstu** (`coral-ink`): tekst przy błędnej odpowiedzi i
  komunikat zadania.

### Neutral
- **Papier** (`paper`): tło strony, sticky headera i paska CTA na telefonie.
- **Podniesiony papier** (`raised`): okazy produktu (karta zadania, karta
  wyniku), tło tagów i wnętrze tarcz schematu; tekst i przycisk na kobalcie.
  Czystej bieli nie używamy.
- **Papier drugi** (`paper-2`): tor tarcz, pasków podpowiedzi i pasków obszarów;
  hover w menu.
- **Tusz** (`ink`): tekst, linie sekcji, linie i obrysy schematów,
  `btn--ink`.
- **Tusz drugorzędny** (`ink-2`): leady części, opisy, metadane, „.net”,
  etykieta przedmiotu przy logo.
- **Linia** (`rule`): separatory wierszy, obrys opcji, osie. Na papierze nigdy tekst; na
  tuszu tekst drugorzędny.
- **Płaszczyzna w tuszu** (tło `ink`): jedyna ciemna płaszczyzna (mapa
  na stronie głównej). Nie ma własnych kolorów, tylko
  role z tabeli wyżej.

**Kontrast WCAG** (policzony 2026-12-07, kobalt 2026-12-13): ink/paper 15.6 · ink-2/paper 7.3 ·
cobalt/paper 8.4 · raised/cobalt 9.2 · cobalt-30/cobalt 5.0 ·
coral-ink/paper 5.3 · coral-ink/raised 5.7 · paper/ink 15.6 · cobalt-30/ink 9.2 ·
rule/ink 10.7 · ink/mustard-30 13.2 · cobalt/mustard-30 7.1 ·
ink/cobalt-10 13.2 · cobalt/cobalt-10 7.1.
Grafika: coral/paper 3.4, coral/raised 3.7, papier 40%/ink 3.5, mustard/ink 8.9, coral/ink 4.6, mustard/cobalt 4.8;
**mustard/paper tylko 1.8**, dlatego musztarda na papierze zawsze ma obrys
tuszem.

### Named Rules
**The Action Colour Rule.** Kobalt oznacza działanie albo stan („Dobrze
poszło”, poprawna odpowiedź, wybrany dzień). Nigdy nie jest dekoracją.
**The Mustard Is Graphic Rule.** Musztarda żyje w grafice: stan „utrwalić”,
punkt startu, akcent schematu lub ilustracji, marker H1. Nigdy nie jest
stanem UI (wybrana odpowiedź, panel, pełny dostęp, przycisk, tło sekcji).
**The Ink Outline Rule.** Musztardowy kształt na papierze ma obrys tuszem
(2–2.5 px); sam kolor nie przenosi informacji.
**The Graphic-Only Rule.** Musztarda (`mustard`) i koral (`coral`) nie są
kolorem tekstu na papierze; do tekstu błędu służy `coral-ink`,
a musztardowego tekstu nie ma.
`rule` nigdy nie jest tekstem na papierze ani jedynym nośnikiem informacji.
**The Opaque Tint Rule.** Jasne odcienie (`cobalt-30`, `cobalt-10`, `mustard-30`) to
kryjące hexy spłaszczone na papier, a nie przezroczystości. Przezroczystym
kolorem są tylko dwie linie na tuszu (papier 20% i 40%). Krycie elementu
(`opacity`) służy stanom i podziałce tarczy, nie tworzeniu odcieni.
**The Fourteen Colours Rule.** Na stronie są tylko kolory z listy na
początku tego pliku. Komponenty używają ról; bezpośrednio z bazy korzystają
trzy powierzchnie (`paper`, `raised`, `paper-2`) oraz rysunki: schematy,
diagramy i ilustracje. Nowy kolor dodajemy dopiero, gdy żaden z 14 nie
pasuje, po decyzji właściciela zapisanej w `decisions.md`. Jedyny wyjątek to
tło `.todo-fill` (`#F0C4B6`), które znika przed publikacją.

## Typography

**Display Font:** Source Serif 4 (z Georgia, Times New Roman)
**Body Font:** Source Serif 4
**UI Font:** Noto Sans (z Segoe UI, Arial)
**Znaki matematyczne:** Noto Sans Math, dopełnia oba kroje i nie jest osobnym głosem

Wszystkie fonty są hostowane lokalnie (`fonts/`, `fonts.css`), bez CDN.

**Character:** Szeryf w wadze 600 z optycznym rozmiarem 60 daje nagłówkom
głos podręcznika, w wadze 400 niesie tekst do czytania, a w dużych liczbach
jest wynikiem, na który się patrzy. Noto Sans obsługuje interfejs, małe
nagłówki, etykiety i treść zadań: ma wszystkie polskie litery i cyfry tej
samej szerokości. Wagi są dwie: 400 i 600.

Znak słowny „egzaminy.net” to rysunek SVG (`.brand__name`, kontury Barlow
Condensed 600), nie tekst, więc nie potrzebuje własnego fontu.

### Hierarchy
- **Display** (H1, jeden na stronę): dwa bloki; drugi kobaltowy z pasem
  markera `mustard-30` (68–94% wysokości linii). `text-wrap: balance`.
- **Headline** (H2 części, max 18ch): nagłówek lewej kolumny.
- **Headline XL** (`.h2--xl`): tylko kobaltowe zamknięcie.
- **Title** (Noto Sans 600): pytania FAQ, pytania widoku rodzica, punkty,
  zasady, pytanie zadania, nazwy działów, lead planu.
- **Subtitle** (Source Serif 4 600): podtytuł w części i werdykt przy wyniku.
- **Lead** (max 34–38rem, w `ink-2` w hero i częściach): akapit pod
  nagłówkiem. Dek części ma rozmiar Body i max 30rem.
- **Body**: domyślny krój `body`. Rytm akapitów:
  `p:not(:last-of-type) { margin-bottom: 1rem }`. Pogrubienie w prozie to
  `strong` w wadze 600 i kolorze akapitu: początek punktu („Dane techniczne:”)
  albo jedno kluczowe zdanie. Nie zastępuje nagłówka.
- **UI** (Noto Sans 400): nawigacja, stopka, notki pod CTA, podpowiedzi i
  wyjaśnienia w zadaniu.
- **Label** (Noto Sans 600, min. 14 px): podpisy figur, tagi, kroki
  drabinki, nazwy grup i planów, przedmiot przy logo. Zwykłe litery;
  wersaliki według The Short Capitals Rule.
- **Numeral** (Source Serif 4 600, `tabular-nums`): liczba, która jest
  wynikiem: „0 zł” do 7rem, „55%” w tarczach, „15 min”, „+2%”. Liczby
  obsługowe (numery objaśnień, wartości opcji, dni tygodnia, procenty
  obszarów) są w Noto Sans.

### Skala
Rozmiar, krój i odstęp liter w etykiecie bierzemy z tokenów. Kroje: `--serif` i
`--sans`.

| Token | Rozmiar | Gdzie |
|---|---|---|
| `--fs-label` | .875rem (14 px) | etykiety, tagi, podpisy rysunków, „wkrótce”; najmniejszy rozmiar tekstu |
| `--fs-ui` | 1rem (16 px) | interfejs i wszystko w boksach i rysunkach: nawigacja, przyciski, dopiski, stopka, legendy, podpowiedzi, nazwy obszarów |
| `--fs-text` | 1.125rem (18 px) | tekst do czytania szeryfem: akapity, dek, opisy w listach, odpowiedzi FAQ |
| `--fs-title` | 1.375rem (22 px) | Title: pytania, zasady, nazwy działów, lead planu, wartość odpowiedzi, podpis schematu, logo |
| `--fs-lead` | 1.375rem (22 px), poniżej 700 px 1.125rem | Lead |
| `--fs-subtitle` | 1.75rem (28 px) | szeryfowy podtytuł w części, werdykt |
| `--fs-headline` | 1.9–3rem | Headline |
| `--fs-headline-xl` | 2.25–4.6rem | Headline XL |
| `--fs-display` | 2.375–4rem | Display |
| `--fs-numeral` | 4.5–7rem | Numeral |

Stałych stopni jest pięć: 14, 16, 18, 22 i 28 px. Nie dodajemy rozmiaru
pomiędzy nimi. Gdy element ma się wyróżnić w tym samym stopniu, zmieniamy wagę,
krój, kolor albo odstęp (duży przycisk ma większy padding, nie większy tekst).
16 i 18 px nie konkurują: 16 to głównie Noto Sans, 18 to Source Serif, który ma
niższe małe litery, więc oba wyglądają na podobnej wielkości. Szeryf w boksie ma
16 px, poza boksem 18. Pilnuje tego `tokens.test.mjs`.

Odstęp liter w wersalikach: `--ls-label` (.05em). Tekst w SVG ma rozmiar w jednostkach rysunku, dobrany tak, żeby na
ekranie miał co najmniej 14 px. Poza skalą są tylko trzy liczby: „55%” w tarczy,
liczby w odpowiedziach dla ucznia (2.75rem) i numer wersji prototypu.

### Named Rules
**The No Full Stop Rule.** Nagłówek nie kończy się kropką. Dotyczy H1–H6 i
tytułów na listach (zasady, FAQ, paragrafy). Gdy nagłówek ma dwa zdania, kropka
stoi tylko między nimi: „Zacznij od diagnozy. Resztę zaplanujemy krok po
kroku”. Znak zapytania zostaje. Pilnuje tego `layout.test.mjs`.
**The Two Voices Rule.** Szeryfem strona mówi do czytelnika (nagłówki,
akapity, duże liczby), a w Noto Sans uczeń i rodzic działają (zadanie,
kontrolki, etykiety). Trzeciego kroju nie dodajemy.
**The Label Floor Rule.** Etykieta ma co najmniej 14 px (`.875rem`).
**The Short Capitals Rule.** Wersaliki tylko w etykiecie 14 px do trzech słów
(„Jak działa pomoc”, „Wynik diagnozy”, „Wkrótce”). Dłuższy podpis, zdanie i
wszystko od 16 px ma zwykłe litery: na telefonie wersaliki łamią się na dwa
wiersze i czyta się je wolniej.
**The No Kicker Rule.** Nad nagłówkami nie ma etykiet-kickerów. Przedmiot i
rok egzaminu („Matematyka · Egzamin ósmoklasisty 2027”) stoją przy logo w
headerze, na każdej szerokości.

## Layout

Wszystkie strony poza dokumentami prawnymi mają jeden układ. Wzorcem jest strona główna, a
`zakres-materialu/` i `o-nas/` są z tych samych klocków. Klocki są w
`styles.css` (blok „Page layout”), a test `layout.test.mjs` pilnuje, żeby
strona ich nie zmieniała.

### Układ strony

Strona to zawsze trzy rzeczy w tej kolejności:

| Klocek | Ile | Co to jest | Górna krawędź |
|---|---|---|---|
| `.opening` | 1, pierwszy | otwarcie: H1, lead, obok akcja, schemat albo zdjęcie | bez linii |
| `.part` | dowolnie | część: nagłówek i treść | linia 1 px `ink` od marginesu do marginesu |
| `.final` | 1, ostatni | kobaltowe zamknięcie z przyciskiem diagnozy | zmiana tła |

Nad nimi stoi wspólny header, pod nimi wspólna stopka.

```html
<section class="opening">
  <div class="wrap opening__split"><h1 class="h1">…</h1> <div>lead</div> <div class="cta">…</div></div>
</section>

<section class="part" id="…" aria-labelledby="…">
  <div class="wrap part__grid">
    <header class="part__head"><h2 class="h2 part__title">…</h2> <p class="part__dek">…</p></header>
    <div class="part__body">…</div>
  </div>
</section>

<section class="sec final"><div class="wrap grid"><div class="final__copy">…</div></div></section>
```

### Kolumny

- **Kontener** (`.wrap`) ma maksymalnie `--container` (1440 px) i margines
  `--margin`.
- **Od 960 px** obowiązuje jedna oś: lewa kolumna 4/12, prawa 8/12
  (`--axis`), między nimi `--part-gap`. Lewa krawędź prawej kolumny jest w tym samym miejscu w
  każdej części i w otwarciu podstrony.
- **Poniżej 960 px** jest jedna kolumna, w kolejności z HTML: nagłówek, potem
  treść. Na stronie głównej w zadaniu i wyniku treść idzie przed dodatkiem.
- **Stopka i zamknięcie** stoją na siatce 12 kolumn (`.wrap.grid`, od 700 px,
  odstęp `--gutter`). Linki stopki od 1100 px zaczynają się w kolumnie 5.
  Header jest jednym wierszem (flex): logo, nawigacja, przycisk.

### Co stoi gdzie

| Miejsce | Klasa | Co tam wkładamy |
|---|---|---|
| Lewa kolumna | `part__head` | H2 (max 18ch), pod nim opcjonalny dek, do dwóch krótkich akapitów. Bez numeru, etykiety i glifu. |
| Lewa kolumna, niżej | `part__aside` | dodatek: drabinka pomocy, ilustracja |
| Prawa kolumna | `part__body` | tekst, lista, okaz, przycisk |
| Cała szerokość | `part__full` | jeden duży okaz, którego dwie połowy trzeba widzieć razem |
| Rysunek w tekście | `part__figure` | figura z podpisem, max 40rem, 48 px pod tekstem |
| Koniec części | `part__next` | jeden link dalej, 48 px pod treścią |

Tekst nie wypełnia całej prawej kolumny: akapit ma max 38rem (`--max-lead`),
opis w liście 34rem (`--max-text`), figura, tytuł i dopisek 40rem
(`--max-wide`). Linie wierszy idą do jej prawej krawędzi.

### Otwarcie

- **Strona główna** (`opening__grid`): kopia i schemat. Od 1080 px
  `6fr | 5fr` z odstępem clamp(40px, 5vw, 80px); poniżej schemat stoi pod
  kopią.
- **Podstrona** (`opening__split`): H1 na całą szerokość, pod nim 4/12 lead i
  8/12 jedna rzecz: akcja (`.cta`, jak na `/zakres-materialu/`) albo zdjęcie
  (`.photo`, jak na `/o-nas/`). Górna krawędź prawej rzeczy równa się z
  pierwszym wierszem leadu.

### Długie części

Gdy treść jest wyższa niż ekran, a w lewej kolumnie nie ma dodatku, nagłówek
dostaje `part__head--stick`: od 960 px zostaje na ekranie 112 px od góry (`--stick-top`), aż
część się skończy. Części krótsze i te z dodatkiem tego nie mają.

### Płaszczyzny

- Tło zmieniają tylko dwie płaszczyzny: **tusz** (najwyżej jedna na stronie:
  mapa na stronie głównej) i
  **kobalt** (zamknięcie). Pełnoszeroka płaszczyzna nie ma linii na górze, bo
  sama jest separatorem.
- **Zamknięcie** ma kopię w kolumnach 1–7, a od 1100 px 1–6. Po prawej stoi
  jeden rysunek: tarcza wychodząca za krawędź (strona główna, `/o-nas/`) albo
  rysunek z tematu strony (pierścienie działów na `/zakres-materialu/`).

### Odstępy i linie

- Pod częścią jest `--section`, pod linią części `--part-top`, między nagłówkiem a
  treścią w jednej kolumnie 32 px. Strona nie ustawia własnych odstępów między
  częściami.
- Wiersze w części oddziela linia 1 px `rule`. Lista otwierająca część (FAQ,
  zasady) nie ma linii nad pierwszym wierszem, bo wystarcza linia części.
- **Header** jest sticky na papierze z dolną linią `rule` (min. 68 px), więc
  skok do sekcji zatrzymuje się 84 px od góry (`--anchor-top`).
- **Skala odstępów** wewnątrz części i komponentów: `--space-4`, `--space-8`,
  `--space-12`, `--space-16`, `--space-24`, `--space-32`, `--space-48`,
  `--space-64` (liczba w nazwie to piksele). Nie dodajemy wartości pomiędzy. Każdy margines, padding i odstęp siatki
  bierze wartość ze skali; pilnuje tego `tokens.test.mjs`. Wyjątkiem jest
  liczba, która ustawia element względem rysunku (np. tekst obok gałęzi
  drzewka); lista wyjątków jest w teście.

### Szerokości

| Od | Co się zmienia |
|---|---|
| 700 px | siatka 12 kolumn, przycisk w headerze, koniec paska na telefonie, wynik jako tarcza i obszary obok siebie, kroki bezpłatnego planu obok siebie |
| **960 px** | **układ 4/8: części i otwarcie podstrony** |
| 1080 px | kopia i schemat obok siebie na stronie głównej |
| 1100 px | linki w headerze podstron, mapa w poziomie |
| 1280 px | pytanie i odpowiedzi w zadaniu mają max 40rem |
| 1440 px | linki w headerze strony głównej |

Media queries nie czytają zmiennych CSS, więc szerokości wpisujemy liczbą, ale
tylko z tej tabeli. Górna granica to próg minus 1 px (`max-width: 959px`).
Progi spoza tabeli (359, 420 i 1239 px) są drobnymi poprawkami jednego
elementu.

### Arkusze i tokeny

| Plik | Co w nim jest |
|---|---|
| `fonts.css` | lokalne kroje |
| `styles.css` | tokeny (`:root`), układ strony, komponenty wspólne; ładuje go każda strona |
| `home.css` | okazy strony głównej, w kolejności sekcji |
| `<podstrona>/styles.css` | tylko wnętrze własnych okazów i rysunków |

- **Zwykły CSS, bez SCSS i bez budowania.** Role kolorów zmieniają wartość na
  tuszu i kobalcie w przeglądarce; zmienne SCSS tego nie potrafią.
- **Trzy warstwy:** wartość bazowa (`--cobalt`) → rola (`--action`) →
  komponent (`.btn`). Komponent nie sięga po wartość bazową, gdy jest rola.
- **Token ma każda wartość, która ma stałe znaczenie:** kolor, stopień pisma, odstęp
  ze skali, linia, narożnik, szerokość tekstu, czas ruchu. Wymiar jednego
  rysunku zostaje liczbą przy tym rysunku.
- **Zmienna lokalna** (`--how-w`, `--ring`) stoi na komponencie, nie w `:root`.
- **Reguła stoi raz.** Nie dopisujemy poprawek na końcu pliku ani `!important`;
  zmieniamy regułę komponentu. Nieużywane klasy usuwamy.
- **Interakcja:** cel dotyku `--tap` (44 px), zmiana koloru `--t-fast` (.15 s),
  ruch `--t-move` (.2 s), wejście elementu `--ease-out`. Kolejność warstw:
  `--z-header` 30, `--z-menu` 31, `--z-dock` 40, `--z-skip` 41 (link „Przejdź
  do treści” leży nad nagłówkiem).

Pilnuje tego `tokens.test.mjs`: kolory, stopnie pisma, odstępy układu i narożniki w
nagłówku tego pliku muszą być równe `:root`, a w arkuszach nie może być nieużywanych
klas i zmiennych ani wartości wpisanych obok tokenu. Nowy token dodajemy w obu
miejscach.

### Nowa podstrona

1. Złóż ją z `.opening`, `.part` i `.final`; wspólny header i stopka
   (`npm run footer`).
2. Arkusz strony zawiera tylko to, co dotyczy jej własnych rysunków. Bez
   kolumn, odstępów części, linii, kolorów i krojów.
3. Dopisz stronę do `layout.test.mjs` i `tokens.test.mjs`, potem uruchom
   `npm test`.
4. Sprawdź render przy 390, 960 i 1440 px obok strony głównej.

### Dokument prawny

`/polityka-prywatnosci/` i `/regulamin/` mają osobny układ, zatwierdzony przez
właściciela 2026-12-13. Nie przebudowujemy ich na części 4/8.

- **Kolumna indeksu** (`.idx`, kolumny 1–2 od 1100 px): numer, etykieta
  „Dokument prawny” i glif. Obok pionowa linia 1 px `rule` (`.ruled`). Niżej
  ten sam podpis stoi w jednym wierszu nad H1.
- **Treść** od kolumny 3: H1, notka o wersji roboczej i paragrafy jako
  `dl.qa.rows`. Od 700 px tytuł paragrafu stoi po lewej, a tekst po prawej
  (max 38rem); niżej jeden pod drugim.
- **Typografia i kolory** są wspólne: tytuł paragrafu to Title (Noto Sans 600,
  jak pytania FAQ), tekst to Body w `ink-2`, listy `.list`, braki
  `.todo-fill`. Strony nie mają własnych arkuszy.
- Nie ma kobaltowego zamknięcia ani paska z przyciskiem na telefonie.

Kolumny indeksu używamy tylko w dokumentach prawnych. `/diagnoza/` ma ją do
czasu ekranu startowego (HP-4). Klasa `.split` jest wycofana.

### Named Rules
**The Article Part Rule.** Każda sekcja to linia tuszu, nagłówek po lewej i
treść po prawej. Nie wracamy do kolumny indeksu (wyjątek: dokumenty prawne)
ani nie centrujemy sekcji.
**The One Axis Rule.** Prawa kolumna zaczyna się w tym samym miejscu na każdej
stronie i w każdej części. Wyrównujemy do tej osi, zamiast tworzyć nową.
**The No Card Row Rule.** Nie budujemy rzędów identycznych kart.

## Elevation & Depth

System jest płaski: bez cieni elewacji, gradientów dekoracyjnych i
glassmorphismu. Głębię dają **tonalne warstwy** (papier → raised → tusz
lub kobalt) i **grubość linii**. Grubości to `--w-line` (1 px), `--w-edge`
(1.5 px), `--w-spine` (2 px) i `--w-draw` (3 px). Linie mają stałe znaczenia: 1 px `ink` to
początek części i podkreślenie podpisu figury; 1 px `rule` to separator
wiersza i obrys białego boksu; 1.5 px `ink` to linia wewnątrz boksu (pod
nagłówkiem zadania, nad wyjaśnieniem), nigdy jego krawędź; 2 px `ink` to
obrys małego punktu i linia wiodącego planu; **3 px to każda linia rysunku**
(droga, gałąź drzewka, drabinka, oś kroków, linia trendu, powrót do podstaw),
tej samej grubości na ekranie także wtedy, gdy rysunek się zmniejsza; 2.5 px
`ink` to obrys kształtu w rysunku (węzeł, słupek, zegar, koperta, punkt na
tarczy zamknięcia). **Mały punkt na linii ma 16 px i obrys `ink` 2 px**
(drabinka, łańcuch, trend, drzewko), także gdy jest kobaltowy. Wyjątki:
tor i łuk tarczy oraz gęsta mapa umiejętności na tuszu, która ma cienkie łuki; linia przerywana oznacza „jeszcze
niedostępne” albo „do powtórki”. Trzy wyjątki techniczne z `box-shadow`, wszystkie
bez rozmycia: obrys nieaktywnego `btn--ink`, obrys 3 px wybranej i poprawnej
odpowiedzi oraz papierowa otoczka punktu łańcucha.

### Named Rules
**The Flat Paper Rule.** Powierzchnie leżą na papierze. Wyróżnia je ton i
linia, nigdy cień.
**The One Dark Plane Rule.** Na stronie jest najwyżej jedna ciemna
płaszczyzna (na stronie głównej: mapa umiejętności w tuszu).
**The Two Planes Rule.** Poza papierem strona ma najwyżej dwie kolorowe
płaszczyzny: mapę w tuszu i kobaltowe zamknięcie. Nie dodajemy kolejnych
kolorowych teł sekcji.

## Shapes

Kontrolki i powierzchnie mają małe, stałe narożniki `control` (`--radius`, 3 px):
przyciski, ikona `arrow-link`, tagi, opcje odpowiedzi, każdy biały boks (`.sheet`), dni w
widoku rodzica, tagi tematów, etykieta „wkrótce”. Koło (`circle`) jest zarezerwowane dla **punktów**: klucze
A–D, numerowane objaśnienia, glify stanów, punkty drabinki i łańcucha,
węzły mapy i schematu, tarcze wyniku. Obrys focusa ma `focus` (`--radius-focus`, 2 px). Strzałka
zastąpiła kropkę: przycisk kończy się strzałką, `arrow-link` ma kwadratową
ikonę ze strzałką.

### Named Rules
**The Meaningful Geometry Rule.** Zanim dodasz kształt, odpowiedz, czy to
punkt, linia czy okrąg i co mówi o produkcie. Jeśli nic nie mówi, nie
dodawaj go.
**The Circles Are Points Rule.** Koło znaczy punkt (stan, krok, wynik).
Kontrolka nigdy nie jest pigułką ani kołem.

## Components

### Buttons
- **Główny `.btn`** (`button-primary`): kobaltowy prostokąt z narożnikiem
  3 px, tekst Noto Sans 600 w `raised` i **strzałka** (`.btn__dot` przycięty do
  strzałki 20×14 px), która przy hover przesuwa się o 3 px. Hover
  `cobalt-deep` w .15 s. Na telefonie ma padding 16 px, żeby „Rozpocznij
  bezpłatną diagnozę” mieściło się w jednym wierszu od 360 px. Warianty:
  `--small` (header), `--large` (zamknięcie), `--ink` (czarny, „Sprawdź odpowiedź”, żeby nie
  konkurował z CTA diagnozy; nieaktywny jest przezroczysty z obrysem
  `rule`).
- **Na kobalcie** (`button-on-cobalt`): przycisk w `raised` z kobaltowym
  tekstem, hover `cobalt-30`, focus `raised`. Robią to role, nie osobny styl.
- **`.link-btn`**: kobaltowy tekst z podkreśleniem 1.5 px (offset 4 px),
  min. 44 px wysokości. „Podpowiedź 1/3”, „Spróbuj ponownie”.
- **Hierarchia:** `.btn` prowadzi do diagnozy. `.arrow-link` prowadzi niżej
  na stronie albo na podstronę. Inne akcje nie dostają przycisku.

### Arrow link
Kobaltowy tekst Noto Sans 600 i ikona 34 px z narożnikiem 3 px, **wypełniona
kobaltem w spoczynku**, ze strzałką w kolorze papieru. Hover zmienia kolor na
`cobalt-deep`. `--down` obraca strzałkę o 90° (skok w dół tej samej strony);
strzałka w prawo prowadzi na inną stronę. Na tuszu rolę kobaltu przejmuje
`cobalt-30`, a hover zmienia kolor na papier.

### Chips
- **`.tag`**: etykieta zwykłymi literami na `raised`, obrys `rule`, narożnik
  3 px, tekst `ink-2`. Oznacza dane demonstracyjne („Przykład — dane
  demonstracyjne”, „Schemat · liczby przykładowe”). `--dark` jest
  przezroczysty na granacie.
- **Etykieta „wkrótce”** przy pełnym dostępie: obrys 1 px `ink-2`, narożnik 3 px,
  wersaliki. W legendzie schematu „Pełny dostęp, wkrótce.” to kursywa Noto Sans
  w `ink-2`.
- **Tematy `.chips`**: Noto Sans 600, obrys 1.5 px `rule`,
  narożnik 3 px, tło `paper`. `.chip--start` (musztarda w obrysie tuszem) to
  punkt startu, `.chip--gap` (koralowa linia przerywana) to temat do
  powtórzenia.

### Callout
- **`.call`**: kobaltowe koło 30 px z białą cyfrą Noto Sans. Numeruje
  elementy schematu i jego legendę (1–4). W SVG ten sam punkt łączy cienka
  linia 1.5 px `ink` z miejscem na rysunku.

### Cards / Containers
- **Biały boks `.sheet`**: jedyny wzorzec białej powierzchni: tło `raised`,
  obrys 1 px `rule` taki sam z czterech stron, narożnik 3 px. Bez czarnej
  górnej linii. Komponent dodaje do niego tylko własny padding i siatkę.
  Używają go karta zadania, karta wyniku, okaz metody na
  `/zakres-materialu/`, rozwijane menu i zdjęcie na `/o-nas/`.
- **Zdjęcie `.photo`**: `figure` ze zdjęciem w `.sheet`, kadr 3:2, podpis
  Noto Sans 400 w `ink-2`. Tylko prawdziwe osoby z zespołu.
- **Lista wierszy `.rows`**: linia 1 px `rule` między wierszami i pod ostatnim,
  wiersz 24 px, wariant `--compact` 12 px. Na początku
  części nie ma linii nad pierwszym wierszem. Używają jej zasady, FAQ, strony
  prawne, spis działów i źródła na `/zakres-materialu/`.
- **Wyjaśnienie `.row-note`**: jedna linijka prostym językiem pod oficjalną
  nazwą, Noto Sans 400 `--fs-ui` w `text-2`. Działy i wymagania CKE na
  `/zakres-materialu/`.
- **Fakty `.facts`**: trzy liczby o egzaminie w jednym wierszu, szeryf 600
  `--fs-subtitle`, pod nimi `.fine` ze źródłem. Nad spisem działów na
  `/zakres-materialu/`.
- **Zasady `.principles`**: nazwa Noto Sans 600 `--fs-title`, pod nią jedno–trzy
  zdania w `ink-2`. Strona główna („Dlaczego egzaminy.net?”) i `/o-nas/`.
- **Pasek nagłówka `.sheet__head`**: etykieta po lewej, `.tag` po prawej, linia
  `rule` pod spodem, min. 62 px. Karta wyniku i okaz metody.
- **Drzewko `.tree`** (`.sheet`): etapy szkoły jako dwie gałęzie; opis niżej,
  w „Drzewko”.
- **Grafika „wróć do ułamków”**: te same znaki co schemat w hero (`.route`,
  `.s-node`, `.s-back`, `.s-back-head`), z podpisami tematów i stanów.
- **Karta zadania**: `.sheet`, padding `clamp(20px, 3vw, 40px)`, wypełnia
  kolumnę treści.
- **Karta wyniku**: `.sheet`. Od 700 px dzieli się `5fr | 7fr` (tarcza | obszary) z pionową linią `rule`.
- **Listy definicji** (`dl`, punkty, zasady, FAQ): tytuł Noto Sans 600, opis
  szeryfem w `ink-2`, wiersze oddzielone `rule`. Wszystkie odpowiedzi FAQ
  są widoczne, bez akordeonu.

### Inputs / Fields
- **Opcja odpowiedzi** (`answer-option`): prawdziwe `radio` w `fieldset`,
  obrys 1.5 px `rule`, narożnik 3 px, okrągły klucz A–D,
  wartość Noto Sans 600 `--fs-title`, min. 56 px. Cztery stany różnią się
  więcej niż kolorem:
  - **Pod kursorem** (tylko mysz i tylko odpowiedź, którą można jeszcze
    wybrać; na dotyk w chwili naciśnięcia): cienki obrys `cobalt`, klucz
    `cobalt-10` z kobaltową literą. Tło wiersza się nie zmienia.
  - **Wybrana:** obrys `cobalt` 3 px rosnący do środka, tło `cobalt-10`,
    klucz w tuszu (kobaltowy klucz znaczy „poprawna”).
  - **Poprawna:** obrys `cobalt` 3 px, kobaltowy klucz, znak ✓ i „Poprawna”.
  - **Błędna:** obrys `coral`, tekst `coral-ink`, znak ✕ i „Twoja odpowiedź”.

  Po sprawdzeniu pozostałe odpowiedzi cichną do `ink-2`. Znak to SVG 20 px,
  linia 3 px, i stoi zaraz za wartością. Wiersz nie zmienia wysokości.
  Focus: 3 px kobalt na całym wierszu.
- **Podpowiedzi** (`.hints`): lewa linia 3 px: pierwsza i druga `cobalt-30`,
  trzecia `cobalt`. Etykieta „Podpowiedź n” to Label
  w wersalikach, treść Noto Sans. `aria-live="polite"`.

### Navigation
- **Header** (sticky): znak, rysunek słowa „egzaminy” + „.net” w
  `ink-2`, pod nim przedmiot zwykłymi literami. Nawigacja Noto Sans 400 na stronie
  głównej od 1440 px (Jak to działa?, Wynik diagnozy, Mapa umiejętności, Bezpłatnie
  i pełny dostęp, Najczęstsze pytania), na podstronach od 1100 px; niżej
  hamburger 44 px z tymi samymi linkami. Od 1440 px odstępy po obu stronach
  nawigacji są równe. Od 700 px `btn--small`.
  Link do sekcji widocznej na ekranie (albo do otwartej strony) ma podkreślenie
  1.5 px, także w hamburgerze (`aria-current`, `site-nav.js`). Focus logo
  obejmuje znak razem z tematem pod nim.
- **Pasek CTA na telefonie** (`.dock`, poniżej 700 px): przypięty u dołu
  pełnoszeroki `.btn` na papierze z linią `rule`, wjeżdża w .22 s
  (`cubic-bezier(.2,.8,.2,1)`), szanuje `safe-area-inset-bottom`. Jest
  `aria-hidden` i poza tabulacją, bo duplikuje CTA ze strony. Chowa się przy
  innym CTA diagnozy, przy karcie zadania i przy stopce.
- **Footer** (wspólny dla wszystkich stron): jedno źródło `site-footer.mjs`,
  statyczny HTML wpisywany do stron (`npm run footer`), test
  `site-footer.test.mjs`. Na telefonie linki mają 44 px.
- **Znak marki:** otwarty łuk ¾ okręgu w kolorze tekstu z kobaltowym punktem.

### Schemat (signature)
`figure.scheme` to wspólna rama rysunku: podpis Noto Sans 600 `--fs-title` z linią
`ink`, tag, SVG (max 560 px) i numerowana legenda w HTML, zawsze w jednej
kolumnie. Numery `.s-call` na
rysunku odpowiadają numerom `.call` w legendzie. Używają jej hero strony
głównej i mapa metody na `/o-nas/`. Znaki są wszędzie te same:

| Znak | Klasa | Znaczenie |
|---|---|---|
| linia tuszu 3 px | `.route` | droga, zależność |
| koralowa linia przerywana ze strzałką | `.s-back` | powrót do podstaw |
| linia tuszu 3 px | `.s-edge` | powiązanie tematów, gałąź drzewka |
| kobaltowy węzeł | `.s-node` | temat albo etap na drodze |
| musztardowy węzeł | `.s-node--base` | podstawa, start |
| okrąg z kobaltowym punktem | `.s-goal` + `.s-goal__point` | cel (egzamin); ten sam motyw co w znaku marki |
| pusty koralowy węzeł | `.s-node--rep` | warto powtórzyć |
| pusty węzeł z przerywanym obrysem | `.s-node--next` | następny krok, jeszcze przed dzieckiem |

Podpisy pod węzłami: temat `.s-label`, stan `.s-state`. Przy 360 px i szerzej
mają co najmniej 14 px. Węzeł ma wszędzie `r="17"` i obrys 2.5 px, pusty
koralowy 3 px; obrys nie cienieje, gdy rysunek się zmniejsza.

**Hero:** tag „Schemat · liczby przykładowe”, legenda 1–4. Cztery etapy połączone
drogą tuszu 3 px: tarcza diagnozy (tor `paper-2` 14 px, łuk kobaltu,
liczba szeryfem), trójkąt mapy (kobaltowy węzeł, musztardowy węzeł podstaw,
pusty koralowy węzeł z przerywaną pętlą powrotu), tydzień sesji (kobaltowe
prostokąty, dzień bez sesji przerywany), postępy (musztardowe słupki,
ostatni kobaltowy). Każdy kształt ma obrys tuszem 2.5–3 px.

**Mapa metody** (`/o-nas/`): Ułamki → Procenty → Równania na jednej osi, łuki
w przód tuszem, powrót od procentów do ułamków koralem. Legenda 1–3
opowiada tę samą historię co tekst obok. Stoi na papierze, bez
białego boksu.

### Drzewko
`.tree` w `.sheet` (`/zakres-materialu/`, klasy IV–VIII) czyta się z góry na
dół, jak uczy się dziecko. Linia podstaw (klasy IV–VI) biegnie bez przerwy do
egzaminu; nowy materiał (VII–VIII) odchodzi od niej i wraca tuż przed celem.

- **Rysunek** ze znaków schematu: `.s-edge`, `.s-node--base` (początek),
  `.s-node` (nowy materiał), `.s-goal` (egzamin). Punkty etapów mają 16 px, cel
  20 px, temat to mały punkt 8 px; wszystkie z obrysem `--w-spine` na swojej gałęzi.
- **Pismo** jak w obszarach wyniku: tytuł etapu `.group__title`, temat Noto Sans
  400 `--fs-ui`, wiersze z linią `rule`. Wymagania CKE mają prosty opis, a
  nazwę urzędową jako `.row-note`: pod nim, od 1440 px obok.
- Każdy wiersz rysuje swój kawałek linii, więc łamanie tekstu jej nie
  przerywa. Wiersz, przez który biegnie też druga gałąź, ma `.tree__on-2`.

### Drabinka pomocy
`.ladder`: pionowa linia 3 px `ink`, punkty 16 px z obrysem tuszem. Pierwszy
(zadanie) musztardowy, ostatni (wyjaśnienie) kobaltowy, podpowiedzi z
paskiem `paper-2`/kobalt pokazującym, ile mówią. Kroki Noto Sans 600,
opis szeryfem w `ink-2`.

### Wynik i obszary
- **Tarcza wyniku:** tor `paper-2` 11 px, kobaltowy łuk 11 px, musztardowy
  punkt końcowy z obrysem tuszem, liczba szeryfem i podpis „orientacyjny
  poziom przygotowania”. **Bez skali kresek.** Zawsze tag demo i dopisek,
  że to nie prognoza wyniku egzaminacyjnego.
- **Kolejność w jednej kolumnie (poniżej 960 px):** karta wyniku, ilustracja
  ~160 px, przycisk. Treść przed dodatkiem.
- **Paski obszarów:** 6 px, narożnik 3 px, kolor stanu na torze `paper-2`, nazwa i procent Noto Sans.
- **Glify stanu:** `good` pełne koło kobaltu, `mid` koło z obrysem
  tuszem (na tuszu: musztardą) wypełnione w połowie musztardą, `rep` pusty koralowy okrąg.
  Jedyne etykiety stanów: „Dobrze poszło”, „Warto utrwalić”, „Warto
  powtórzyć”.

### Mapa umiejętności
Płaszczyzna w tuszu. Łuki pokazują zależność, nie procent. Powrót do
podstaw to zawsze koralowa linia przerywana ze strzałką. Mapa pokazuje
**zależności**, tarcza i paski **poziomy**; nie łączymy ich w jeden obraz.
Węzły można wybrać z klawiatury. Skrajne etykiety kończą się na krawędziach
tekstu (kanwa max 1516 px).

> **Ważne, do poprawy (HP-21):** mapa ma 9 osobnych przystanków klawisza Tab.
> Docelowo jeden przystanek, a między tematami strzałki. Obecnej obsługi
> klawiatury nie traktujemy jako wzorca dla nowych schematów.

### Pytania rodzica
Trzy pytania (Noto Sans 600) **obok siebie** na całej szerokości części
(`.part__full.parent`), od 700 px; niżej jedno pod drugim. Każde ma numer
(`.call` z krótką linią `.ptr`), odpowiedź-figurę i podpis Noto Sans w
`ink-2`: **dni** (siedem kwadratów do 34 px z narożnikiem 3 px; dzień z
sesją kobaltowy, bez sesji z przerywanym obrysem), **trend** (kobaltowa
linia 3 px na osi `rule`, musztardowy punkt startu z obrysem tuszem,
kobaltowy punkt końcowy z takim samym obrysem), **tagi tematów**
(przerywany koralowy obrys). Pytania, figury i podpisy mają
wspólne wiersze (subgrid). Nad rzędem linia 1 px `ink`, między kolumnami
linia 1 px `rule`, bez kart i teł.

Od 960 px nagłówek zajmuje 4/12, a lead, tag danych demonstracyjnych i
dopisek o pełnym dostępie 8/12. Lead, tekst o e-mailu i drugie pytanie w
obu rzędach zaczynają się w tej samej osi.

**E-mail** (`.mail`): wiersz pod trzema odpowiedziami, za linią `rule`.
Koperta obrysem tuszem 2.5 px z kobaltowym punktem, tytuł Noto Sans 600 i
zdanie o cotygodniowej wiadomości.

### Odpowiedzi dla ucznia
`.student`: blok pod częścią rodzica, za linią 1 px `ink`, z szeryfowym
podtytułem (`--fs-subtitle`) i własnym tagiem danych demonstracyjnych. Te same trzy
kolumny co u rodzica, ale bez numerów: **zegar** (tarcza obrysem tuszem,
musztardowy kwadrans, „15 min” jako Numeral), **podpowiedzi** (trzy
prostokąty wypełnione musztardą w 33, 66 i 100%, potem kobaltowy punkt
„Wyjaśnienie”, wszystkie z obrysem tuszem 2.5 px), **podsumowanie** („+2%” jako Numeral i dwa tematy z glifami
stanu). Kolor jak w schemacie hero: musztarda po drodze, kobalt u celu.
Dopisek mówi, że codzienne sesje to pełny dostęp, a jedną można
wypróbować bezpłatnie.

### Cennik
Nazwy planów na stronie: „Bezpłatnie” i „Pełny dostęp” (w tym pliku także
Bezpłatnie i pełny dostęp). Plan bezpłatny prowadzi: linia 2 px `ink`, nazwa planu jako etykieta, „0 zł” jako
Numeral w kobalcie, łańcuch dwóch kroków (pierwszy punkt musztardowy,
drugi kobaltowy, oba z obrysem tuszem; od 700 px obok siebie), `.btn` i notka. Pełny dostęp
idzie **pod** planem bezpłatnym jako blok drugorzędny: linia 1 px `ink`, etykieta
„wkrótce”, lista `.ticks--dashed` i kursywna notka. Nigdy jako równorzędna
kolumna.

### Zamknięcie
Kobaltowa płaszczyzna z H2 XL, leadem i przyciskiem w `raised`.
Tarcza to papierowy dysk niosący ilustrację; musztardowy łuk 6 px, jasne
kreski skali (krycie .45/.75, włączone musztardowe), musztardowy punkt z
obrysem tuszem i wartość w tuszu. Na stronie głównej tarcza rysuje się po
wejściu w widok. Na podstronie stoi na starcie: bez łuku i liczby, kreski z
`.final__scale`, bez skryptu.

Wariant `/zakres-materialu/`: zamiast tarczy puste przerywane okręgi
(`.zm-map`) w dwóch kolumnach po pięć, po jednym na wiersz spisu działów, z
krótką nazwą tematu (Noto Sans 600) i musztardowym punktem przy pierwszym. Po
wejściu w widok punkt raz przeskakuje przez wszystkie okręgi i wraca na start.

### Lists
- **`.list`** to jedyny wzorzec listy w prozie (`ul` disc, `ol` decimal,
  wcięcie 1.35em). Globalny reset zostaje, więc w prozie **zawsze**
  dodajemy `class="list"`.
- **`.ticks`**: krótka kreska zamiast punktora; w pełnym dostępie przerywana.
- **Drobny dopisek `.fine`**: Noto Sans 400 `--fs-ui` w `ink-2`, max 40rem;
  `--line` dodaje linię `rule` nad tekstem.
- **Dokumenty**: linki zewnętrzne to `.link-btn` ze strzałką `↗`.

### Miejsce do uzupełnienia
`.todo-fill`: tekst w nawiasie kwadratowym na koralowym tle oznacza brakującą
treść (dane firmy, zespół, adres e-mail). To jedyny sposób oznaczania braków i
znika przed publikacją.

### Ilustracje figuratywne
Postaci ucznia i rodzica są częścią systemu. Rysujemy je według
`.cursor/skills/illustration-direction/`: kontur tuszem, wypełnienia
kobaltem (`#1C3F94`) i jasnym kobaltem, skóra w kolorze tła, musztarda
(`#E0B04A`) tylko jako mały akcent (gwiazdka, słupek, przedmiot). Grubość
linii ilustracji i schematów ma być ta sama. Wspierają części, nie
zastępują okazów produktu. Wzorzec: `prototype/homepage-plansza/illustrations/`
(używane: `animated/student-sitting-floor.svg`,
`animated/girl-learning-steps-animated.svg`).

### Ruch
- Tarcza wyniku rysuje się raz (1.1 s) po wejściu w widok, paski obszarów
  kolejno za nią.
- Hover: tło w .15 s, strzałka przycisku przesuwa się o 3 px.
- Mapa: podświetlanie tematów i punkt na pętli powrotu grają dwa cykle
  (~27 s), potem mapa stoi. Pierwsze najechanie, dotknięcie albo Tab na
  węźle kończy je na stałe (WCAG 2.2.2).
- Ciągłe animacje: słupki planu przy
  ilustracji wyniku, unosząca się gwiazdka zamknięcia.
- Mapa metody na `/o-nas/`: koralowy punkt przechodzi drogę raz (7 s) po
  wejściu w widok i znika. Rysunek jest pełny także bez ruchu.
- Dymek „Spróbuj — kliknij odpowiedź” podskakuje trzy razy i kończy po
  ~2.5 s (WCAG 2.2.2).
- **Stan faktyczny (2026-12-07):** globalne wyłączenie animacji przy
  `prefers-reduced-motion` jest zdjęte na czas testów prototypu. Trzeba je
  przywrócić przed publikacją (`LAUNCH-CHECKLIST.md`).

### Dostępność
Skip link „Przejdź do treści”, jeden H1, sekcje z `aria-labelledby`. Focus
`3px solid` kobalt z offsetem 3 px (na granacie papier, na kobalcie biel).
Dekoracyjne SVG mają `aria-hidden`, figury mają `aria-label` albo
`figcaption`. Myślniki przy „Bezpłatnie”/„Pełny dostęp” istnieją tylko dla czytników
ekranu. Na telefonie cele dotyku mają co najmniej 44 px. Render sprawdzamy
w szerokościach około 1440, 1000 i 390 px.

## Do's and Don'ts

### Named Rules
**The System First Rule.** Wszystko, co widać na stronie, pochodzi z tego
systemu. Nie tworzymy stylów tylko dla jednego miejsca. Gdy komponentu
brakuje albo nie pasuje: (1) opisz potrzebę i omów ją z właścicielem,
(2) po zgodzie dodaj komponent do wspólnego `styles.css` i do tego pliku,
(3) dopiero wtedy użyj go na stronie. Wyjątek: element używany tylko na
stronie głównej (zadanie, drabinka, karta wyniku, mapa, odpowiedzi dla
rodzica i ucznia, cennik)
stoi w `home.css`, jeśli jest opisany w tym pliku. Poprawki wspólnych
komponentów zawsze idą do `styles.css`. Arkusz strony (`home.css`,
`zakres-materialu/styles.css` itd.) układa wnętrze własnych okazów strony, a
układ samej strony bierze z sekcji Layout. Nie ustala wyglądu: bez własnych
kolorów, obrysów, narożników, cieni i krojów.

### Do:
- **Do** buduj nowe widoki publiczne na `prototype/homepage-plansza/styles.css` i `home.css`: tych tokenach, układzie części i komponentach. Brakujący komponent najpierw dodaj do systemu (CSS i ten plik), dopiero potem go użyj.
- **Do** buduj każdy biały boks na `.sheet`.
- **Do** zaczynaj każdą sekcję linią 1 px `ink`, z nagłówkiem w lewej kolumnie (4/12) i treścią w prawej (8/12) od 960 px.
- **Do** dawaj każdemu przyciskowi narożnik 3 px i strzałkę.
- **Do** obrysowuj tuszem każdy musztardowy kształt na papierze.
- **Do** składaj każdą liczbę (%, „0 zł”, numery kroków, dni) z `tabular-nums`; liczbę, która jest wynikiem, szeryfem 600.
- **Do** rozróżniaj stan umiejętności kształtem, tekstem i procentem, nigdy samym kolorem.
- **Do** oznaczaj każde dane demonstracyjne tagiem („Przykład — dane demonstracyjne”) i pisz, że wynik to orientacyjny poziom, nie prognoza.
- **Do** w prozie używaj wyłącznie `.list`.
- **Do** zapewnij, że każda informacja jest dostępna bez ruchu i bez hovera.

### Don't:
- **Don't** dawaj boksowi innej krawędzi z jednej strony ani nie nadpisuj obrysu, tła i narożnika `.sheet`.
- **Don't** wprowadzaj nowych kolorów, fontów, promieni, cieni ani teł sekcji bez decyzji zapisanej w tym pliku.
- **Don't** używaj musztardy jako stanu UI (wybrana odpowiedź, panel, pełny dostęp, przycisk) ani jako koloru tekstu.
- **Don't** używaj kobaltu do dekoracji ani koralu jako koloru tekstu na papierze.
- **Don't** dodawaj drugiej ciemnej płaszczyzny ani trzeciej kolorowej płaszczyzny poza mapą w tuszu i kobaltowym zamknięciem.
- **Don't** stawiaj etykiet-kickerów nad nagłówkami ani nie wracaj do kolumny indeksu z numerami sekcji (wyjątek: dokumenty prawne).
- **Don't** używaj pigułek ani kropek w kontrolkach; koło jest tylko punktem.
- **Don't** dodawaj skali kresek do tarczy wyniku.
- **Don't** używaj cieni, gradientów dekoracyjnych, glassmorphismu, zdjęć stockowych, maskotek ani emoji.
- **Don't** buduj rzędów identycznych kart z ikonami ani nie stawiaj pełnego dostępu jako równorzędnej kolumny obok planu bezpłatnego.
- **Don't** używaj zieleni, żółci i czerwieni z ekranu aplikacji ani jego etykiet („do powtórki”, „Gotowość”) jako stanów.
- **Don't** łącz mapy zależności z tarczą i paskami poziomów w jeden obraz.
- **Don't** używaj wersalików w etykietach dłuższych niż trzy słowa, etykiet poniżej 14 px ani wag innych niż 400 i 600.
