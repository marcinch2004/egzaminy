# egzaminy.net — Design Direction & Specification

> **System:** „Punkt, linia, okrąg” — editorial grid z widoczną siatką, kolumną indeksu i geometrią punktu, linii i okręgu; figuratywne ilustracje w tym samym systemie.  
> **Wersja:** 4.4 · 30.11.2026  
> **Status:** **zatwierdzony kierunek** i **design system** dla publicznych widoków. Implementacją referencyjną jest `prototype/homepage-illustrated/` (`index.html`, `styles.css`, `main.js`, `illustrations/`). **Nowe widoki i podstrony budujemy w oparciu o ten design system** (tokeny, siatka, komponenty z `styles.css` + ten dokument) — bez osobnych stylów „od zera”. Jeśli ten dokument i prototyp się różnią, rozstrzyga **prototyp**, a różnicę trzeba zgłosić i poprawić w dokumencie. Archiwum bez ilustracji: `prototype/homepage-OLD/`.  
> **Zastępuje:** v3.0 „Warm Editorial Learning / Illustrated Editorial” (archiwum: `docs/design/archive/`). Referencje Easy Study, Twin i E-lab **nie obowiązują**.  
> **Dokumenty nadrzędne:** `docs/product/product-context.md` (fakty o produkcie), `docs/design/homepage-content.md` (niezmienne copy i kolejność sekcji).  
> **Referencje wizualne:** `docs/design/visual-references.md` → pliki w `docs/design/references/`. Ilustracje figuratywne: `.cursor/skills/illustration-direction/` → `docs/design/illustration-references/`.

**Oznaczenia:** **[fakt]** — stan zweryfikowany w kodzie prototypu lub w plikach repo; **[zasada]** — reguła obowiązująca przy dalszej pracy; **[otwarte]** — decyzja do podjęcia przez właściciela projektu.

---

## 1. Idea w jednym akapicie

Strona wygląda jak **starannie złożony zeszyt / katalog akademicki**: ciepły papier, czarny tusz, cienkie linie siatki, kolumna indeksu z numerem sekcji i jeden kolor działania — **kobalt**. Grafika nie jest dekoracją: każda forma jest **punktem** (start, stan umiejętności), **linią** (proces, zależność, postęp) albo **okręgiem** (wynik, cykl, cel). Ciepło wynika z papierowego tła, szeryfowego tekstu do czytania i spokojnego rytmu, a nie z pastelowych pól i maskotek. Inspiracją struktury jest strona ASP w Warszawie (`docs/design/references/asp.waw.pl__*`), inspiracją treści wizualizacji są ekrany produktu (`wynik_diagnozy.png`, `egzaminy.net - przykladowe zadanie.png`).

**Oczekiwane odczucie rodzica:** „to rzetelne, przemyślane narzędzie; wiem, co dostanę i co zrobić dalej”. **Ucznia:** „to nie jest szkolny formularz ani gra dla dzieci”.

## 2. Zasady nadrzędne [zasada]

1. **Copy 1:1** z `homepage-content.md` — łącznie z interpunkcją i literówkami, które są w zatwierdzonym tekście (patrz §12). Layout dopasowuje się do tekstu, nigdy odwrotnie.
2. **Jeden kolor działania.** Kobalt oznacza: CTA, link, wyróżnioną część nagłówka, „Dobrze poszło”, punkt startu. Nie używać go do dekoracji.
3. **Widoczna siatka.** Linie (`--rule`) i kolumna indeksu są elementem marki, nie pomocą konstrukcyjną do ukrycia.
4. **Geometria ma znaczenie.** Przed dodaniem kształtu odpowiedz: czy to punkt, linia czy okrąg i co mówi o produkcie? Jeśli nic — nie dodawaj.
5. **Prawie bez zaokrągleń powierzchni.** Panele są prostokątne; zaokrąglone są tylko przyciski, tagi i elementy kołowe.
6. **Bez cieni, gradientów dekoracyjnych, glassmorphism, zdjęć stockowych, maskotek, emoji.**
7. **Dane demonstracyjne zawsze oznaczone** tagiem „Przykład — dane demonstracyjne”. Wskaźnik nigdy nie jest prognozą wyniku CKE.
8. **Jedna ciemna płaszczyzna na stronie** — sekcja 03 (mapa). Pozostałe sekcje na papierze.

## 3. Kolor — tokeny i role [fakt: `styles.css :root`]

| Token | HEX | Rola |
|---|---|---|
| `--paper` | `#F3F0E8` | Tło strony (ciepły papier). |
| `--raised` | `#FBFAF6` | Powierzchnia „okazów”: zadanie w hero, wynik diagnozy. |
| `--ink` | `#16181D` | Tekst główny, linie akcentujące (1.5 px), przycisk `btn--ink`. |
| `--ink-2` | `#4A4E57` | Tekst drugorzędny, opisy, metadane. |
| `--rule` | `#CDC8BD` | Linie siatki, separatory, obrysy tagów (element graficzny, nie tekst). |
| `--cobalt` | `#2B3FD6` | Jedyny kolor działania: CTA, linki, focus, wyróżnienie, stan „Dobrze poszło”. |
| `--cobalt-30` | `#B7BBE3` | Jasny kobalt: 30% `--cobalt` spłaszczone na `--paper` (kryjący hex, bez alpha / `color-mix`). |
| `--cobalt-deep` | `#1E2EA6` | Hover CTA. |
| `--ochre` | `#B27A14` | Stan „Warto utrwalić” (paski, glyph). Tylko grafika. |
| `--coral` | `#D9573A` | Stan „Warto powtórzyć”, pętla powrotu, błędna odpowiedź (obrys). Tylko grafika. |
| `--coral-ink` | `#B03C22` | Tekst przy błędnej odpowiedzi. |
| `--navy` | `#111A3B` | Tło jedynej ciemnej sekcji (03 Mapa). |

**Warianty na granacie (sekcja 03):** `--c-good #9DAAFF`, `--c-mid #E3A83E`, `--c-rep #F27D5E`, tekst `--paper` / `#E4E2DB` / `#C4C8DA`, osie `#AEB3C9`, linie `rgba(243,240,232,.2–.42)`.

**Kontrast WCAG (policzony 15.11.2026)** [fakt]: ink/paper 15.6 · ink-2/paper 7.3 · cobalt/paper 6.6 · biały/cobalt 7.5 · coral-ink/raised 5.7 · paper/navy 14.9 · `#C4C8DA`/navy 10.2 · `#9DAAFF`/navy 7.8. Grafika: coral/raised 3.7, ochre/paper 3.2 (≥ 3:1 dla elementów nietekstowych) — **ochre i coral nie mogą być kolorem tekstu na papierze**; `--rule` (1.5:1) nigdy jako tekst ani jedyny nośnik informacji.

**Hierarchia intensywności:** papier (większość strony) → raised (okazy produktu) → granat (mapa) → kobalt (działanie). Nie dodawać kolejnych kolorowych teł sekcji.

## 4. Typografia [fakt]

| Rola | Krój / waga | Rozmiar (CSS) | Uwagi |
|---|---|---|---|
| H1 | Schibsted Grotesk 700 | `clamp(2.45rem, 1rem + 5.2vw, 4.4rem)` / lh 1.02 | tracking −0.028em, `text-wrap: balance`. Dwa zdania w dwóch blokach; **drugie kobaltowe**. |
| H2 | Schibsted Grotesk 700 | `clamp(2rem, 1.25rem + 2.5vw, 3.5rem)` / 1.05 | jw. |
| H2 XL (`.h2--xl`) | Schibsted Grotesk 700 | `clamp(2.25rem, 1.2rem + 3.6vw, 4.6rem)` / 1.02 | Sekcje 06 i 08 — „głos” strony. |
| Lead | Source Serif 4 400 | `clamp(1.1875rem, 1.05rem + .45vw, 1.375rem)` / 1.55 | max 38rem, `text-wrap: pretty`. |
| Body | Source Serif 4 400 | 1.0625rem / 1.6 | Domyślny krój `body`. |
| Odstęp akapitów | — | `p:not(:last-of-type) { margin-bottom: 1rem }` | Rytm jak w Bootstrap Reboot: odstęp pod akapitem, bez marginesu na ostatnim `p` w rodzicu. |
| Tytuły elementów (kroki, zasady, FAQ, punkty) | Schibsted Grotesk 700 | 1.1875–1.375rem | tracking −0.01…−0.015em. |
| Etykiety / indeks / tagi | Schibsted Grotesk 600 | .75rem, UPPERCASE, +0.08em | Jedyne miejsce na wersaliki. |
| Liczby-bohaterowie | Schibsted Grotesk 800 | „62%” do 5rem, „0 zł” do 7.5rem, numery kroków do 4.25rem | `tabular-nums`, ciasny tracking. |

**Zasada pary krojów:** grotesk = to, co się skanuje (nagłówki, UI, liczby, etykiety); szeryf = to, co się czyta (lead, body, odpowiedzi). Nie zamieniać ról. Nie stosować wag < 400 ani wersalików w nagłówkach.

**Ładowanie:** prototyp pobiera fonty z Google Fonts CDN. **[propozycja]** W produkcji hostować fonty lokalnie, aby nie przekazywać adresu IP użytkownika do Google; dokumenty w `docs/privacy policy and terms of service/` nie opisują jeszcze fontów — skonsultować przy przeglądzie polityki prywatności.

## 5. Siatka, odstępy, linie [fakt]

- **Kontener:** `max-width: 1440px`, margines `--m: clamp(20px, 2.8vw, 40px)`, gutter `--g: clamp(16px, 1.7vw, 24px)`.
- **Rytm pionowy:** padding sekcji `--sp: clamp(72px, 8.5vw, 132px)`; sekcja 08 ×1.15/×1.25.
- **Breakpointy:** `< 700px` — 1 kolumna; `700–1099px` — 12 kolumn, indeks nad treścią; `≥ 1100px` — 12 kolumn, **kolumny 1–2 = indeks**, **3–12 = treść**.
- **Linia marginesu (`.ruled`, ≥ 1100px):** pionowa linia `--rule` między indeksem a treścią — jak margines w zeszycie. Sekcja 03 (granat) jej nie ma.
- **Separatory sekcji:** `border-top: 1px solid var(--rule)`. Header i footer tak samo.
- **Grubości linii:** 1 px `--rule` = struktura; 1.5 px `--ink` = akcent / początek bloku (meta zadania, wynik, linia procesu); 2 px `--ink` = góra planu Free; 1.5 px dashed = „jeszcze niedostępne” (Premium).
- **Asymetria zamiast kart:** treść układa się w nierówne podziały (6/4, 4/6, 3fr/4fr/3fr, 5/7). Nie budować rzędów identycznych kart.
- **Podział sekcji na podstronach (`.split`, ≥ 1100px):** głowa kol. 3–7 (nagłówek, lead), ciało kol. 8–12 (lista, schemat, zdjęcie, akcja); `.split--wide-head` = 3–8 | 9–12 (od 1280px), `.split--rail` = ciało obok dwóch bloków głowy, `.split__stick` = krótsza połowa zostaje w widoku. Poniżej 1100px stos w kolejności DOM. Strony prawne: jedna szpalta.
- **Wyjście poza siatkę (`.zm-okaz` na `/zakres-materialu/`, ≥ 1100px):** jeden panel na stronę może zająć całą szerokość kontenera (kol. 1–12) i przeciąć linię marginesu. To celowe przełamanie monotonii długiej strony — dla najważniejszego okazu (przykład z produktu, schemat metody), nie dla zwykłej treści. Stosować oszczędnie: najwyżej raz na podstronę, nigdy w dwóch sąsiednich sekcjach.

## 6. Kolumna indeksu i glify sekcji [fakt]

Każda sekcja ma `.idx`: numer `01–08`, nazwę sekcji (etykieta z copy, np. „Jak to działa?”) i **glif** — miniaturę geometrii opowiadającej o sekcji. Na mobile indeks jest poziomym paskiem nad treścią.

| Sekcja | Glif | Znaczenie |
|---|---|---|
| 01 Hero | `g--point` — kobaltowy punkt | Start. |
| 02 Jak to działa? | `g--line` — punkt + linia | Proces od punktu startu. |
| 03 Mapa | `g--arc` — półłuk | Zależność między umiejętnościami. |
| 04 Rodzic i uczeń | `g--pair` — punkt pełny + pusty | Dwie perspektywy. |
| 05 Free i Premium | `g--chain` — dwa punkty połączone | Dwa etapy dostępu. |
| 06 Dlaczego | `g--ring` — okrąg | Całość metody. |
| 07 FAQ | brak glifu i etykiety (nagłówek H2 „Najczęstsze pytania”) | Spokój. |
| 08 Końcowe CTA | `g--start` — okrąg z punktem na szczycie | Pusty wynik czekający na diagnozę. |

**Znak marki** [fakt]: otwarty łuk ¾ okręgu w kolorze tekstu + kobaltowy punkt w środku; wordmark „egzaminy” 800 + „.net” w `--ink-2`.

## 7. Komponenty [fakt]

- **Przycisk główny `.btn`:** pigułka (radius 999px), tło kobalt, biały tekst 600 1.0625rem, **kropka na końcu** (`.btn__dot`) przesuwa się o 3 px przy hover. Warianty: `--small` (header), `--large` (sekcja 08), `--ink` (czarny — „Sprawdź odpowiedź” w zadaniu, żeby nie konkurował z CTA diagnozy).
- **`.link-btn`:** tekstowy kobaltowy przycisk z podkreśleniem (podpowiedź, „Spróbuj ponownie”).
- **`.arrow-link`:** trust / secondary navigation do podstron („Zobacz zakres materiału”, „Poznaj nas…”). Tekst `--cobalt` + okrągła ikona **wypełniona kobaltem już w spoczynku** (strzałka `--paper`); hover → `--cobalt-deep`. Na granacie (§03): ta sama rola przez `--c-good`, strzałka `--navy`; hover → papier. Hierarchia: `.btn` = diagnoza (primary); `.arrow-link` = zaufanie / podstrona (secondary, nie pigułka). **Odłożone (nie wdrożone):** wariant „wiersz akcji” — linia tuszu + opcjonalna etykieta uppercase + większy link; rozważyć pod długim esejem (§06), jeśli A okaże się za słabe — `docs/design/ux-decisions.md`.
- **`.tag`:** pigułka z obrysem `--rule`, etykieta uppercase — np. „Przykład — dane demonstracyjne”. Wariant `--dark` na granacie.
- **Notka CTA (`.cta__note`):** grotesk 500 .9375rem, `--ink-2`, pod przyciskiem.
- **Wiersze definicji (`dl`):** tytuł grotesk 700 + opis szeryfowy `--ink-2`, oddzielone liniami `--rule`; od 700px podział 5/7, od 1100px 4/6. Używane w: punkty Duo, zasady Why, FAQ.
- **Lista prozy `.list`:** jedyny wzorzec listy punktowanej / numerowanej w treści. `ul.list` = disc, `ol.list` = decimal; wcięcie 1.35em, odstęp między pozycjami 0.35em, margines dolny 1rem jak u akapitów gdy lista nie jest ostatnim dzieckiem. Globalny reset `ul, ol { list-style: none }` zostaje — **zawsze** dodawać `class="list"`. Nie inventować lokalnych `list-style` / paddingów dla prozy. (Listy strukturalne UI — np. `.ticks`, kroki, spisy — to osobne komponenty, nie `.list`.)
- **Tymczasowe luki robocze `.todo-fill`:** czerwony marker (tło `#F0C4B6`, tekst `--coral-ink`) na placeholdery typu `[… — do uzupełnienia]`. **Tylko w draftach** — usunąć klasę i style przed publicznym launch. Nie używać jako stałego komponentu produktowego.
- **Lista „ticks”:** krótka pozioma kreska zamiast punktora; w Premium kreski i separatory przerywane. Do list korzyści / planów, nie do prozy dokumentów.
- **Glify stanu umiejętności:** `good` = pełne koło kobalt; `mid` = koło z obrysem ochry, wypełnione w połowie; `rep` = pusty okrąg koralowy. **Stan zawsze rozróżniony kształtem + tekstem + %**, nigdy tylko kolorem.

## 8. Sekcje homepage — specyfikacja układu [fakt]

Kolumny podane dla ≥ 1100px (12 kolumn; 1–2 = indeks). Kolejność i treść: `homepage-content.md`.

**Header.** Marka (kol. 1–2), nawigacja 4 kotwic: Jak to działa? · Mapa umiejętności · Free i Premium · Najczęstsze pytania (kol. 3–9, tylko ≥ 1100px), mały CTA „Rozpocznij bezpłatną diagnozę” (≥ 700px). Na mobile tylko marka — CTA hero jest od razu widoczne.

**01 Hero.** Tekst kol. 3–8: H1 (zdanie 1 tusz, zdanie 2 kobalt), lead, CTA + notka. Kol. 9–12: panel `--raised` z zadaniem, **dochodzący do krawędzi okna**, oddzielony pionową linią. Zadanie: tytuł z kobaltowym punktem („Sprawdź, jak pomagamy zrozumieć błędy”), meta „Przykład zadania / Procenty” nad linią 1.5 px, treść zadania, 4 opcje A–D jako wiersze z okrągłym kluczem, 3 stopniowane podpowiedzi (lewa belka kobaltu 30% → 62% → 100%), przycisk `btn--ink` „Sprawdź odpowiedź” (nieaktywny do wyboru) i link „Podpowiedź 1/3”. Po sprawdzeniu: poprawna opcja kobalt + „poprawna”, błędna — koralowy obrys + „wybrana”, blok wyjaśnienia z **paskiem 800 zł = 4 × 25% + kobaltowy segment +25%**, „Spróbuj ponownie”, a pod linią most do diagnozy: zdanie + `arrow-link` „Rozpocznij bezpłatną diagnozę” (copy K1, 2026-12-06). Mobile: panel na pełną szerokość pod tekstem.

**02 Jak to działa?** H2 kol. 3–8, lead kol. 9–12 (wyrównany do dołu). Trzy kroki w proporcji **3fr / 4fr / 3fr** połączone jedną poziomą linią procesu („stacje”): krok 1 — kobaltowy punkt; krok 2 — linia z podziałką (sesje) i **koralowa przerywana pętla powrotu**; krok 3 — okrąg z łukiem postępu. Duże numery kroków 800. Mobile: linia pionowa po lewej. Pod krokami **okaz „Wynik diagnozy”** (`--raised`, górna linia 1.5 px tusz, tag demo): lewa część 4/10 — pierścień 62% z 50 znacznikami (co 5. dłuższy), etykieta „orientacyjny poziom przygotowania”, werdykt, opis i drobny dopisek „To orientacyjny wskaźnik, nie prognoza wyniku egzaminacyjnego.”; prawa 6/10 — trzy grupy (Dobrze poszło / Warto utrwalić / Warto powtórzyć) po 3 obszary z poziomym paskiem i %. Pod spodem CTA „Rozpocznij bezpłatną diagnozę”. **Pierścień wyniku jest w sekcji 02, nie w 03** — ilustruje wynik kroku 1.

**03 Mapa umiejętności — jedyna ciemna, pełnoszeroka płaszczyzna.** Tło granat. H2 kol. 3–9, lead kol. 3–7, legenda 3 stanów kol. 8–12 z linią po lewej. Diagram łukowy na pełną szerokość (max 1680px): 9 obszarów na jednej osi „Podstawy → Bardziej złożone zagadnienia”, **łuki nad osią = „umiejętność bazowa → umiejętność, która z niej korzysta”**, koralowa przerywana strzałka powrotu Procenty → Ułamki oraz koralowy punkt krążący po pętli powrotu. Hover/focus na węźle podświetla jego łuki i przygasza resztę. Pod diagramem tekst końcowy (kol. 3–7) i `arrow-link` (kol. 8–12). < 1100px: diagram pionowy (max 460px), etykiety po prawej. Mapa pokazuje **zależności**, pierścień i paski w 02 — **poziomy**; nie łączyć tych obrazów w jeden.

**04 Dla rodzica i ucznia.** H2 rozdzielony na dwie kolumny linią pionową: „Dziecko ćwiczy samodzielnie.” (kol. 3–7) | „Ty widzisz, jak mu idzie.” (kobalt, kol. 8–12). Pod każdą połową: etykieta („Dla ucznia” / „Dla rodzica”), mała abstrakcyjna figura SVG i dwa wiersze definicji. Figura ucznia: trzy rosnące stopnie 1-2-3 (obrys → półtón → pełny kobalt). Figura rodzica: linia trendu + 8 kropek dni (pełna = sesja wykonana, pusta = brak). Bez scen z postaciami.

**05 Free i Premium.** H2 kol. 3–10. **Free** (kol. 3–7): górna linia 2 px tusz, „FREE —” + ogromne „0 zł” (800, do 7.5rem), lead, **łańcuch dwóch etapów** (kobaltowe punkty na pionowej linii): „Bez zakładania konta:” → „Po założeniu konta rodzica:”, CTA „Rozpocznij bezpłatną diagnozę”. **Premium** (kol. 8–12): ramka przerywana, „PREMIUM —” + „wkrótce” (kursywa 600, `--ink-2`), lista z przerywanymi separatorami, notka kursywą. **Bez przycisku, bez ceny.**

**06 Dlaczego egzaminy.net?** H2 XL kol. 3–11, dwa akapity lead kol. 3–8, trzy zasady jako wiersze definicji 4/6 między liniami, `arrow-link` „Poznaj nas i naszą metodę nauki”. Najspokojniejsza sekcja — bez grafiki.

**07 Najczęstsze pytania.** H2, sześć par pytanie/odpowiedź jako wiersze definicji 4/6 — **wszystkie odpowiedzi widoczne** (bez akordeonu). Tylko typografia i linie.

**08 Końcowe CTA.** H2 XL kol. 3–8, lead, `btn--large`, notka. Po prawej, wychodząc poza krawędź okna, **duży okrąg z podziałką i kobaltowym punktem na szczycie** — echo pierścienia wyniku. Po wejściu sekcji w widok punkt „podskakuje” na 0, a potem kobaltowy łuk rysuje się od 0 do 88 (liczba w punkcie, podziałka zapala się za punktem); na końcu pojawiają się gwiazdki przy ilustracji. Animacja odtwarza się przy każdym wejściu w widok (`main.js`, `FINAL`). Liczba jest symbolem drogi „od startu do celu”, nie danymi ani prognozą (decyzja 2026-12-06). Mobile: mały okrąg nad tekstem.

**Footer.** Marka + 6 kotwic sekcji + linki podstron zaufania (`Zakres materiału`, `O nas`) + linki prawne. Header homepage bez tych podstron — tylko kotwice + CTA (decyzja UX 2026-11-30).

## 9. Wizualizacje danych [zasada]

1. **Pierścień wyniku:** łuk kobaltowy 11 px na cienkim torze `--rule`, 50 znaczników, punkt końcowy; liczba w środku z podpisem „orientacyjny poziom przygotowania”. Zawsze z tagiem demo i dopiskiem „nie prognoza wyniku egzaminacyjnego”.
2. **Paski obszarów:** 6 px, zaokrąglone, kolor stanu na tle `ink 9%`; obok nazwa i %. Grupowane pod etykietami stanów z zatwierdzonego copy.
3. **Mapa zależności:** łuki = relacja, nie procent. Powrót do podstaw zawsze koralową linią przerywaną ze strzałką. Relacje w prototypie są **ilustracyjne** [fakt] — przed pokazaniem jako rzeczywiste zweryfikować z danymi aplikacji (`product-context.md` §6).
4. **Etykiety stanów:** wyłącznie „Dobrze poszło”, „Warto utrwalić”, „Warto powtórzyć”. **Nie** przenosić z ekranu aplikacji „do powtórki / w trakcie / dobrze opanowane” ani „Gotowość”, dopóki copy nie zostanie świadomie zmienione.
5. **Kolory stanów:** kobalt / ochra / koral (na granacie warianty jasne). **Nie** zielony–żółty–czerwony z ekranu aplikacji.
6. Każda wizualizacja ma alternatywę tekstową (lista `sr-only`, `aria-label`, `figcaption`).

## 10. Ruch i interakcje [fakt]

- Pierścień rysuje się raz (1.1 s) po wejściu w widok; punkt końcowy pojawia się po 0.9 s.
- Hover: zmiana tła przycisków .15 s, przesunięcie kropki, pogłębienie koloru `arrow-link` (ikona już wypełniona w spoczynku), podkreślenie nawigacji.
- Mapa: punkt krąży po pętli powrotu (7 s, bez końca) — **jedyna ciągła animacja**; pokazuje sens „wróć do podstaw i idź dalej”.
- `prefers-reduced-motion: reduce` wyłącza wszystkie przejścia, animacje i punkt na mapie; pierścień od razu narysowany.
- **[zasada]** Żadna informacja nie może być dostępna wyłącznie przez ruch lub hover.

## 11. Dostępność [fakt / zasada]

Skip link „Przejdź do treści”; semantyczne `section` + `aria-labelledby`; jeden H1; focus `3px solid` kobalt (na granacie — papier); opcje zadania jako prawdziwe `radio` w `fieldset`; podpowiedzi `aria-live="polite"`; po sprawdzeniu fokus na wyjaśnieniu; węzły mapy fokusowalne klawiaturą; dekoracyjne SVG `aria-hidden`; stan = kształt + tekst + %. Sprawdzać render ok. 1440 / ~1000 / 390 px.

## 12. Treść i prawdziwość [zasada]

- Copy z `homepage-content.md` 1:1. Znana literówka w zatwierdzonym tekście: „gdzie potrzebuje wsparcia **.**” (spacja przed kropką). **Poprawia ją tylko właściciel w `homepage-content.md`**, potem prototyp.
- **Mikrocopy spoza zatwierdzonego dokumentu** (ilustracje i UI demo) — wymaga potwierdzenia przed produkcją: nawigacja i etykiety indeksu (nazwy sekcji); „Przykład zadania”, „Procenty”, treść zadania, opcje, 3 podpowiedzi, teksty „Dlaczego nie A/C/D?”, „Dobrze — 25%”, „poprawna”, „wybrana”, „Sprawdź odpowiedź”, „Podpowiedź n/3”, „Spróbuj ponownie”; „Wynik diagnozy”, „Przykład — dane demonstracyjne”, „orientacyjny poziom przygotowania”, „Dobry punkt startowy”, „Część zagadnień idzie już dobrze…”, „To orientacyjny wskaźnik, nie prognoza wyniku egzaminacyjnego.”; nazwy 9 obszarów i ich wartości; osie mapy „Podstawy” / „Bardziej złożone zagadnienia”.
- Nie dodawać: ceny Premium (199 zł to założenie wewnętrzne), przycisku zakupu, opinii, statystyk, logotypów partnerów, funkcji AI, harmonogramu powtórek (np. „Podobne zadanie wróci za kilka dni” z ekranu aplikacji — harmonogram nie jest ustalony w `product-context.md`).
- 2–3 stopniowane podpowiedzi to fakt produktowy; prototyp pokazuje 3.

## 13. Znane luki prototypu — do zamknięcia przed produkcją [otwarte]

1. Linki `/diagnoza/`, `/zakres-materialu/`, `/o-nas/` prowadzą do nieistniejących podstron i nie są oznaczone jako niepodłączone.
2. Fonty z Google Fonts CDN → hostować lokalnie (§4).
3. Footer bez linków do Polityki prywatności, Regulaminu i ustawień cookies (wymagane po wdrożeniu CMP).
4. Ciągła animacja punktu na mapie — zaakceptować jako wyjątek czy uruchamiać tylko raz / przy interakcji.
5. Relacje na mapie i nazwy obszarów — potwierdzić z danymi aplikacji.
6. Mikrocopy z §12 — zatwierdzić lub przenieść do `homepage-content.md`.

## 14. Ilustracje figuratywne [zasada]

Figuratywne ilustracje (uczeń, rodzic, biurko, książki, sceny planu nauki) **są częścią zatwierdzonego homepage**. Wzorzec: `prototype/homepage-illustrated/illustrations/` (SVG i PNG).

- **Jak rysować:** skill `.cursor/skills/illustration-direction/` i referencje w `docs/design/illustration-references/`. Paleta: tusz / kobalt / jasny kobalt (`--cobalt-30` i warianty spłaszczone do tła) — zgodna z §3; skóra = kolor tła.
- **Rola:** wspierają sekcje (np. plan / „jak to działa”, „dlaczego”, final CTA), nie zastępują okazów produktu (zadanie, wynik diagnozy, mapa).
- **Nie mylić z maskotkami / stockiem:** §2.6 nadal wyklucza maskotki, emoji i zdjęcia stockowe; dozwolone są wyłącznie ilustracje w języku skillu.
- **Archiwum:** `prototype/homepage-OLD/` to wcześniejszy prototyp bez tych ilustracji — nie jest wzorcem.

## 15. Jak pracować z tym dokumentem (dla agentów AI)

1. Przeczytaj: ten plik → `homepage-content.md` → (gdy potrzeba faktów) `product-context.md` → (gdy potrzeba uzasadnienia formy) `visual-references.md`.
2. **Nowe widoki = design system.** Każdą nową podstronę / widok publiczny buduj na `prototype/homepage-illustrated/` (ten sam `styles.css`, tokeny §3, siatka §5, komponenty §7). Nie zakładaj osobnego arkusza „od zera” ani równoległego zestawu przycisków, list, typografii. Brakujący komponent → najpierw dodaj do design systemu (CSS + §7), potem użyj.
3. Przy nowych stronach i komponentach **używaj tokenów, siatki i komponentów z prototypu**. Nie wprowadzaj nowych kolorów, fontów, promieni, cieni ani teł sekcji bez decyzji zapisanej tutaj. Listy w prozie → wyłącznie `.list`. Nowe postaci / sceny figuratywne → skill `illustration-direction`.
4. Nowy element graficzny musi być punktem, linią lub okręgiem o jasnym znaczeniu (§2.4) i mieć alternatywę tekstową.
5. Przed oddaniem: kontrola copy 1:1, oznaczenia danych demo, kontrast (§3), klawiatura i reduced motion, render desktop/tablet/mobile.
6. Zmiana kierunku wizualnego → najpierw aktualizacja tego dokumentu i wpis w `docs/product/decisions.md`, potem kod.

## 16. Kryteria akceptacji

- [ ] Tylko tokeny z §3; kobalt wyłącznie jako kolor działania / stanu „Dobrze poszło”.
- [ ] Widoczna siatka: kolumna indeksu z numerem i glifem, linia marginesu, separatory sekcji.
- [ ] Panele prostokątne; zaokrąglenia tylko w pigułkach i kołach; brak cieni i gradientów dekoracyjnych.
- [ ] Grotesk do skanowania, szeryf do czytania.
- [ ] Jedna ciemna sekcja (mapa).
- [ ] Pierścień + paski (poziomy) oddzielone od mapy łuków (zależności).
- [ ] Wszystkie dane demo oznaczone; brak sugestii prognozy CKE; Premium bez ceny i przycisku.
- [ ] Copy 1:1; mikrocopy spoza dokumentu oznaczone jako do potwierdzenia.
- [ ] Nowe widoki oparte o design system (§15.2); listy prozy z `class="list"`.
- [ ] Ilustracje figuratywne zgodne z `illustration-direction` (§14); nie maskotki / stock.
- [ ] WCAG AA dla tekstu; stan nie tylko kolorem; działa bez animacji.
