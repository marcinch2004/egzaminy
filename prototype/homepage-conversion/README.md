# Wariant „konwersja” strony głównej

> **Status:** propozycja do oceny właściciela · 2026-12-06
> **Baza:** kopia `prototype/homepage-illustrated/` (wersja 1.12). Oryginał nie został zmieniony.
> **Uruchomienie:** `python3 -m http.server 8770 --bind 127.0.0.1` w tym katalogu, potem http://127.0.0.1:8770/

## Cel strony (z dokumentacji)

`PRODUCT.md` i `docs/product/product-context.md` §10 określają go tak: **rodzic rozumie, dla kogo jest produkt i co dostanie, a potem uruchamia bezpłatną diagnozę.**
Przeszkody znamy z `docs/design/homepage-review.md` (P1-1, P1-2, P2-1) i z ticketów w `docs/product/backlog.md` („Mobile chrome”, „CTA destinations”).

## Zmiany

| # | Co | Dlaczego (przeszkoda dla celu) | Pliki |
|---|---|---|---|
| Z1 | **Pasek CTA na telefonie** (< 700 px). Pojawia się, gdy przycisk z hero zniknie z ekranu, i chowa się, gdy widać inny przycisk diagnozy albo stopkę. Bez JS pozostaje ukryty. | P1-2: na telefonie między przyciskami są 4–5 ekranów przewijania, a nagłówek nie ma CTA. | `index.html` (`.dock`), `styles.css`, `main.js` (`initDock`) |
| Z2 | **Nagłówek przyklejony od 700 px.** Na papierowym tle z linią 1 px, bez cienia. Kotwice dostały `scroll-padding-top`. | Ta sama przeszkoda na tablecie i desktopie: po przewinięciu znika jedyny stały przycisk diagnozy. | `styles.css` |
| Z3 | **Link „Zobacz przykładowy wynik diagnozy ↓”** w hero, pod notką CTA. Prowadzi do okazu wyniku (`#wynik`). | Rodzic przed kliknięciem chce wiedzieć, co dostanie. Okaz wyniku jest dziś ok. 3 ekrany niżej. | `index.html`, `styles.css` |
| Z4 | **Sekcja „Dla rodzica i ucznia” przed mapą** (teraz 03, mapa to 04). Kotwice w stopce mają tę samą kolejność. | Kupujący dostaje odpowiedź „co z tego mam” zaraz po metodzie, a nie po najdłuższej sekcji strony (mapa to na telefonie ok. 2 ekrany, P2-4). | `index.html`, `site-footer.mjs` (+ wygenerowane stopki) |
| Z5 | **Przykładowy wynik 55% zamiast 62%.** To średnia dziewięciu pasków (82…31). | P2-1: uważny rodzic pyta, skąd wynik, skoro paski pokazują coś innego. Podważa to wiarygodność wskaźnika. | `index.html` (`data-value`) |
| Z6 | **Notka pod przyciskiem Free:** „Bez rejestracji · Około 15 minut · Wynik od razu”. | Odpowiedź na trzy główne obawy (konto, czas, wynik) stoi przy przycisku, a nie tylko w hero. To zatwierdzony tekst z hero. | `index.html`, `styles.css` |
| Z7 | **`/diagnoza/` jako strona „przed startem”** zamiast ślepego zaułka. Mówi, kto rozwiązuje, ile to trwa i co dzieje się z wynikiem bez konta. Pokazuje trzy stany wyniku i dwa etapy (od razu / po koncie rodzica). Przycisk „Zaczynamy diagnozę” w prototypie tylko pokazuje komunikat, że test nie jest jeszcze podłączony. | P1-1: każde CTA prowadziło do strony „Tu będzie działająca diagnoza”. Po scaleniu z aplikacją ta strona może zostać jako ekran startowy diagnozy. | `diagnoza/index.html`, `diagnoza/styles.css` |

Nie zmieniłem zatwierdzonych tekstów homepage. Zostały: osiem sekcji, wszystkie nagłówki i CTA, Premium bez ceny i bez przycisku zakupu, zastrzeżenia „nie prognoza”. Wszystkie nowe elementy korzystają z istniejących komponentów i tokenów (`.btn`, `.arrow-link--down`, `.split`, `.points`, `.chain`, `.ticks`, `.glyph`, `.tag`). Nie ma nowych kolorów ani cieni.

## Nowe teksty do akceptacji (mikrocopy spoza `homepage-content.md`)

| Gdzie | Tekst |
|---|---|
| Hero, link | „Zobacz przykładowy wynik diagnozy” |
| Pasek CTA, notka | „Bez rejestracji · Około 15 minut” (skrót zatwierdzonej notki z hero) |
| `/diagnoza/` H1 | „Diagnozę rozwiązuje dziecko. Wynik zobaczycie od razu” |
| `/diagnoza/` lead | „Diagnoza pokaże orientacyjny poziom przygotowania dziecka do egzaminu ósmoklasisty z matematyki i tematy, które warto powtórzyć.” |
| `/diagnoza/` przycisk | „Zaczynamy diagnozę” + „Bez rejestracji · Bez opłat · Około 15 minut” |
| `/diagnoza/` „Zanim zaczniecie” | „Około 15 minut spokoju” · „Dziecko rozwiązuje samo” · „Bez konta, bez adresu e-mail dziecka” (z opisami, fakty z FAQ i product-context §8, §10) |
| `/diagnoza/` „Po diagnozie” | „Co zobaczysz po diagnozie” + lead; legenda stanów i lista Free to teksty zatwierdzone |

Fakty pochodzą z `product-context.md` (§8: około 15 minut, wynik od razu, nie prognoza; §10: diagnozę rozwiązuje uczeń, bez konta, konto rodzica opcjonalne) i z FAQ (wynik bez konta znika po zamknięciu przeglądarki). Zdanie „Wybierzcie chwilę, w której dziecko może pracować bez pośpiechu i przerw” to rada, a nie fakt o produkcie.

## Czego świadomie nie robiłem

- Nie dodałem ceny, zapisów „powiadom mnie” ani zbierania e-maili. To decyzje biznesowe i RODO (P2-3).
- Nie skróciłem mapy na telefonie (P2-4). Najpierw wynik testu z rodzicami.
- Nie dodałem piątej kotwicy w nagłówku. Przy 1100 px łamała pozostałe.

## Do sprawdzenia w teście z rodzicami (Runda 1)

- Czy pasek CTA na telefonie skraca drogę do diagnozy i czy nie przeszkadza w czytaniu.
- Czy rodzic korzysta z linku „Zobacz przykładowy wynik” przed kliknięciem CTA.
- Czy strona `/diagnoza/` uspokaja (kto rozwiązuje, co z wynikiem), czy tylko wydłuża drogę.

---

# Runda 2: nowy design od zera (2026-12-06)

Właściciel pozwolił zacząć design od nowa (pełny restart tożsamości, nowa struktura i teksty). Powstały dwa osobne warianty do wyboru. Wspólne mają treść i zachowanie, różnią się światem wizualnym.

| Wariant | Adres lokalny | Świat |
|---|---|---|
| 1. Plakat | http://127.0.0.1:8770/warianty/plakat/ | Polska Szkoła Plakatu: płaskie pola cynobru i musztardy, wycinanki, ręczne liternictwo (Shantell Sans), tekst Figtree |
| 2. Plansza | http://127.0.0.1:8770/warianty/plansza/ | Szkolna plansza dydaktyczna: karton, ramki plansz z paskiem tytułowym, numerowane objaśnienia, Barlow Condensed / Barlow, ultramaryna jako kolor akcji |

Pliki: `warianty/plakat/`, `warianty/plansza/`, wspólne `warianty/shared.js` (zadanie, odsłanianie wykresów, pasek CTA na telefonie) i `warianty/fonts.css` + `warianty/fonts/` (fonty hostowane lokalnie, bez Google CDN).

## Wspólna struktura (pod cel: rodzic rozumie ofertę i startuje diagnozę)

1. **Pytanie + akcja + dowód:** „Co Twoje dziecko już umie z matematyki?”, przycisk diagnozy z notką i działające przykładowe zadanie z podpowiedziami i wyjaśnieniem błędu.
2. **Co dostaniesz:** przykładowy wynik diagnozy (55% = średnia pasków), trzy stany tematów.
3. **Co dzieje się potem:** codzienna sesja, podpowiedzi, powrót do podstaw (procenty → ułamki), powtórki.
4. **Widok rodzica:** trzy odpowiedzi (czy ćwiczy, czy robi postępy, na co zwrócić uwagę), dane demonstracyjne.
5. **Cena:** teraz 0 zł (bez konta / po koncie rodzica), Premium „wkrótce” bez ceny, jednorazowa opłata, bez subskrypcji.
6. **Uczciwie + pytania:** wynik ≠ prognoza, uzupełnia szkołę i korepetycje, zakres oparty na materiałach CKE bez certyfikatu, kto to robi.
7. **Zamknięcie:** zatwierdzone „Zacznij od diagnozy. Resztę zaplanujemy krok po kroku”.

Na telefonie przycisk diagnozy jest stale pod kciukiem (pasek chowa się, gdy widać inny przycisk diagnozy).

## Nowe treści do akceptacji

Teksty obu wariantów są nowe i wymagają akceptacji przed przeniesieniem do `docs/design/homepage-content.md`. Dane demonstracyjne, które nie pochodzą z dokumentacji: wykres postępu „55% → 63% w 6 tygodni”, tydzień „5 z 7 dni z sesją”, obszary „Procenty, Bryły”. Wszystkie są oznaczone jako przykład. Zdanie „Sami przygotowywaliśmy dziecko do egzaminu” opiera się na product-context §2; przed publikacją potwierdź brzmienie.

## Czego warianty nie zmieniają

`DESIGN.md` projektu nadal opisuje zatwierdzony system „Punkt, linia, okrąg”. Nowy system trafi do `DESIGN.md` dopiero po wyborze wariantu.

### Runda 2 — po recenzji (do akceptacji)

Nowe teksty dodane po recenzji, żeby strona nie obiecywała funkcji Premium jako darmowych:

- Lead hero (oba warianty): „…Po założeniu konta rodzica dziecko wypróbuje jedną bezpłatną sesję nauki.” (zamiast „Potem aplikacja codziennie dobiera zadania, a Ty widzisz postępy.”).
- Plansza, legenda schematu: stacje 3 i 4 — „Premium, wkrótce.”
- Plansza, sekcja zadania: drabinka pomocy („Zadanie → Podpowiedź 1/2/3 → Wyjaśnienie po błędzie” z krótkimi opisami).
- Plansza, wynik: ramka „Objaśnienia” (zastępuje drobny druk).
- Plakat, Nauka: „Premium · wkrótce — Codzienne sesje są częścią Premium. Po założeniu konta rodzica dziecko wypróbuje jedną sesję za darmo.”
- Oba, Dla rodzica: „Widok rodzica jest częścią Premium (wkrótce).”

Recenzja (impeccable finish reviewer): oba warianty „ship” w zakresie poprawek z rundy 1, bez pełnej ponownej recenzji. Otwarte dla Plakatu (nieblokujące): sekcje Uczciwie i Pytania nie są plakatami; Shantell Sans 800 wszędzie jednakowo.

## Runda 3 — plakat-2 i plansza-2

- **Plakat 2** (`warianty/plakat-2/`): ta sama treść i układ co Plakat, ale:
  - typografia: Bricolage Grotesque (średnie wagi) zamiast odręcznego Shantell Sans;
  - kolory przygaszone: terakota `#C9644A`, ochra `#DDB869`, grafit `#2A2621` na papierze `#F6F1E7`;
  - mniej kontrastów: nagłówek i sekcje na papierze lub miękkich tintach; jedna mocna płaszczyzna (zamknięcie, ciemna terakota) i stopka.
- **Plansza 2** (`warianty/plansza-2/`): schemat „Jak egzaminy.net układa naukę” bez zmian; reszta jako jedna strona w układzie editorial:
  - bez ramek i czarnych pasków; sekcje oddzielone cienką linią, nagłówek w lewej kolumnie, treść w prawej;
  - nagłówki i tekst w Source Serif 4, etykiety i liczby w Barlow Condensed;
  - jedna płaszczyzna ultramaryny (zamknięcie).
- Teksty bez zmian względem rund 1–2, poza krótkim dopiskiem w Planszy 2 (do akceptacji): „Podpowiedzi są trzy, każda mówi trochę więcej.” oraz „Pytania, które rodzice zadają najczęściej, i to, czego nie obiecujemy.”
- Poprawki po przeglądzie: Plakat 2 w cieplejszej palecie (terakota `#D2693F`, złota ochra `#E4B45A`, kremowy papier `#F8EFDF`, ciepły brąz `#2F251D`); Plansza 2: duże nagłówki szeryfowe (Source Serif 4), małe nagłówki bezszeryfowe (Barlow 600) — pytania w FAQ, pytania w widoku rodzica, Premium, treść zadania, pozycje legendy.
