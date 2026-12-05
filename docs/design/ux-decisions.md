# UX Decisions

Log of concrete UX decisions for prototype/discovery work.

## How To Use

- Record only decisions, not raw exploration notes.
- Keep newest entries first.
- Link to related idea cards, experiments, or product decisions.

## Entry Template

### YYYY-MM-DD — [Decision title]

- `Decision:` ...
- `Context:` ...
- `AlternativesConsidered:` ...
- `WhyThisOption:` ...
- `Consequences:` ...
- `ValidationNeeded:` yes | no (how)
- `RelatedArtifacts:` ...

### 2026-12-05 — Zadanie demo w hero: sygnały interaktywności

- `Decision:` (1) Odpowiedzi to pojedyncza kolumna wierszy-kafelków (ramka, zaokrąglenie, reakcja na hover/tap, okrąg z literą jak na arkuszu) — **baza komponentu odpowiedzi w aplikacji**. (2) Tylko homepage: dymek „Spróbuj — kliknij odpowiedź” ze strzałką w dół nad listą (A) + jednorazowe podświetlenie A→D po wejściu karty w widok (B). (3) „Sprawdź odpowiedź” aktywny od początku; klik bez wyboru → „Najpierw wybierz odpowiedź.” + ponowne podświetlenie. (4) Nagłówek karty: „Rozwiąż przykładowe zadanie” zamiast „Przykład zadania”.
- `Context:` Sekcja „Sprawdź, jak pomagamy zrozumieć błędy” nie wyglądała na interaktywną: odpowiedzi jak wiersze tabeli, szary nieaktywny przycisk, brak sygnału na mobile.
- `AlternativesConsidered:` Układ 2×2 (odrzucony — gorsza czytelność w aplikacji); pulsująca kropka (za słaby sygnał); strzałka na odpowiedź A (odrzucona — sugerowałaby odpowiedź).
- `WhyThisOption:` NN/g: słabe sygnały klikalności wydłużają szukanie; wskazówki w kontekście działają lepiej niż nakładki; nieaktywny submit nie mówi, czego brakuje.
- `Consequences:` `prototype/homepage-illustrated/` (index.html, styles.css, main.js). Dymek i animacja nie wchodzą do komponentu aplikacji. Bez „30 sekund” w nagłówku, dopóki nie zmierzymy czasu.
- `ValidationNeeded:` yes — micro-test mobile: czy rodzic w 5 s zauważa, że może rozwiązać zadanie.
- `RelatedArtifacts:` `prototype/homepage-illustrated/`

### 2026-11-30 — Zakres / O nas: nie w headerze homepage; tak w stopce

- `Decision:` „Zakres materiału” i „O nas” **nie** wchodzą do headera homepage. Zostają trust-linkami w body (§03, §06). W stopce homepage dostają stałe linki do podstron. Na podstronach (`/diagnoza/`, `/o-nas/`, `/zakres-materialu/` itd.) cross-page w headerze/stopce jest OK.
- `Context:` Owner review: czy te dwie podstrony powinny być w headerze. Header homepage = 4 kotwice sekcji + CTA diagnozy (design-direction §8). Podstrony odpowiadają na pytania zaufania w kontekście sekcji.
- `AlternativesConsidered:` Dodać obie do `top__nav` homepage; dodać tylko jedną; zostawić wyłącznie body + brak w stopce.
- `WhyThisOption:` Mieszanie kotwic in-page z linkami wychodzącymi w headerze rozmywa model nawigacji i konkuruje z primary CTA; footer to naturalne miejsce na IA między stronami; body zachowuje kontekst trust.
- `Consequences:` `foot__nav` homepage + wpis w design-direction §8 Footer. Header homepage bez zmian.
- `ValidationNeeded:` no — decyzja ownera po review UX.
- `RelatedArtifacts:` `prototype/homepage-illustrated/index.html`, `docs/design/design-direction.md`

### 2026-11-30 — `.arrow-link`: wariant A (kobalt + pełna ikona); C odłożone

- `Decision:` Globalny `.arrow-link` = **A**: tekst `--cobalt`, ikona wypełniona kobaltem w spoczynku (strzałka papier); na granacie `--c-good` / strzałka navy. Nie wdrażamy outline-pill (**B**) ani wiersza akcji (**C**) teraz.
- `Context:` Trust-linki („Poznaj nas…”, „Zobacz zakres…”) ginęły w body (dziedziczyły tusz, sam cienki obrys okręgu). Porównanie A/B/C na `/o-nas/` obok primary CTA.
- `AlternativesConsidered:` **B** outline-pill; **C** wiersz akcji (linia tuszu + etykieta uppercase + większy link/ikona); status quo (tusz + pusty okrąg).
- `WhyThisOption:` A wzmacnia widoczność i trzyma hierarchię *primary = `.btn` diagnozy · secondary = trust-link*; B obok primary buduje parę dwóch przycisków; C lepiej pasuje pod długi esej niż pod CTA.
- `Consequences:` `styles.css` + design-direction v4.4 §7. **Parked C:** jeśli A nadal za słabe pod zasadami §06, wrócić do wiersza akcji (bez pigułki) — tylko w tym kontekście layoutu, nie jako zamiennik przy primary.
- `ValidationNeeded:` no — wizualna decyzja ownera po porównaniu w prototypie.
- `RelatedArtifacts:` `prototype/homepage-illustrated/styles.css`, `docs/design/design-direction.md`, `docs/design/visual-references.md`

### 2026-11-29 — `/zakres-materialu/`: kolejność sekcji + okaz D na podstronie

- `Decision:` Podstrona zaufania merytorycznego ma sztywną kolejność: (1) hero zaufania, (2) spis działów jak Informator, (3) warstwy IV–VI / VII–VIII / egzamin, (4) cztery wymagania ogólne CKE, (5) okaz metody D (diagnoza → sesja + łuki), (6) źródła i zastrzeżenia, (7) CTA diagnoza. Wariant D z `skill-map-decision` jest embedem na podstronie, nie zamiennikiem mapy homepage §03. Nie scalać D do `homepage-illustrated` bez osobnej decyzji ownera.
- `Context:` Plan PM/marketing/UX dla „Zobacz zakres materiału”; trust lab pokazał lukę „zakres bez metody”; decision lab dał okaz D z copy do rodzica.
- `AlternativesConsidered:` Tylko spis Informatora (E); atlas F₂ jako cała strona; przeniesienie D do §03 homepage; pełna mapa łukowa powtórzona na podstronie.
- `WhyThisOption:` Rodzic w 15 s dostaje źródło (podstawa + CKE), w dalszym skanie głębię szkoły i dowód metody bez fałszywej pieczątki Komisji; §03 zostaje mapą zależności.
- `Consequences:` Copy draft w `docs/design/zakres-materialu-content.md`; decyzja produktowa w `docs/product/decisions.md`; prototyp HTML dopiero po zatwierdzeniu copy.
- `ValidationNeeded:` yes — micro-test 60–75 s: źródło materiału? certyfikat CKE? co przy luce w procentach?
- `RelatedArtifacts:` `docs/design/zakres-materialu-content.md`, `prototype/skill-map-decision/?variant=D`, `research/cke-math-skill-taxonomy-for-map.md`

### 2026-11-29 — Skill-map decision: B baseline, iterate as D

- `Decision:` Wariant **B** (jeden okaz produktu) jest bazą do dalszej pracy; **B zostaje nietknięty**. Iteracja **D** = layout B + copy do rodzica + plastyczna winieta łuków powrotu (Procenty → Ułamki) zamiast typograficznego `.return-mark`.
- `Context:` Owner wybrał B spośród A/B/C w `skill-map-decision`. H2 §03 obiecuje mapę; B dobrze sprzedaje zaufanie „to produkt”, ale niedosprzedaje plastycznego powrotu po zależności.
- `AlternativesConsidered:` Zmienić B in-place; iść z A/C; przywrócić pełną 9-węzłową mapę w okazie.
- `WhyThisOption:` Porównanie B vs D w micro-teście; baseline zostaje.
- `Consequences:` Lab URL `?variant=D`; ocena w `prototype/skill-map-decision/PM-REVIEW-B.md`. Nie scalać do homepage-illustrated bez decyzji. Później: D jako okaz na `/zakres-materialu/` (osobna decyzja UX z tego dnia).
- `ValidationNeeded:` yes — micro-test B vs D: „Co aplikacja zrobi, gdy dziecko utknie w procentach?”
- `RelatedArtifacts:` `prototype/skill-map-decision/`, `docs/product/backlog.md` (ticket skill map comprehension)

