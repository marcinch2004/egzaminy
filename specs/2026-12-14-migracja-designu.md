# Spec: migracja designu „plansza” do aplikacji — plan

- `Summary:` Plan przeniesienia design systemu plansza do całej aplikacji egzaminy.net: najpierw wygląd, bez zmian w tekstach; treść w osobnym etapie.
- `Status:` ready
- `OwnerDecisionNeeded:` no
- `Prototype:` `prototype/homepage-plansza/` (wersja 1.47, commit `0e310dc`)
- `Decisions:` `DESIGN.md`; `docs/product/decisions.md` — 2026-12-13 i 2026-12-14 (w tym „Migracja designu do aplikacji”)
- `LabelsUsed:` DirectObservation | VerifiedFact | Proposal

Ścieżki `web/…` i `ui-design/…` dotyczą repozytorium aplikacji (`egzaminy`). Stan aplikacji sprawdzony na commicie `d6b2782`. Lista rzeczy do podłączenia i potwierdzenia zostaje w `2026-12-13-integracja-z-aplikacja.md`; ten plan jej nie powtarza.

## 1) Cel i granice

Po migracji każdy ekran aplikacji używa kolorów, pisma, odstępów i komponentów planszy, a aplikacja robi i mówi to samo co dziś.

**Zasada na czas migracji:** teksty, adresy, zapytania do API i kolejność kroków się nie zmieniają. Testy aplikacji szukają elementów głównie po tekście i roli, więc pilnują tej zasady. Gdy test tekstu nie przechodzi, błąd jest w migracji, a nie w teście.

**Poza zakresem:** nowe teksty i sekcje strony głównej, `/o-nas/`, `/zakres-materialu/`, strony prawne, newsletter (§6); e-maile, ryciny w zadaniach i panel fabryki (`factory/panel.html`).

## 2) Co zastaliśmy

| Obszar | Aplikacja dziś | Plansza | Wniosek |
|---|---|---|---|
| Style | jeden plik `web/src/index.css`, 6884 linie, 673 klasy | `styles.css` + `home.css`, zwykły CSS | Nie trzeba nowych narzędzi ani bibliotek |
| Nazwy klas | `.landing-*`, `.auth-*`, `.diagnostic-*`… | `.part`, `.sheet`, `.btn`… | Powtarzają się tylko `.brand` i `.sr-only`; oba arkusze mogą działać obok siebie |
| Kolory | zmienne `--color-*`, prawie bez kolorów wpisanych ręcznie | 14 kolorów i role | Podmiana wartości zmiennych przemaluje prawie całą aplikację |
| Pismo | Inter lub krój systemowy; 110 ze 194 rozmiarów spoza skali planszy, w tym 11, 12 i 13 px | 3 kroje, stopnie 14/16/18/22/28 | Rozmiary trzeba poprawić ręcznie, ekran po ekranie |
| Kształt | narożniki 8–24 px, pigułki, 23 cienie, 9 gradientów | narożnik 3 px, bez cieni i gradientów | Część załatwią zmienne, resztę trzeba usunąć |
| Motyw ciemny | jest na każdym ekranie, domyślnie według systemu | **nie ma** | Osobny etap 7 (D1) |
| Stany umiejętności | zielony, żółty, czerwony | kobalt, musztarda, koral i kształt znaku | Nowe kolory i znaki (D2) |
| Zasięg | 5 grup ekranów: publiczne, konto, uczeń, rodzic, personel | tylko strony publiczne | Brakuje komponentów (§4) |

Lokalny `main` aplikacji jest 34 commity za `origin/main`, a zmieniły się tam też pliki w `web/`. Migracja zaczyna się od aktualizacji.

## 3) Decyzje (2026-12-14)

| Id | Decyzja | Co z niej wynika |
|---|---|---|
| **D1** | Motyw ciemny dorobimy na podstawie nowego designu, w osobnym kroku. | Etapy 1–6 robimy tylko w motywie jasnym, ciemny powstaje w etapie 7. Do tego czasu aplikacja jest zawsze jasna, a przełącznik motywu jest ukryty. Zapisany wybór użytkownika zostaje w przeglądarce i zadziała znowu po etapie 7. |
| **D2** | Stany umiejętności zmieniają kolory: zielony → kobalt, żółty → musztarda, czerwony → koral, zawsze ze znakiem i słowem. | API i nazwy stanów bez zmian. Czwarty stan, szary, potrzebuje własnego znaku (§4). |
| **D3** | Nowy design zastępuje stary w repozytorium aplikacji. | Treść `ui-design/design-system-foundations.md` zastępujemy zasadami planszy pod tą samą ścieżką (etap 1). Stary dokument zostaje obok jako `ui-design/design-old.md`, tylko do wglądu. Od tej chwili rządzi ten plik, a to repozytorium zostaje miejscem prototypów. |
| **D4** | Panel personelu na razie bez przebudowy układu. | Tylko kolory, pismo i wspólne komponenty (etap 6). |

Plik w `ui-design/` fabryka aplikacji obejmuje, a D1 i D2 zmieniają to, co widzą uczeń i rodzic. **Właściciel aplikacji wyraził zgodę 2026-12-14** na zmiany widoczne dla ucznia i rodzica i na zastąpienie dokumentu designu (`CLAUDE.md` aplikacji, „Always the Owner's”).

## 4) Czego brakuje w design systemie

`DESIGN.md` opisuje strony publiczne. Zgodnie z The System First Rule najpierw projektujemy i zapisujemy komponent, potem go używamy.

| Brak | Gdzie potrzebny | Propozycja wyjściowa |
|---|---|---|
| Pole formularza, lista wyboru, checkbox | konto, rodzic, personel | `raised`, obrys 1.5 px `ink-2` (8,0:1). Obrys `rule` ma tylko 1,6:1, czyli za mało dla pola. |
| Przycisk drugorzędny, cichy i usuwający | wszędzie | Obrys `ink`, `.link-btn`, obrys i tekst `coral-ink`. Dziś `DESIGN.md` mówi, że `.btn` prowadzi tylko do diagnozy; w aplikacji będzie to główna akcja ekranu. |
| Komunikat: błąd, sukces, informacja | wszędzie | `.sheet` ze znakiem i tekstem; błąd w `coral-ink`, sukces w kobalcie |
| Powłoka aplikacji: pasek, menu boczne, szuflada | rodzic, uczeń | papier i linie `rule`, aktywna pozycja jak w headerze planszy |
| Tabela, lista sesji, plakietka stanu | rodzic, personel | `.rows` i `.tag` |
| Znak stanu „szary” (za mało danych) | uczeń, rodzic | okrąg z przerywanym obrysem `ink-2` |
| Ładowanie, pusty ekran, błąd ekranu | wszędzie | `.sheet`, bez nowych rysunków |
| Pozostałe typy odpowiedzi: otwarta, Prawda/Fałsz, dopasowanie, pole matematyczne, karty rozumowania | uczeń | te same cztery stany co w `answer-option` |

Znaki `√ ≤ ≥ π °` i wzory MathML trzeba sprawdzić w nowych krojach; pliki fontów zawierają tylko zestaw `latin` i `latin-ext`.

## 5) Etapy

Każdy etap to osobna gałąź i osobne scalenie. Po każdym aplikacja nadaje się do wydania. Wielkość: S — jedna sesja, M — dwie–trzy, L — cztery i więcej (szacunek).

### Etap 0 — przygotowanie (S) — zrobiony 2026-12-14
- Zaktualizować `main`, uruchomić testy i zapisać ich wynik jako punkt odniesienia.
- Zrobić zrzuty wszystkich ekranów przy 360 i 1280 px, w obu motywach.
- Zapisać zgodę Właściciela aplikacji na D1–D3.

**Gotowe, gdy:** testy są zielone, a do każdego ekranu jest zrzut „przed”.

**Wynik:** `main` na commicie `ecea95d`; 837 testów jednostkowych i 60 testów przeglądarkowych przechodzi, 5 przeglądarkowych jest pominiętych, bo wymagają osobnych danych (m.in. codzienna nauka i sprawdzian; uruchomić przed etapem 4). Zrzuty, skrypt i wyniki są w `.dev/migracja-designu/` w repozytorium aplikacji, poza gitem. Błąd sprzed migracji: strona główna przewija się w bok przy 360 px.

### Etap 1 — fundament (M)
- `web/src/styles/fonts.css` i pliki krojów z licencjami; `web/src/styles/tokens.css` z kolorami, rolami i skalami planszy.
- **Most:** stare zmienne `--color-*`, `--radius-*`, `--shadow-*` dostają wartości z ról planszy, np. `--color-brand-primary: var(--action)`. Cała aplikacja zmienia wygląd naraz, bez zmian w komponentach.
- Przyciski, linki, focus, pola, komunikaty, znak marki. Usunąć gradienty i cienie.
- Wyłączyć motyw ciemny i ukryć przełącznik (D1). Testy przeglądarkowe, które sprawdzają motyw ciemny, pomijamy z dopiskiem „etap 7”, a nie usuwamy.
- Skopiować stary dokument do `ui-design/design-old.md` z dopiskiem na górze, że nie obowiązuje, i zastąpić treść `ui-design/design-system-foundations.md` (D3). Wygląd bierzemy z planszy; zasady zachowania ekranów ze starego rozdziału 8 (np. kolejność pomocy w zadaniu, brak liczby w wyniku gościa) zostają.
- Zmienić testy przeglądarkowe, które wymagają starego wyglądu: narożnik 16 px (5 miejsc) i cień przy zaznaczonym polu (1 miejsce), w `responsive-design.spec.ts` i `evaluation-entry-point.spec.ts`. To wyjątek od zasady z §1, bo sprawdzają styl, a nie tekst.
- Zmienić zdanie o kolorach na stronie głównej (§6).
- `prefers-reduced-motion` działa od początku (w prototypie jest wyłączone).
- Przenieść `tokens.test.mjs` do testów aplikacji: kolor, rozmiar i narożnik tylko z tokenów. Nieprzerobione części starego arkusza są na liście wyjątków, która z każdym etapem się skraca.

**Gotowe, gdy:** żaden ekran nie ma indygo, gradientu ani cienia, kontrast spełnia WCAG AA, a dokument w `ui-design/` opisuje nowy design.

### Etap 2 — pilot na trzech ekranach (M)
Zadanie w codziennej nauce, rejestracja i karta dziecka u rodzica. Razem wymagają prawie wszystkich komponentów z §4.

**Gotowe, gdy:** właściciel zaakceptował trzy ekrany na telefonie i komputerze, a komponenty są opisane w design systemie. **Bez tej akceptacji nie ruszają dalsze etapy.**

### Etap 3 — strony publiczne i wejście (M)
Strona główna, logowanie i rejestracja, `/claim`, `/join`, `/status`, 404 i wynik gościa.

Strona główna dostaje układ planszy z **dzisiejszymi tekstami**:

| Dziś | W układzie planszy |
|---|---|
| nagłówek, lead, formularz startu diagnozy | `.opening`: po lewej tekst, po prawej formularz |
| „Matematyka · egzamin ósmoklasisty” | podpis przy logo |
| przykład zadania | `.part` z kartą zadania, na razie bez klikania |
| trzy kroki; dla rodzica; dla ucznia; „Mówimy wprost” | `.part` z listami `.principles` |
| lista 15 umiejętności | płaszczyzna w tuszu, lista ze znakami stanów |
| „Zacznij od diagnozy” i stopka | kobaltowe zamknięcie i wspólna stopka |

Formularz zachowuje wszystkie stany: diagnoza otwarta, zamknięta, limit, przeglądarka z kontem ucznia.

### Etap 4 — uczeń (L)
Start, diagnoza, codzienna nauka, podsumowanie, sprawdzian i karty rozumowania. Wszystkie typy zadań, podpowiedzi, klawiatura matematyczna. Ryciny zadań zostają na jasnym tle.

### Etap 5 — rodzic (M)
Powłoka z menu, pulpit, dzieci, postępy, przegląd sesji i sprawdzianu, raport tygodniowy, urządzenia, usuwanie konta.

### Etap 6 — personel (S)
Zakres według D4. Ekran „Zobacz jak uczeń” ma wyglądać dokładnie jak ekran ucznia z etapu 4.

### Etap 7 — motyw ciemny (M)
- Punkt wyjścia: role „na tuszu” (`.map` w `styles.css`), które mają policzony kontrast. Dobrać brakujące wartości: tło strony i karty, wybrana odpowiedź, tekst błędu, pole formularza, przycisk.
- Uzgodnić, czy motyw ciemny obejmuje strony publiczne, czy tylko aplikację po zalogowaniu.
- Najpierw trzy ekrany z pilota do akceptacji, potem reszta. Komponenty się nie zmieniają, zmieniają się tylko wartości ról.
- Przywrócić przełącznik i pominięte testy.

**Gotowe, gdy:** wszystkie objęte ekrany są sprawdzone w obu motywach, a kontrast spełnia WCAG AA.

### Etap 8 — porządki (S)
Usunąć most, stare klasy i listę wyjątków z testu.

**Gotowe, gdy:** w `web/src` nie ma żadnej zmiennej `--color-*`.

### Sprawdzenie na końcu każdego etapu
- `npm run lint`, `npm run typecheck`, `npm test`, `npm run e2e:image`.
- Nazwy klas, których używają testy, zostają. Jeśli nazwa musi się zmienić, test zmienia się w tym samym commicie.
- Zrzuty „przed” i „po” przy 360 i 1280 px, w motywie jasnym (od etapu 7 w obu): ładowanie, pusty ekran, błąd, sukces, długi tekst. Strony publiczne także przy 960 i 1440 px.
- Klawiatura, focus i cele dotyku co najmniej 44 px.

## 6) Odłożone do etapu treści

**Nowe elementy, które czekają na teksty:** schemat w otwarciu, klikalne zadanie z podpowiedziami, karta wyniku, mapa z łukami (najpierw HP-21), pytania rodzica i ucznia, cennik, FAQ, ilustracje, `/o-nas/`, `/zakres-materialu/`, strony prawne.

**Sprzeczności do rozstrzygnięcia:**
- Plansza pokazuje wynik bez konta jako 55%. Aplikacja celowo podaje gościowi poziom słowami, bez liczby.
- Plansza ma trzy nazwy stanów („Dobrze poszło”…), a aplikacja kilka innych zestawów na różnych ekranach.
- Plansza pokazuje mapę 9 tematów, strona aplikacji listę 15 umiejętności.
- Aplikacja pyta o klasę 7 lub 8, plansza mówi tylko o ósmoklasiście.
- Nagłówek „Korepetytor, który pamięta każdy błąd.” kończy się kropką, a nad nagłówkami stoją krótkie etykiety. `DESIGN.md` zabrania obu rzeczy; do etapu treści to znane wyjątki.

**Jeden tekst nie może czekać:** „Zielone, żółte, czerwone. Widzisz luki, zanim pokaże je egzamin.” na stronie głównej przestanie być prawdą po D2. Nowy tekst, zaakceptowany 2026-12-14, wchodzi w etapie 1 razem z kolorami: „Widzisz, co już idzie dobrze, a co warto powtórzyć, zanim pokaże to egzamin.”

## 7) Ryzyka

| Ryzyko | Co robimy |
|---|---|
| Od etapu 1 do 7 użytkownicy nie mają motywu ciemnego | Etap 7 zaraz po etapie 6. Jeśli to za długo, można go przesunąć zaraz za etap 4, gdy gotowe są ekrany ucznia |
| Most zmienia też ekrany, których nikt nie obejrzał | Zrzuty wszystkich ekranów w etapie 0 i porównanie po etapie 1 |
| Kobalt znaczy naraz „wybrane”, „poprawne” i „dobrze poszło” | Stan zawsze ma też znak i słowo; sprawdzamy w pilocie |
| Szeryf i wąski krój są słabo czytelne w zadaniach na telefonie | Pilot obejmuje długie zadanie z ułamkami przy 360 px |
| Równoległe zmiany w `web/` na `origin/main` | Krótkie gałęzie, scalanie po każdym etapie |
| Design zmienia się w trakcie (cztery decyzje o kolorach i odpowiedziach z 2026-12-14; wariant `homepage-plansza-warm` niezacommitowany) | Wzorcem jest wersja 1.47. Późniejsza zmiana kolorów to zmiana w `tokens.css` |
| Fonty ważą 332 KB | Ładują się tylko używane kroje i wagi; Barlow Condensed 800 nie jest używany w arkuszach planszy, więc go nie przenosimy |
